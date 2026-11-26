import { readFile } from 'node:fs/promises';
import type { APIRoute } from 'astro';
import { learningPath, readLibrary } from '../lib/learning';
import { isLocal } from './request';

export const GET: APIRoute = async ({ params, url }) => {
  if (!isLocal(url)) return new Response(null, { status: 404 });
  const library = await readLibrary();
  const file = params.asset && library?.media.get(params.asset);
  if (!file) return new Response(null, { status: 404 });
  const path = await learningPath(file.path).catch(() => null);
  if (!path) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(await readFile(path)), {
    headers: { 'Content-Type': file.type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  });
};
