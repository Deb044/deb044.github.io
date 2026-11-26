import type { APIRoute } from 'astro';
import { createHash, randomUUID } from 'node:crypto';
import { lstat, mkdir, mkdtemp, readFile, rename, rm, rmdir, writeFile } from 'node:fs/promises';
import { basename, dirname, join, posix } from 'node:path';
import { type Entry, type Topic, learnUrl, learningPath, parseLearningMarkdown, readLibrary, refreshLibrary, slugFromName } from '../lib/learning';
import { isLocal } from './request';

type Library = NonNullable<Awaited<ReturnType<typeof readLibrary>>>;
type Fields = Record<string, unknown>;
const maxRequestBytes = 2 * 1024 * 1024;
const headers = { 'Cache-Control': 'no-store' };
let pendingWrite = Promise.resolve();

class LearnError extends Error {
  constructor(message: string, readonly status = 400) {
    super(message);
  }
}

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers });
}

async function readFields(request: Request): Promise<Fields> {
  if (!request.body || Number(request.headers.get('content-length')) > maxRequestBytes) {
    throw new LearnError('Markdown must be under 2 MB per request.', 413);
  }
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let body = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > maxRequestBytes) {
      await reader.cancel();
      throw new LearnError('Markdown must be under 2 MB per request.', 413);
    }
    body += decoder.decode(value, { stream: true });
  }
  try {
    const fields: unknown = JSON.parse(body + decoder.decode());
    if (fields && typeof fields === 'object' && !Array.isArray(fields)) return fields as Fields;
  } catch {}
  throw new LearnError('Invalid Learn request.');
}

function stringField(fields: Fields, key: string) {
  const value = fields[key];
  if (typeof value !== 'string') throw new LearnError('Invalid field: ' + key);
  return value;
}

function fileStem(title: string) {
  const slug = slugFromName(title);
  if (!slug || slug.length > 100 || /^(?:index|con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(slug)) {
    throw new LearnError('Choose a different name with letters or digits (up to 100 characters).');
  }
  return slug;
}

function findEntry(library: Library, slug: string) {
  const page = library.pages.get(slug);
  if (!page) throw new LearnError('This note or topic no longer exists. Reload Learn to continue.', 404);
  return page;
}

function findTopic(library: Library, slug: string) {
  const entry = findEntry(library, slug);
  if (entry.kind !== 'topic') throw new LearnError('The destination must be a topic.');
  return entry;
}

function revision(text: string) {
  return createHash('sha256').update(text).digest('hex');
}

async function readDocument(page: Entry) {
  if (!page.source) return { markdown: '', revision: null };
  const markdown = await readFile(await learningPath(page.source), 'utf8');
  return { markdown, revision: revision(markdown) };
}

function search(library: Library, raw: string) {
  const query = raw.trim().slice(0, 160).toLowerCase();
  if (!query) return { total: 0, matches: [] };
  const terms = query.split(/\s+/);
  const matches = library.search
    .filter((entry) => terms.every((term) => entry.text.includes(term)))
    .sort((a, b) => Number(b.lowerTitle.includes(query)) - Number(a.lowerTitle.includes(query)));
  return {
    total: matches.length,
    matches: matches.slice(0, 20).map(({ url, title, trail }) => ({ url, title, trail })),
  };
}

function newEntry(library: Library, parent: Entry, titleField: string) {
  const title = titleField.trim().replace(/\s+/g, ' ');
  if (title.length > 160) throw new LearnError('Use a title of 160 characters or fewer.');
  const stem = fileStem(title);
  const slug = posix.join(parent.slug, stem);
  if (library.pages.has(slug)) throw new LearnError('A note or topic already uses that name.', 409);
  const markdown = ['---', 'title: ' + JSON.stringify(title), '---', '', ''].join('\n');
  return { stem, slug, markdown };
}

async function createEntry(library: Library, fields: Fields) {
  const parent = findTopic(library, stringField(fields, 'slug'));
  const { stem, slug, markdown } = newEntry(library, parent, stringField(fields, 'title'));
  const folder = await learningPath(parent.directory);
  if (fields.action === 'new-note') {
    await writeFile(join(folder, stem + '.md'), markdown, { flag: 'wx' });
  } else {
    const topic = join(folder, stem);
    await mkdir(topic);
    try {
      await writeFile(join(topic, 'index.md'), markdown, { flag: 'wx' });
    } catch (error) {
      await rmdir(topic).catch(() => undefined);
      throw error;
    }
  }
  return { url: learnUrl(slug) };
}

async function groupTopics(library: Library, fields: Fields) {
  const parent = findTopic(library, stringField(fields, 'slug'));
  const selected: unknown = fields.topics;
  if (!Array.isArray(selected) || selected.length < 2 || new Set(selected).size !== selected.length) {
    throw new LearnError('Select at least two topics to group.');
  }
  const children = parent.children.filter((child): child is Topic => child.kind === 'topic' && selected.includes(child.slug));
  if (children.length !== selected.length) throw new LearnError('Select topics from the current folder.');

  const { stem, slug, markdown } = newEntry(library, parent, stringField(fields, 'title'));
  const folder = await learningPath(parent.directory);
  const target = join(folder, stem);
  const sources = await Promise.all(children.map((child) => learningPath(child.directory)));
  const staged = await mkdtemp(join(folder, '.group-'));
  const moves: { source: string; destination: string }[] = [];
  try {
    await writeFile(join(staged, 'index.md'), markdown, { flag: 'wx' });
    for (const source of sources) {
      const destination = join(staged, basename(source));
      await rename(source, destination);
      moves.push({ source, destination });
    }
    await ensureAbsent(target);
    await rename(staged, target);
  } catch (error) {
    const recoveries = await Promise.allSettled(
      moves.map(async ({ source, destination }) => {
        await ensureAbsent(source);
        await rename(destination, source);
      }),
    );
    if (recoveries.some((result) => result.status === 'rejected')) {
      throw new LearnError('Grouping was interrupted. Check the hidden ' + basename(staged) + ' folder for topics that could not be moved back.', 409);
    }
    await rm(join(staged, 'index.md'), { force: true });
    await rmdir(staged);
    throw error;
  }
  return { url: learnUrl(slug) };
}

async function ensureAbsent(target: string) {
  const existing = await lstat(target).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
    return null;
  });
  if (existing) throw new LearnError('A file already exists at that path.', 409);
}

async function trashTopic(page: Entry) {
  if (!page.slug || page.kind !== 'topic') throw new LearnError('Only topics below the library root can be deleted.');
  const source = await learningPath(page.directory);
  const trash = join(await learningPath(''), '.trash');
  await mkdir(trash, { recursive: true });
  if (!(await lstat(trash)).isDirectory()) throw new LearnError('The trash folder must be a regular directory.', 409);
  const record = await mkdtemp(join(trash, 'topic-'));
  try {
    await writeFile(join(record, 'original-path.txt'), page.directory + '\n', { flag: 'wx' });
    await rename(source, join(record, 'topic'));
  } catch (error) {
    await rm(join(record, 'original-path.txt'), { force: true });
    await rmdir(record);
    throw error;
  }
  return { url: learnUrl(page.breadcrumbs.at(-2)?.slug ?? '') };
}

async function saveDocument(page: Entry, fields: Fields) {
  const updated = stringField(fields, 'markdown');
  try {
    parseLearningMarkdown(updated);
  } catch {
    throw new LearnError('The YAML frontmatter is invalid. Check the settings at the top of the note.');
  }
  const current = await readDocument(page);
  if (fields.revision !== current.revision) {
    throw new LearnError('This file changed on disk. Keep a copy of your edits, then reload the editor.', 409);
  }

  if (page.source) {
    const target = await learningPath(page.source);
    const temporary = join(dirname(target), '.' + randomUUID() + '.tmp');
    await writeFile(temporary, updated, { flag: 'wx' });
    try {
      if (revision(await readFile(target, 'utf8')) !== current.revision) {
        throw new LearnError('This file changed on disk. Keep a copy of your edits, then reload the editor.', 409);
      }
      await rename(temporary, target);
    } finally {
      await rm(temporary, { force: true });
    }
  } else if (page.kind === 'topic') {
    await writeFile(join(await learningPath(page.directory), 'index.md'), updated, { flag: 'wx' });
  }
  return { url: learnUrl(page.slug) };
}

async function moveEntry(library: Library, page: Entry, fields: Fields) {
  if (!page.slug) throw new LearnError('The library root cannot be moved.');
  const parent = findTopic(library, stringField(fields, 'destination').trim().replace(/^\/|\/$/g, ''));
  if (page.kind === 'topic' && (parent.slug === page.slug || parent.slug.startsWith(page.slug + '/'))) {
    throw new LearnError('Choose a destination outside this topic.');
  }
  const source = await learningPath(page.kind === 'topic' ? page.directory : page.source);
  const newName = stringField(fields, 'name').trim();
  const stem = newName ? fileStem(newName) : posix.basename(page.slug);
  const filename = newName ? stem + (page.kind === 'note' ? '.md' : '') : basename(source);
  const slug = posix.join(parent.slug, stem);
  const target = join(await learningPath(parent.directory), filename);
  if (source === target) return { url: learnUrl(slug) };
  if (library.pages.has(slug)) throw new LearnError('A note or topic already uses that path.', 409);
  await ensureAbsent(target);
  await rename(source, target);
  return { url: learnUrl(slug) };
}

async function execute(fields: Fields) {
  const library = await readLibrary();
  if (!library) throw new LearnError('Learn is unavailable.', 404);
  if (fields.action === 'search') return search(library, stringField(fields, 'query'));
  if (fields.action === 'new-note' || fields.action === 'new-topic') return createEntry(library, fields);
  if (fields.action === 'group') return groupTopics(library, fields);
  const page = findEntry(library, stringField(fields, 'slug'));
  if (fields.action === 'read') return readDocument(page);
  if (fields.action === 'save') return saveDocument(page, fields);
  if (fields.action === 'move') return moveEntry(library, page, fields);
  if (fields.action === 'trash-topic') return trashTopic(page);
  throw new LearnError('Unknown Learn action.');
}

export const POST: APIRoute = async ({ request, url }) => {
  if (!isLocal(url) || request.headers.get('origin') !== url.origin ||
      request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return json({ error: 'Open Learn directly on localhost to use the editor.' }, 403);
  }
  try {
    const fields = await readFields(request);
    if (fields.action === 'read' || fields.action === 'search') return json(await execute(fields));

    const write = pendingWrite.then(async () => {
      refreshLibrary();
      try {
        return await execute(fields);
      } finally {
        refreshLibrary();
      }
    });
    pendingWrite = write.then(() => undefined, () => undefined);
    return json(await write);
  } catch (error) {
    if (error instanceof LearnError) return json({ error: error.message }, error.status);
    const code = (error as NodeJS.ErrnoException).code;
    if (code === 'EEXIST') return json({ error: 'That file already exists. Refresh Learn and try again.' }, 409);
    if (code === 'ENOENT') return json({ error: 'A file or topic moved. Refresh Learn and try again.' }, 409);
    console.error(error);
    return json({ error: 'Learn could not complete the request. Check your local server.' }, 500);
  }
};
