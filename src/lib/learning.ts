import { readdir, readFile } from 'node:fs/promises';
import { join, posix } from 'node:path';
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
  children: Entry[];
}

interface Note extends Page {
  kind: 'note';
  source: string;
  body: string;
}

type Entry = Topic | Note;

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

function slugFromName(value: string) {
  return value.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}

function pathUrl(prefix: string, path: string) {
  return prefix + (path ? path.split('/').map(encodeURIComponent).join('/') : '');
}

export function learnUrl(slug: string) {
  return pathUrl('/learn/', slug) + (slug ? '/' : '');
}

export async function readLibrary() {
  // Build and preview modes never read the Learning checkout, even if its path is set.
  const root = import.meta.env.DEV ? process.env.ASTRO_LEARNING_ROOT : undefined;
  if (!root) return null;

  const pages = new Map<string, Entry>();
  const sourceToUrl = new Map<string, string>();
  const media = new Map<string, { path: string; type: string }>();

  async function readMarkdown(source: string) {
    const raw = await readFile(join(root!, source), 'utf8');
    // Limit frontmatter to YAML since some gray-matter engines can evaluate code.
    const markdown = /^---[ \t]*\r?\n/.test(raw)
      ? matter(raw, { language: 'yaml' })
      : { content: raw, data: { title: undefined } };
    const fallback = titleFromName(posix.basename(source, posix.extname(source)));
    const title = typeof markdown.data.title === 'string' ? markdown.data.title.trim() : '';
    return { title: title || fallback, body: markdown.content, source };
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
    const entries = (await readdir(join(root!, directory), { withFileTypes: true }))
      .filter((entry) => !entry.name.startsWith('.'))
      .sort((a, b) => a.name.localeCompare(b.name, 'en'));
    const overview = entries.find((entry) => entry.isFile() && entry.name.toLowerCase() === 'index.md');
    const overviewData = overview ? await readMarkdown(posix.join(directory, overview.name)) : undefined;
    const title = directory
      ? (overviewData?.title === 'Index' ? undefined : overviewData?.title) ?? titleFromName(posix.basename(directory))
      : 'Learn';
    const breadcrumbs = [...ancestors, { title, slug }];
    const topic: Topic = { ...overviewData, kind: 'topic', title, slug, breadcrumbs, children: [] };
    addPage(topic);
    sourceToUrl.set(directory, learnUrl(slug));
    if (topic.source) sourceToUrl.set(topic.source, learnUrl(slug));

    for (const entry of entries) {
      if (entry === overview) continue;
      const source = posix.join(directory, entry.name);
      const extension = posix.extname(entry.name).toLowerCase();
      if (entry.isFile() && Object.hasOwn(mediaTypes, extension)) {
        media.set(source, { path: join(root!, source), type: mediaTypes[extension as MediaExtension] });
        sourceToUrl.set(source, pathUrl('/learn-media/', source));
        continue;
      }

      if (!entry.isDirectory() && !(entry.isFile() && extension === '.md')) continue;
      const segment = slugFromName(entry.isDirectory() ? entry.name : entry.name.slice(0, -extension.length));
      if (!segment) throw new Error(`Learning file or directory needs a name with letters or digits: ${source}`);
      const childSlug = posix.join(slug, segment);

      if (entry.isDirectory()) {
        const child = await visitDirectory(source, childSlug, breadcrumbs);
        if (child.source || child.children.length) topic.children.push(child);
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
  return { tree, pages, sourceToUrl, media };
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
