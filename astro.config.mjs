import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { normalizePath } from 'vite';

const deniedFiles = ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/Learning/**'];

const learn = {
  name: 'learn',
  hooks: {
    'astro:config:setup': ({ command, injectRoute, updateConfig }) => {
      const root = process.env.ASTRO_LEARNING_ROOT;
      const editable = command === 'dev' && Boolean(root);
      const publish = command === 'build' && Boolean(process.env.ASTRO_PUBLIC_LEARNING_ROOT);
      if (!editable && !publish) return;

      const routes = [
        ['/learn/[...slug]', './src/learn/Page.astro'],
        ['/learn-media/[...asset]', './src/learn/media.ts'],
        editable ? ['/learn-api', './src/learn/api.ts'] : ['/learn/search.json', './src/learn/search.ts'],
      ];
      for (const [pattern, file] of routes) {
        injectRoute({ pattern, entrypoint: new URL(file, import.meta.url), prerender: publish });
      }
      if (!editable) return;
      const notes = normalizePath(root).replace(/[?*\[\]{}()!+@]/g, '\\$&');
      updateConfig({
        vite: {
          server: {
            fs: { deny: [...deniedFiles, `${notes}/**`] },
          },
        },
      });
    },
  },
};

export default defineConfig({
  site: 'https://deb044.github.io',
  server: { host: '127.0.0.1' },
  devToolbar: { enabled: false },
  integrations: [learn],
  vite: {
    server: { cors: false, fs: { deny: deniedFiles }, watch: { ignored: ['**/Learning/**'] } },
  },
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
