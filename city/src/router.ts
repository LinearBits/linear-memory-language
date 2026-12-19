import type { PageId } from './data/types';

export const PAGES: { id: PageId; label: string; description: string }[] = [
  { id: 'overview', label: 'Overview', description: 'The Memory Language manifesto & live specimen' },
  { id: 'grammar', label: 'Grammar', description: 'All 40 sections of v3.1 & v2.19' },
  { id: 'alphabet', label: 'Alphabet', description: '36 physical memory pegs (0–9, A–Z)' },
  { id: 'cast', label: 'Cast', description: '14 recurring characters & owners' },
  { id: 'cues', label: 'Cues', description: '26 causal inference puzzles' },
  { id: 'city', label: 'City 3D', description: '16 interactive Big O City districts' },
  { id: 'library', label: 'Library', description: '380 illustrated room specifications' },
  { id: 'extend', label: 'Extend', description: 'Build new domains & room dialects' },
];

const VALID_PAGES = new Set<PageId>(PAGES.map((p) => p.id));

export function readRouteFromSearch(search: string, embedded: boolean): PageId {
  if (embedded) return 'city';
  const params = new URLSearchParams(search);
  const explicit = params.get('page');
  if (explicit && VALID_PAGES.has(explicit as PageId)) return explicit as PageId;
  // Backward compatibility with legacy Big O City links
  if (params.get('view') === 'gallery' || params.get('problem')) return 'library';
  if (params.get('chamber')) return 'city';
  return 'overview';
}

export function buildPageUrl(page: PageId, extras?: Record<string, string | null>): URL {
  const url = new URL(window.location.href);
  // Keep clean query params per destination
  url.searchParams.delete('page');
  url.searchParams.delete('view');
  if (page !== 'library') {
    url.searchParams.delete('q');
    url.searchParams.delete('course');
    url.searchParams.delete('problem');
  }
  if (page !== 'city') {
    url.searchParams.delete('chamber');
  }
  if (page !== 'grammar') {
    url.searchParams.delete('section');
  }
  if (page !== 'overview') {
    url.searchParams.set('page', page);
  }
  if (page === 'library') {
    url.searchParams.set('view', 'gallery');
    url.searchParams.delete('page');
  }
  if (extras) {
    for (const [k, v] of Object.entries(extras)) {
      if (v) url.searchParams.set(k, v);
      else url.searchParams.delete(k);
    }
  }
  return url;
}

export function hrefForPage(page: PageId): string {
  if (page === 'overview') return './';
  if (page === 'library') return './?view=gallery';
  return `./?page=${page}`;
}
