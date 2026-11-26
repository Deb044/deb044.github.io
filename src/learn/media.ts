import { readFile } from 'node:fs/promises';
import type { APIRoute } from 'astro';
import { editableLearn, learningPath, readLibrary } from '../lib/learning';
import { isLocal } from './request';

export async function getStaticPaths() {
  const library = await readLibrary();
  return library ? [...library.media.keys()].map((asset) => ({ params: { asset } })) : [];
}

export const GET: APIRoute = async ({ params, url }) => {
  if (editableLearn && !isLocal(url)) return new Response(null, { status: 404 });
  const library = await readLibrary();
  const file = params.asset && library?.media.get(params.asset);
  if (!file) return new Response(null, { status: 404 });
  const path = await learningPath(file.path).catch(() => null);
  if (!path) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(await readFile(path)), {
    headers: {
      'Content-Type': file.type,
      ...(editableLearn && { 'Cache-Control': 'no-store' }),
      'X-Content-Type-Options': 'nosniff',
    },
  });
};
