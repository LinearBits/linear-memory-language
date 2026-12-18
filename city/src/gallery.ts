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
  const needle = searchable(search);
  if (!needle) return true;
  return roomHaystack(entry).includes(needle);
}

export function updateGalleryUrl(url: URL, search: string, course: string, problem: string | null) {
  for (const [key, value] of [['q', search], ['course', course], ['problem', problem]] as const) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  return url;
}
