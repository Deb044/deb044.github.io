async function learnRequest<T>(data: Record<string, unknown>, signal?: AbortSignal): Promise<T> {
  const response = await fetch('/learn-api', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    signal,
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error ?? 'Learn could not complete the request.');
  return result;
}

const navigation = document.querySelector<HTMLDetailsElement>('.library-navigation');
if (navigation) {
  const narrowScreen = matchMedia('(max-width: 720px)');
  const update = () => { navigation.open = !narrowScreen.matches; };
  narrowScreen.addEventListener('change', update);
  update();
}

const fullscreen = document.querySelector<HTMLButtonElement>('.library-fullscreen');
if (fullscreen) {
  const root = document.documentElement;
  let reading = false;
  let requestedFullscreen = false;

  const setReading = (active: boolean) => {
    reading = active;
    root.classList.toggle('learn-reading-mode', active);
    fullscreen.textContent = active ? 'Exit full screen' : 'Full screen';
  };
  const leaveFullscreen = () => {
    setReading(false);
    if (requestedFullscreen && document.fullscreenElement === root) {
      void document.exitFullscreen().catch(() => undefined);
    }
  };

  fullscreen.hidden = false;
  fullscreen.addEventListener('click', () => {
    if (reading) {
      leaveFullscreen();
      return;
    }
    setReading(true);
    if (document.fullscreenEnabled && !document.fullscreenElement) {
      requestedFullscreen = true;
      void root.requestFullscreen().catch(() => { requestedFullscreen = false; });
    }
  });
  document.addEventListener('fullscreenchange', () => {
    if (!requestedFullscreen) return;
    if (document.fullscreenElement !== root) {
      requestedFullscreen = false;
      setReading(false);
    } else if (!reading) {
      leaveFullscreen();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && reading) leaveFullscreen();
  });
}

const input = document.querySelector<HTMLInputElement>('#learn-search');
const results = document.querySelector<HTMLUListElement>('#learn-search-results');
const searchStatus = document.querySelector<HTMLElement>('#learn-search-status');
const searchIndex = document.querySelector<HTMLElement>('.library')?.dataset.searchIndex;
let publishedIndex: Promise<SearchEntry[]> | undefined;

async function searchNotes(query: string, signal: AbortSignal): Promise<SearchResponse> {
  if (!searchIndex) return learnRequest<SearchResponse>({ action: 'search', query }, signal);
  publishedIndex ??= fetch(searchIndex)
    .then((response) => {
      if (!response.ok) throw new Error('Could not load the Learn search index.');
      return response.json() as Promise<SearchEntry[]>;
    })
    .catch((error) => {
      publishedIndex = undefined;
      throw error;
    });
  return searchLearning(await publishedIndex, query);
}

if (input && results && searchStatus) {
  let wait: ReturnType<typeof setTimeout>;
  let request: AbortController | undefined;
  input.addEventListener('input', () => {
    clearTimeout(wait);
    request?.abort();
    const query = input.value.trim();
    results.replaceChildren();
    results.hidden = true;
    searchStatus.textContent = '';
    if (!query) return;

    wait = setTimeout(async () => {
      const active = new AbortController();
      request = active;
      try {
        const { matches, total } = await searchNotes(query, active.signal);
        if (active.signal.aborted) return;
        for (const { url, title, trail } of matches) {
          const row = document.createElement('li');
          const link = document.createElement('a');
          const location = document.createElement('small');
          link.href = url;
          link.textContent = title;
          location.textContent = trail;
          link.append(location);
          row.append(link);
          results.append(row);
        }
        results.hidden = !total;
        searchStatus.textContent = total ? 'Showing ' + matches.length + ' of ' + total + ' results' : 'No matching notes';
      } catch {
        if (!active.signal.aborted) searchStatus.textContent = 'Search is unavailable. Try again.';
      }
    }, 220);
  });
}

const authoring = document.querySelector<HTMLElement>('.learn-authoring');
const edit = document.querySelector<HTMLElement>('#edit-note');
const markdown = edit?.querySelector<HTMLTextAreaElement>('textarea');
const save = edit?.querySelector<HTMLButtonElement>('button');

if (authoring && edit && markdown && save) {
  const slug = authoring.dataset.slug ?? '';
  const editStatus = edit.querySelector('p[role="status"]');
  let revision: string | null | undefined;
  let original = '';
  let loading = false;

  authoring.hidden = false;
  window.addEventListener('beforeunload', (event) => {
    if (markdown.value === original) return;
    event.preventDefault();
  });

  const loadMarkdown = async () => {
    if (loading || revision !== undefined) return;
    loading = true;
    try {
      const document = await learnRequest<{ markdown: string; revision: string | null }>({ action: 'read', slug });
      revision = document.revision;
      markdown.value = document.markdown;
      original = markdown.value;
      markdown.disabled = false;
      save.disabled = false;
      if (editStatus) editStatus.textContent = '';
    } catch (error) {
      if (editStatus) editStatus.textContent = (error as Error).message;
    } finally {
      loading = false;
    }
  };

  let activeTool: { button: HTMLButtonElement; panel: HTMLElement } | undefined;
  for (const button of authoring.querySelectorAll<HTMLButtonElement>('.learn-toolbar button')) {
    const panel = document.getElementById(button.getAttribute('aria-controls') ?? '');
    if (!panel) continue;
    const toggle = () => {
      const closing = activeTool?.button === button;
      if (activeTool) {
        activeTool.button.setAttribute('aria-expanded', 'false');
        activeTool.panel.hidden = true;
        activeTool = undefined;
      }
      if (closing) return;
      button.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
      activeTool = { button, panel };
      if (panel === edit) void loadMarkdown();
    };
    button.addEventListener('click', toggle);
    if (panel === edit && new URLSearchParams(window.location.search).has('edit')) toggle();
  }
  for (const form of authoring.querySelectorAll('form')) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const values = new FormData(form);
      const data = { ...Object.fromEntries(values), topics: values.getAll('topics') };
      const submitter = event.submitter as HTMLButtonElement | null;
      const action = form.dataset.learnAction === 'create' ? submitter?.value ?? 'new-note' : form.dataset.learnAction;
      const resultStatus = form.querySelector('p[role="status"]');
      const buttons = [...form.querySelectorAll('button')];
      buttons.forEach((button) => { button.disabled = true; });
      if (resultStatus) resultStatus.textContent = 'Saving…';
      try {
        const { url } = await learnRequest<{ url: string }>({ ...data, action, slug, revision });
        if (action === 'save') original = String(values.get('markdown'));
        window.location.assign(url + (action === 'new-note' ? '?edit=1' : ''));
      } catch (error) {
        if (resultStatus) resultStatus.textContent = (error as Error).message;
      } finally {
        buttons.forEach((button) => { button.disabled = false; });
      }
    });
  }
}
import { searchLearning, type SearchEntry, type SearchResponse } from '../lib/learning-search';

