import type { APIRoute, GetStaticPaths } from 'astro';
import { learnUrl, readLibrary } from '../../lib/learning';

export const getStaticPaths = (async () => {
  const library = await readLibrary();
  if (!library) return [];
  const index = [...library.pages.values()]
    .filter((page) => page.slug)
    .map((page) => ({
      url: learnUrl(page.slug),
      title: page.title,
      trail: page.breadcrumbs.slice(0, -1).map(({ title }) => title).join(' / '),
      body: page.body ?? '',
    }));
  return [{ params: { index: 'search' }, props: { index } }];
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  Response.json(props.index, { headers: { 'Cache-Control': 'no-store' } });
