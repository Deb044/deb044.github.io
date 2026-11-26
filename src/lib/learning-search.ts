export type SearchResult = { url: string; title: string; trail: string };
export type SearchEntry = SearchResult & { lowerTitle: string; text: string };
export type SearchResponse = { total: number; matches: SearchResult[] };

export function searchLearning(entries: readonly SearchEntry[], raw: string): SearchResponse {
  const query = raw.trim().slice(0, 160).toLowerCase();
  if (!query) return { total: 0, matches: [] };
  const terms = query.split(/\s+/);
  const matches = entries
    .filter((entry) => terms.every((term) => entry.text.includes(term)))
    .sort((a, b) => Number(b.lowerTitle.includes(query)) - Number(a.lowerTitle.includes(query)));
  return {
    total: matches.length,
    matches: matches.slice(0, 20).map(({ url, title, trail }) => ({ url, title, trail })),
  };
}
