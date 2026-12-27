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
