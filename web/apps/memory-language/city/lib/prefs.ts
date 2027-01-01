import {
  accountLocalKey,
  createModuleStateStore,
  readAccountLocalItem,
} from '@/lib/persistence/moduleState';
import { currentAccountSession, subscribeAccountSession } from '@/lib/session/accountSession';
import { subscribeMemoryRoomCacheInvalidation } from '@/platform/api/memoryRoomsApi';

import { mergeAccountProgress } from '../../chrome/mergeAccountProgress';

const BIG_O_CITY_CLOUD_EXTENSION = 'erp-big-o-city';
const GUIDE_KEY = 'lb.erp.big-o-city.guide';
const VISITED_KEY = 'lb.erp.big-o-city.visited';
const BOOKMARKS_KEY = 'lb.erp.big-o-city.bookmarks';
const BOOKMARK_TIMES_KEY = 'lb.erp.big-o-city.bookmark-times';
const MAX_STORED = 500;
const stateStore = createModuleStateStore(BIG_O_CITY_CLOUD_EXTENSION, {
  localPrefix: 'lb.erp.big-o-city.',
});

function localStore(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readStringSet(baseKey: string, accountId?: string | null): Set<string> {
  try {
    const raw = readAccountLocalItem(localStore(), baseKey, accountId);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((v): v is string => typeof v === 'string' && v.trim() !== ''));
  } catch {
    return new Set();
  }
}

function writeStringSet(
  baseKey: string,
  values: Iterable<string>,
  accountId?: string | null,
): void {
  try {
    window.localStorage.setItem(
      accountLocalKey(baseKey, accountId),
      JSON.stringify([...new Set(values)].slice(0, MAX_STORED)),
    );
  } catch {
    // Ignore storage quota errors in private mode.
  }
}

/**
 * When each room's bookmark was last added or removed, in epoch ms. A room with a
 * time but no bookmark was removed; that is what lets a removal outlive a stale copy.
 */
type BookmarkTimes = Readonly<Record<string, number>>;

interface BookmarkState {
  readonly rooms: ReadonlySet<string>;
  readonly times: BookmarkTimes;
}

function toBookmarkTimes(value: unknown): BookmarkTimes {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  return Object.fromEntries(
    Object.entries(value).filter(
      (entry): entry is [string, number] =>
        entry[0].trim() !== '' && typeof entry[1] === 'number' && entry[1] > 0,
    ),
  );
}

function readBookmarkTimes(accountId?: string | null): BookmarkTimes {
  try {
    const raw = readAccountLocalItem(localStore(), BOOKMARK_TIMES_KEY, accountId);
    return raw ? toBookmarkTimes(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

function orderedBookmarks(rooms: ReadonlySet<string>, times: BookmarkTimes): string[] {
  return [...new Set(rooms)]
    .map((id) => id.trim())
    .filter(Boolean)
    .sort((a, b) => (times[b] ?? 0) - (times[a] ?? 0))
    .slice(0, MAX_STORED);
}

function newestBookmarkTimes(times: BookmarkTimes): BookmarkTimes {
  return Object.fromEntries(
    Object.entries(times)
      .sort((a, b) => b[1] - a[1])
      .slice(0, MAX_STORED),
  );
}

function writeBookmarkTimes(times: BookmarkTimes, accountId?: string | null): void {
  try {
    window.localStorage.setItem(
      accountLocalKey(BOOKMARK_TIMES_KEY, accountId),
      JSON.stringify(newestBookmarkTimes(times)),
    );
  } catch {
    // Ignore storage quota errors in private mode.
  }
}

function writeBookmarks(
  rooms: ReadonlySet<string>,
  times: BookmarkTimes,
  accountId?: string | null,
): void {
  writeStringSet(BOOKMARKS_KEY, orderedBookmarks(rooms, times), accountId);
  writeBookmarkTimes(times, accountId);
}

/**
 * Per room, the side that changed it last wins. Rooms with no time on either side
 * come from before removals were tracked and keep the old rule: bookmarked on
 * either side stays bookmarked.
 */
function mergeBookmarks(local: BookmarkState, remote: BookmarkState) {
  const rooms = new Set<string>();
  const times: Record<string, number> = {};
  let localChanged = false;
  let remoteBehind = false;
  const ids = new Set([
    ...local.rooms,
    ...remote.rooms,
    ...Object.keys(local.times),
    ...Object.keys(remote.times),
  ]);
  for (const id of ids) {
    const localAt = local.times[id] ?? 0;
    const remoteAt = remote.times[id] ?? 0;
    const here = local.rooms.has(id);
    const there = remote.rooms.has(id);
    const kept = remoteAt > localAt ? there : localAt > remoteAt ? here : here || there;
    const at = Math.max(localAt, remoteAt);
    if (kept) rooms.add(id);
    if (at > 0) times[id] = at;
    if (kept !== here || at !== localAt) localChanged = true;
    if (kept !== there || at !== remoteAt) remoteBehind = true;
  }
  return { rooms, times, localChanged, remoteBehind };
}

interface BigOCityCloudState {
  readonly guideOpen: boolean;
  readonly visited: readonly string[];
  readonly bookmarks: readonly string[];
  readonly bookmarkTimes: BookmarkTimes;
}

function syncBigOCityCloud(snapshot?: BigOCityCloudState, accountId?: string | null): void {
  if (accountId !== undefined && accountId !== currentAccountSession().accountId) return;
  stateStore.scheduleWrite(
    'state.v1',
    snapshot ?? {
      guideOpen: readGuideOpen(),
      visited: [...readVisitedRooms()],
      bookmarks: [...readBookmarkedRooms()],
      bookmarkTimes: readBookmarkTimes(),
    },
  );
}

/** Whether the city's district guide is open; per browser, open unless closed before. */
export function readGuideOpen(accountId?: string | null): boolean {
  try {
    return readAccountLocalItem(window.localStorage, GUIDE_KEY, accountId) !== 'closed';
  } catch {
    return true;
  }
}

export function writeGuideOpen(open: boolean): void {
  try {
    window.localStorage.setItem(accountLocalKey(GUIDE_KEY), open ? 'open' : 'closed');
    syncBigOCityCloud();
  } catch {
    // Private windows may refuse storage; the guide simply reopens next visit.
  }
}

function readVisitedRooms(): Set<string> {
  return readStringSet(VISITED_KEY);
}

export function recordVisitedRoom(roomId: string): Set<string> {
  const clean = roomId.trim();
  const next = readVisitedRooms();
  if (!clean || next.has(clean)) return next;
  next.add(clean);
  writeStringSet(VISITED_KEY, next);
  syncBigOCityCloud();
  return next;
}

export function readBookmarkedRooms(): Set<string> {
  return readStringSet(BOOKMARKS_KEY);
}

export function toggleBookmarkedRoom(roomId: string): boolean {
  const clean = roomId.trim();
  if (!clean) return false;
  const next = readBookmarkedRooms();
  const added = !next.has(clean);
  if (added) next.add(clean);
  else next.delete(clean);
  const existingTimes = readBookmarkTimes();
  const times = {
    ...existingTimes,
    [clean]: Math.max(Date.now(), (existingTimes[clean] ?? 0) + 1),
  };
  writeBookmarks(next, times);
  syncBigOCityCloud();
  return added;
}

export function subscribeBigOCityCloudHydration(onHydrated?: () => void): () => void {
  const stopHydrate = stateStore.hydrate<{
    readonly guideOpen?: boolean;
    readonly visited?: readonly string[];
    readonly bookmarks?: readonly string[];
    readonly bookmarkTimes?: BookmarkTimes;
  }>('state.v1', (remote, accountId) => {
    if (!remote || typeof remote !== 'object') return;
    let changed = false;
    let cloudBehind = false;
    let guideOpen = readGuideOpen(accountId);
    if (typeof remote.guideOpen === 'boolean') {
      try {
        if (readAccountLocalItem(localStore(), GUIDE_KEY, accountId) === null) {
          window.localStorage.setItem(
            accountLocalKey(GUIDE_KEY, accountId),
            remote.guideOpen ? 'open' : 'closed',
          );
          guideOpen = remote.guideOpen;
          changed = true;
        }
      } catch {
        // Ignore private mode storage errors.
        guideOpen = remote.guideOpen;
      }
    }
    let visitedRooms = readStringSet(VISITED_KEY, accountId);
    if (Array.isArray(remote.visited)) {
      const visited = new Set(
        remote.visited.filter((v): v is string => typeof v === 'string' && v.trim() !== ''),
      );
      const mergedVisited = new Set(visitedRooms);
      for (const id of visited) {
        if (mergedVisited.size >= MAX_STORED) break;
        mergedVisited.add(id);
      }
      changed =
        mergeAccountProgress(
          accountId,
          VISITED_KEY,
          visited,
          (account) => readStringSet(VISITED_KEY, account),
          MAX_STORED,
        ) || changed;
      visitedRooms = mergedVisited;
    }
    let bookmarks = readStringSet(BOOKMARKS_KEY, accountId);
    let bookmarkTimes = readBookmarkTimes(accountId);
    if (Array.isArray(remote.bookmarks)) {
      const merged = mergeBookmarks(
        {
          rooms: bookmarks,
          times: bookmarkTimes,
        },
        {
          rooms: new Set(
            remote.bookmarks
              .filter((v): v is string => typeof v === 'string')
              .map((v) => v.trim())
              .filter(Boolean),
          ),
          times: toBookmarkTimes(remote.bookmarkTimes),
        },
      );
      bookmarks = merged.rooms;
      bookmarkTimes = merged.times;
      if (merged.localChanged) {
        writeBookmarks(merged.rooms, merged.times, accountId);
        changed = true;
      }
      cloudBehind = merged.remoteBehind;
    }
    if (changed) onHydrated?.();
    if (cloudBehind) {
      syncBigOCityCloud(
        {
          guideOpen,
          visited: [...visitedRooms],
          bookmarks: orderedBookmarks(bookmarks, bookmarkTimes),
          bookmarkTimes: newestBookmarkTimes(bookmarkTimes),
        },
        accountId,
      );
    }
  });
  const stopSession = subscribeAccountSession(() => {
    onHydrated?.();
  });
  return () => {
    stopHydrate();
    stopSession();
  };
}

/** Fires when account identity or memory-room entitlement caches reset. */
export function subscribeBigOCitySessionRefresh(onRefresh: () => void): () => void {
  const stopSession = subscribeAccountSession(() => onRefresh());
  const stopCache = subscribeMemoryRoomCacheInvalidation(() => onRefresh());
  return () => {
    stopSession();
    stopCache();
  };
}
