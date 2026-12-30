import { create, insertMultiple, search, type AnyOrama } from '@orama/orama';

export type GalleryRoom = {
  id: string;
  title: string;
  courseId: string;
  setting: string;
  pattern: string;
  complexity: string;
  scene: string;
  imageKeys: string[];
};

const roomOramaCache = new WeakMap<
  readonly GalleryRoom[],
  { db: AnyOrama; byId: Map<string, GalleryRoom> }
>();

function getRoomOramaIndex(rooms: readonly GalleryRoom[]) {
  const cached = roomOramaCache.get(rooms);
  if (cached) return cached;
  const db = create({
    schema: {
      id: 'string',
      title: 'string',
      courseId: 'string',
      pattern: 'string',
      setting: 'string',
      scene: 'string',
      complexity: 'string',
    },
  });
  const byId = new Map<string, GalleryRoom>();
  const docs = rooms.map((entry) => {
    byId.set(entry.id, entry);
    return {
      id: entry.id,
      title: entry.title,
      courseId: entry.courseId,
      pattern: entry.pattern,
      setting: entry.setting,
      scene: entry.scene,
      complexity: entry.complexity,
    };
  });
  if (docs.length > 0) insertMultiple(db, docs);
  const built = { db, byId };
  roomOramaCache.set(rooms, built);
  return built;
}

export function searchRooms(
  rooms: readonly GalleryRoom[],
  rawSearch: string,
  course: string,
): GalleryRoom[] {
  const exact = rooms.filter((entry) => matchesRoom(entry, rawSearch, course));
  const query = rawSearch.trim();
  if (exact.length > 0 || query.length < 4 || rooms.length === 0) return exact;

  const { db, byId } = getRoomOramaIndex(rooms);
  const tolerance = query.length >= 7 ? 2 : 1;
  const results = search(db, {
    term: query,
    tolerance,
    limit: rooms.length,
    boost: { title: 4, pattern: 3, setting: 2, scene: 1 },
  });
  const out: GalleryRoom[] = [];
  if (!('hits' in results)) return out;
  for (const hit of results.hits) {
    const id = typeof hit.document.id === 'string' ? hit.document.id : '';
    const room = byId.get(id);
    if (room && (!course || room.courseId === course)) {
      out.push(room);
    }
  }
  return out;
}

function searchable(value: string): string {
  return value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const roomHaystackCache = new WeakMap<object, string>();

function roomHaystack(entry: GalleryRoom): string {
  let haystack = roomHaystackCache.get(entry);
  if (haystack === undefined) {
    haystack = searchable(
      [entry.id, entry.title, entry.courseId, entry.pattern, entry.setting, entry.scene, entry.complexity]
        .join(' '),
    );
    roomHaystackCache.set(entry, haystack);
  }
  return haystack;
}

export function matchesRoom(entry: GalleryRoom, search: string, course: string): boolean {
  if (course && entry.courseId !== course) return false;
  const words = searchable(search).split(' ').filter(Boolean);
  if (!words.length) return true;
  const haystack = roomHaystack(entry);
  return words.every((word) => haystack.includes(word));
}

/** Orders a written complexity by its growth, so O(1) comes first and O(n!) last. */
export function complexityRank(complexity: string): number {
  const first = complexity.toLowerCase().split(/[;,]|\s\(|\s·\s(?=o\()/)[0];
  const logs = /\blog\b/.test(first);
  const body = first.replace(/[·*]?\s*log\s*(?:\([^)]*\)+|\w+)/g, '');
  if (body.includes('!')) return 9;
  if (/\^\s*\(?[a-z]|ⁿ|\bc_n|\bc\(/.test(body)) return 8;
  if (/\^3|³/.test(body)) return 7;
  if (/\^2|²|[a-z)|]\s*[·*]\s*[(|σa-z]/.test(body.replace(/^o\(/, ''))) return logs ? 6 : 5;
  if (logs) return /^o\(\s*\)?/.test(body) && !/^o\(\s*[^\s)]/.test(body) ? 1 : 4;
  if (/^o\((?:√|sqrt)/.test(body)) return 2;
  return /^o\(1\)/.test(body) ? 0 : 3;
}

export function updateGalleryUrl(url: URL, search: string, course: string, problem: string | null) {
  for (const [key, value] of [['q', search], ['course', course], ['problem', problem]] as const) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  return url;
}
