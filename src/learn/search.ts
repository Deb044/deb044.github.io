import type { APIRoute } from 'astro';
import { readLibrary } from '../lib/learning';

export const GET: APIRoute = async () => {
  const library = await readLibrary();
  return Response.json(library?.search ?? []);
};
