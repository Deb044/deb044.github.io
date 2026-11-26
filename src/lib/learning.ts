import { lstat, readdir, readFile, realpath } from 'node:fs/promises';
import { isAbsolute, join, posix, relative, resolve, sep } from 'node:path';
import matter from 'gray-matter';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';
import { visit } from 'unist-util-visit';
import type { Root } from 'mdast';

interface Page {
  title: string;
  slug: string;
  breadcrumbs: { title: string; slug: string }[];
  source?: string;
  body?: string;
}

export interface Topic extends Page {
  kind: 'topic';
  directory: string;
  children: Entry[];
}

interface Note extends Page {
  kind: 'note';
  source: string;
  body: string;
}

export type Entry = Topic | Note;

const mediaTypes = {
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
};
type MediaExtension = keyof typeof mediaTypes;

function titleFromName(value: string) {
  return value.replace(/[-_]+/g, ' ').replace(/\b\w+/g, (word) => {
    const acronyms = ['ai', 'ml', 'rl', 'marl', 'vla', 'vlm', 'llm', 'mdp', 'lora'];
    if (acronyms.includes(word.toLowerCase())) return word.toUpperCase();
    return word.charAt(0).toUpperCase() + word.slice(1);
  });
}

export function slugFromName(value: string) {
  return value.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}

function pathUrl(prefix: string, path: string) {
  return prefix + (path ? path.split('/').map(encodeURIComponent).join('/') : '');
}

export function learnUrl(slug: string) {
  return pathUrl('/learn/', slug) + (slug ? '/' : '');
}

export const editableLearn = import.meta.env.DEV && Boolean(process.env.ASTRO_LEARNING_ROOT);
const configuredRoot = import.meta.env.DEV ? process.env.ASTRO_LEARNING_ROOT : process.env.ASTRO_PUBLIC_LEARNING_ROOT;
const root = configuredRoot ? resolve(configuredRoot) : undefined;
let snapshot: { read: ReturnType<typeof scanLibrary>; expires: number } | undefined;
let markdownCache = new Map<string, { version: string; title: string; body: string; source: string }>();

export function refreshLibrary() {
  snapshot = undefined;
}

export async function readLibrary() {
  if (!root) return null;
  if (snapshot && snapshot.expires > Date.now()) return snapshot.read;

  const read = scanLibrary(root);
  const latest = { read, expires: Infinity };
  snapshot = latest;
  try {
    return await read;
  } catch (error) {
    if (snapshot === latest) refreshLibrary();
    throw error;
  } finally {
    latest.expires = editableLearn ? Date.now() + 1500 : Infinity;
  }
}

export async function learningPath(source: string) {
  if (!root || isAbsolute(source) || source.split('/').some((part) => part.startsWith('.'))) {
    throw new Error('Invalid Learning path.');
  }
  const candidate = join(root, source);
  const actual = await realpath(candidate);
  const path = relative(root, actual);
  if (isAbsolute(path) || path === '..' || path.startsWith('..' + sep) || relative(candidate, actual)) {
    throw new Error('The Learning path must stay inside the checkout.');
  }
  return actual;
}

export function parseLearningMarkdown(raw: string) {
  // Restrict frontmatter to YAML. Other gray-matter engines can evaluate code.
  return /^---[ \t]*\r?\n/.test(raw)
    ? matter(raw, { language: 'yaml' })
    : { content: raw, data: { title: undefined } };
}

async function scanLibrary(root: string) {

  const pages = new Map<string, Entry>();
  const sourceToUrl = new Map<string, string>();
  const media = new Map<string, { path: string; type: string }>();
  const nextCache: typeof markdownCache = new Map();

  async function readMarkdown(source: string) {
    const path = join(root, source);
    const file = await lstat(path);
    if (!file.isFile()) throw new Error('Only regular Markdown files can be read.');
    const version = [file.size, file.mtimeMs, file.ctimeMs].join(':');
    const previous = markdownCache.get(source);
    if (previous?.version === version) {
      nextCache.set(source, previous);
      return previous;
    }
    const raw = await readFile(await learningPath(source), 'utf8');
    let markdown: ReturnType<typeof parseLearningMarkdown>;
    try {
      markdown = parseLearningMarkdown(raw);
    } catch {
      // Keep the library browsable if an externally edited note has invalid YAML.
      markdown = { content: raw, data: { title: undefined } };
    }
    const fallback = titleFromName(posix.basename(source, posix.extname(source)));
    const title = typeof markdown.data.title === 'string' ? markdown.data.title.trim() : '';
    const entry = { version, title: title || fallback, body: markdown.content, source };
    nextCache.set(source, entry);
    return entry;
  }

  function addPage(page: Entry) {
    if (pages.has(page.slug)) throw new Error(`Duplicate Learn path: ${page.slug}`);
    pages.set(page.slug, page);
  }

  async function visitDirectory(
    directory: string,
    slug: string,
    ancestors: Page['breadcrumbs'],
  ): Promise<Topic> {
    const entries = (await readdir(await learningPath(directory), { withFileTypes: true }))
      .filter((entry) => !entry.name.startsWith('.') && entry.name !== 'node_modules')
      .sort((a, b) => a.name.localeCompare(b.name, 'en'));
    const overview = entries.find((entry) => entry.isFile() && entry.name.toLowerCase() === 'index.md');
    const overviewData = overview ? await readMarkdown(posix.join(directory, overview.name)) : undefined;
    const title = directory
      ? (overviewData?.title === 'Index' ? undefined : overviewData?.title) ?? titleFromName(posix.basename(directory))
      : 'Learn';
    const breadcrumbs = [...ancestors, { title, slug }];
    const topic: Topic = { ...overviewData, kind: 'topic', directory, title, slug, breadcrumbs, children: [] };
    addPage(topic);
    sourceToUrl.set(directory, learnUrl(slug));
    if (topic.source) sourceToUrl.set(topic.source, learnUrl(slug));

    for (const entry of entries) {
      if (entry === overview) continue;
      const source = posix.join(directory, entry.name);
      const extension = posix.extname(entry.name).toLowerCase();
      if (entry.isFile() && Object.hasOwn(mediaTypes, extension)) {
        media.set(source, { path: source, type: mediaTypes[extension as MediaExtension] });
        sourceToUrl.set(source, pathUrl('/learn-media/', source));
        continue;
      }

      if (!entry.isDirectory() && !(entry.isFile() && extension === '.md')) continue;
      const segment = slugFromName(entry.isDirectory() ? entry.name : entry.name.slice(0, -extension.length));
      if (!segment) throw new Error(`Learning file or directory needs a name with letters or digits: ${source}`);
      const childSlug = posix.join(slug, segment);

      if (entry.isDirectory()) {
        const child = await visitDirectory(source, childSlug, breadcrumbs);
        topic.children.push(child);
        continue;
      }

      const markdown = await readMarkdown(source);
      const note: Note = {
        ...markdown,
        kind: 'note',
        slug: childSlug,
        breadcrumbs: [...breadcrumbs, { title: markdown.title, slug: childSlug }],
      };
      addPage(note);
      sourceToUrl.set(source, learnUrl(childSlug));
      topic.children.push(note);
    }
    topic.children.sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === 'topic' ? -1 : 1;
      return a.title.localeCompare(b.title, 'en');
    });
    return topic;
  }

  const tree = await visitDirectory('', '', []);
  markdownCache = nextCache;
  const search = [...pages.values()].filter((page) => page.slug).map((page) => {
    const trail = page.breadcrumbs.slice(0, -1).map(({ title }) => title).join(' / ');
    return {
      url: learnUrl(page.slug),
      title: page.title,
      trail,
      lowerTitle: page.title.toLowerCase(),
      text: (page.title + ' ' + trail + ' ' + (page.body ?? '')).toLowerCase(),
    };
  });
  return { tree, pages, sourceToUrl, media, search };
}

export async function renderNote(page: Page, urls: Map<string, string>) {
  if (!page.body || !page.source) return '';
  const source = page.source;
  const content = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(() => (root: Root) => {
      visit(root, (node) => {
        if (node.type !== 'link' && node.type !== 'image' && node.type !== 'definition') return;
        const { url } = node;
        if (/^(https?:\/\/|mailto:|#)/i.test(url)) return;
        if (/^(\/\/|[a-z][a-z0-9+.-]*:)/i.test(url)) {
          node.url = '#';
          return;
        }
        const suffixIndex = url.search(/[?#]/);
        const path = suffixIndex < 0 ? url : url.slice(0, suffixIndex);
        const suffix = suffixIndex < 0 ? '' : url.slice(suffixIndex);
        try {
          const decoded = decodeURIComponent(path);
          const key = decoded.startsWith('/')
            ? posix.normalize(decoded.slice(1))
            : posix.join(posix.dirname(source), decoded);
          const candidate = key === '.' ? '' : key.replace(/\/$/, '');
          node.url = (urls.get(candidate) ?? urls.get(`${candidate}.md`) ?? path) + suffix;
        } catch {
          node.url = '#';
        }
      });
    })
    .use(remarkRehype)
    .use(rehypeKatex)
    .use(rehypeStringify)
    .process(page.body);
  return String(content);
}
