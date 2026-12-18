import { platformFetchStatus } from '@linearbits/shared/api/client';

/** Static catalog URL published from BigO City data. */
export const ROOM_CATALOG_URL = '/erp-apps/big-o-city/data/rooms.json';

/** One row of `data/rooms.json`: a problem's memory room in the library. */
export type GalleryRoom = {
  readonly id: string;
  readonly title: string;
  readonly courseId: string;
  readonly setting: string;
  readonly pattern: string;
  readonly complexity: string;
  /** Only Learn-approved public cues; every other room's scene stays behind the gated spec. */
  readonly scene?: string;
  readonly imageKeys: readonly string[];
};

/** The parts of a room spec (`GET /api/learn/memory-rooms/<id>`) the library shows. */
export type RoomSpec = {
  readonly id: string;
  readonly setting: string;
  readonly kit?: string;
  readonly settingLine: string;
  readonly data: string;
  readonly turn?: string;
  readonly oddity: string;
  readonly trap?: string | null;
  readonly climb?: { readonly complexity?: string };
  readonly tone?: { readonly register?: string };
  readonly probe: { readonly means: string };
};

export class MissingFile extends Error {}

/** The viewer's plan does not open this room yet (Learn's memory-room paywall answered). */
export class LockedRoom extends Error {}

/** Lower-case letters and digits separated by single spaces, so punctuation never blocks a match. */
export function searchable(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

const roomHaystackCache = new WeakMap<object, string>();

function roomHaystack(room: GalleryRoom): string {
  let haystack = roomHaystackCache.get(room);
  if (haystack === undefined) {
    haystack = searchable(
      [room.id, room.title, room.courseId, room.pattern, room.setting, room.scene ?? ''].join(' '),
    );
    roomHaystackCache.set(room, haystack);
  }
  return haystack;
}

export function filterRooms(
  rooms: readonly GalleryRoom[],
  query: string,
  courseId = '',
): readonly GalleryRoom[] {
  const needle = searchable(query);
  return rooms.filter(
    (room) =>
      (!courseId || room.courseId === courseId) &&
      (!needle || roomHaystack(room).includes(needle)),
  );
}

/** Courses in first-seen order with their room counts. */
export function courseCounts(
  rooms: readonly GalleryRoom[],
): readonly { readonly id: string; readonly count: number }[] {
  const counts = new Map<string, number>();
  for (const room of rooms) counts.set(room.courseId, (counts.get(room.courseId) ?? 0) + 1);
  return [...counts].map(([id, count]) => ({ id, count }));
}

export function humanize(id: string): string {
  return id.replaceAll('-', ' ');
}

/** Fetches a static file; a missing one may fall through to the app shell's HTML, which counts as missing. */
export async function fetchStatic(url: string, signal?: AbortSignal): Promise<Response> {
  const response = await fetch(url, signal ? { signal } : undefined);
  if (response.status === 404) throw new MissingFile(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  if ((response.headers.get('content-type') ?? '').includes('text/html')) {
    throw new MissingFile(url);
  }
  return response;
}

async function readJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  return (await (await fetchStatic(url, signal)).json()) as T;
}

let catalog: Promise<readonly GalleryRoom[]> | null = null;

/** The library index, read once per session. */
export function loadRoomCatalog(): Promise<readonly GalleryRoom[]> {
  catalog ??= readJson<GalleryRoom[]>(ROOM_CATALOG_URL).catch((error: unknown) => {
    catalog = null;
    throw error;
  });
  return catalog;
}

/**
 * Room specs are paid Learn content, so they come from Learn's gated endpoint
 * (free rooms for everyone, the rest with Pro), never from public static files.
 */
export async function loadRoomSpec(id: string, signal?: AbortSignal): Promise<RoomSpec> {
  const result = await platformFetchStatus<{ spec?: RoomSpec }>(
    `/api/learn/memory-rooms/${encodeURIComponent(id)}`,
    signal ? { signal } : {},
  );
  if (result.ok) {
    if (!result.data.spec) throw new MissingFile(id);
    return result.data.spec;
  }
  if (result.status === 404) throw new MissingFile(id);
  if (result.status === 401 || result.status === 402 || result.status === 403) {
    throw new LockedRoom(result.error);
  }
  throw new Error(result.error);
}
