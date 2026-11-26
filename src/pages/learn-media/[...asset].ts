import { readFile } from 'node:fs/promises';
import type { APIRoute, GetStaticPaths } from 'astro';
import { readLibrary } from '../../lib/learning';

export const getStaticPaths = (async () => {
  const library = await readLibrary();
  if (!library) return [];
  return [...library.media].map(([asset, file]) => ({ params: { asset }, props: file }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await readFile(props.path)), {
    headers: { 'Content-Type': props.type, 'Cache-Control': 'no-store' },
  });
