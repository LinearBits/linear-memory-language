// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { publishAccountSession, resetAccountSessionForTests } from '@/lib/session/accountSession';
import {
  readBookmarkedRooms,
  readGuideOpen,
  subscribeBigOCityCloudHydration,
  subscribeBigOCitySessionRefresh,
  toggleBookmarkedRoom,
} from './prefs';

type CloudState = {
  readonly guideOpen?: boolean;
  readonly bookmarks?: readonly string[];
  readonly bookmarkTimes?: Readonly<Record<string, number>>;
};

const cloud = vi.hoisted(() => ({
  writes: [] as unknown[],
  arrive: (_remote: unknown, _accountId: string): void => undefined,
}));

vi.mock('@/lib/persistence/moduleState', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/persistence/moduleState')>()),
  createModuleStateStore: () => ({
    scheduleWrite: (_key: string, value: unknown) => void cloud.writes.push(value),
    hydrate: (_key: string, applyRemote: typeof cloud.arrive) => {
      cloud.arrive = applyRemote;
      return () => undefined;
    },
  }),
}));

const ACCOUNT = 'acct-1';
const BOOKMARKS = `lb.erp.big-o-city.bookmarks@${ACCOUNT}`;
const NOON = Date.UTC(2026, 0, 5, 12);

const bookmarks = () => [...readBookmarkedRooms()].sort();
const lastWrite = () => cloud.writes.at(-1) as CloudState;

/** Another device: what it already stored, then the cloud copy it loads. */
function onAnotherDevice(stored: readonly string[], remote: CloudState) {
  window.localStorage.clear();
  window.localStorage.setItem(BOOKMARKS, JSON.stringify(stored));
  const refreshed = vi.fn();
  subscribeBigOCityCloudHydration(refreshed);
  cloud.arrive(remote, ACCOUNT);
  return refreshed;
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(NOON);
  window.localStorage.clear();
  cloud.writes.length = 0;
  publishAccountSession({ id: ACCOUNT, anonymous: false });
});

afterEach(() => {
  vi.useRealTimers();
  resetAccountSessionForTests();
});

describe('big-o-city bookmark sync', () => {
  it('keeps a bookmark removed here out when a stale cloud copy still lists it', () => {
    toggleBookmarkedRoom('two-sum');
    toggleBookmarkedRoom('max-heap');
    vi.setSystemTime(NOON + 60_000);
    expect(toggleBookmarkedRoom('two-sum')).toBe(false);
    const refreshed = vi.fn();
    subscribeBigOCityCloudHydration(refreshed);

    cloud.arrive({ bookmarks: ['two-sum', 'max-heap'] }, ACCOUNT);

    expect(bookmarks()).toEqual(['max-heap']);
    expect(refreshed).not.toHaveBeenCalled();
    expect(lastWrite().bookmarks).toEqual(['max-heap']);
    expect(lastWrite().bookmarkTimes?.['two-sum']).toBe(NOON + 60_000);
  });

  it('drops a bookmark that another device removed', () => {
    toggleBookmarkedRoom('two-sum');
    toggleBookmarkedRoom('max-heap');
    vi.setSystemTime(NOON + 60_000);
    toggleBookmarkedRoom('two-sum');
    const synced = lastWrite();
    cloud.writes.length = 0;

    const refreshed = onAnotherDevice(['two-sum', 'max-heap'], synced);

    expect(bookmarks()).toEqual(['max-heap']);
    expect(refreshed).toHaveBeenCalledTimes(1);
    expect(cloud.writes).toEqual([]);
  });

  it('keeps a bookmark added on another device, even one removed here earlier', () => {
    toggleBookmarkedRoom('two-sum');
    vi.setSystemTime(NOON + 60_000);
    toggleBookmarkedRoom('two-sum');
    toggleBookmarkedRoom('max-heap');
    const refreshed = vi.fn();
    subscribeBigOCityCloudHydration(refreshed);

    cloud.arrive(
      {
        bookmarks: ['two-sum', 'lru-cache'],
        bookmarkTimes: {
          'two-sum': NOON + 120_000,
          'lru-cache': NOON + 120_000,
        },
      },
      ACCOUNT,
    );

    expect(bookmarks()).toEqual(['lru-cache', 'max-heap', 'two-sum']);
    expect(refreshed).toHaveBeenCalledTimes(1);
    expect(lastWrite().bookmarks?.toSorted()).toEqual(['lru-cache', 'max-heap', 'two-sum']);
  });

  it('still merges a cloud copy saved before removals were tracked', () => {
    const refreshed = onAnotherDevice(['max-heap'], { bookmarks: ['two-sum'] });

    expect(bookmarks()).toEqual(['max-heap', 'two-sum']);
    expect(refreshed).toHaveBeenCalledTimes(1);
  });

  it('notifies bookmark and room-spec subscribers when the account signs out', () => {
    toggleBookmarkedRoom('two-sum');
    const bookmarkRefreshed = vi.fn();
    const roomRefreshed = vi.fn();
    const stopBookmarks = subscribeBigOCityCloudHydration(bookmarkRefreshed);
    const stopRoom = subscribeBigOCitySessionRefresh(roomRefreshed);

    publishAccountSession({ id: null, anonymous: true });

    expect(bookmarkRefreshed).toHaveBeenCalledTimes(1);
    expect(roomRefreshed).toHaveBeenCalledTimes(1);
    expect(bookmarks()).toEqual([]);
    stopBookmarks();
    stopRoom();
  });
});

it('merges visits only once per account and reports successful writes only', () => {
  const changed = vi.fn();
  const stop = subscribeBigOCityCloudHydration(changed);
  const key = 'lb.erp.big-o-city.visited@';
  const writes = vi.spyOn(window.localStorage, 'setItem');
  try {
    cloud.arrive({ visited: ['a', 'a', '', 42] }, ACCOUNT);
    cloud.arrive({ visited: ['a'] }, ACCOUNT);
    cloud.arrive({ visited: ['b'] }, 'other');
    expect(localStorage.getItem(key + ACCOUNT)).toBe('["a"]');
    expect(localStorage.getItem(key + 'other')).toBe('["b"]');
    expect(writes).toHaveBeenCalledTimes(2);
    writes.mockImplementationOnce(() => {
      throw new Error('quota exceeded');
    });
    cloud.arrive({ visited: ['c'] }, ACCOUNT);
    expect(changed).toHaveBeenCalledTimes(2);
    expect(localStorage.getItem(key + ACCOUNT)).toBe('["a"]');
  } finally {
    writes.mockRestore();
    stop();
  }
});

it('keeps the newest 500 bookmarks, trims blank remote ids, and hydrates guideOpen when unset', () => {
  const refreshed = vi.fn();
  const stop = subscribeBigOCityCloudHydration(refreshed);
  try {
    for (let i = 0; i < 500; i += 1) {
      vi.setSystemTime(NOON + i);
      toggleBookmarkedRoom(`room-${i}`);
    }
    vi.setSystemTime(NOON + 10_000);
    expect(toggleBookmarkedRoom('room-500')).toBe(true);
    const saved = readBookmarkedRooms();
    expect(saved.size).toBe(500);
    expect(saved.has('room-500')).toBe(true);
    expect(saved.has('room-0')).toBe(false);

    cloud.arrive(
      {
        guideOpen: false,
        bookmarks: ['  lru-cache  ', '   '],
        bookmarkTimes: {
          'lru-cache': NOON + 20_000,
          '   ': NOON + 20_001,
        },
      },
      ACCOUNT,
    );
    expect(readGuideOpen()).toBe(false);
    expect(readBookmarkedRooms().has('lru-cache')).toBe(true);
    expect(readBookmarkedRooms().has('')).toBe(false);
    expect(readBookmarkedRooms().has('room-0')).toBe(false);
    expect(refreshed).toHaveBeenCalled();
  } finally {
    stop();
  }
});

it('syncs the merged snapshot to cloud even when localStorage.setItem throws, and skips stale accounts', () => {
  toggleBookmarkedRoom('local-room');
  vi.setSystemTime(NOON + 60_000);
  const refreshed = vi.fn();
  const stop = subscribeBigOCityCloudHydration(refreshed);
  const writes = vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
    throw new Error('quota exceeded');
  });
  try {
    cloud.writes.length = 0;
    cloud.arrive(
      {
        guideOpen: false,
        visited: ['room-remote'],
        bookmarks: ['remote-room'],
        bookmarkTimes: { 'remote-room': NOON + 30_000 },
      },
      ACCOUNT,
    );
    expect(cloud.writes).toHaveLength(1);
    const written = lastWrite() as CloudState & { visited?: string[] };
    expect(written.guideOpen).toBe(false);
    expect(written.visited).toEqual(['room-remote']);
    expect(written.bookmarks?.toSorted()).toEqual(['local-room', 'remote-room']);
    expect(written.bookmarkTimes).toEqual({
      'local-room': NOON,
      'remote-room': NOON + 30_000,
    });

    cloud.writes.length = 0;
    cloud.arrive(
      {
        bookmarks: ['other-room'],
        bookmarkTimes: { 'other-room': NOON + 90_000 },
      },
      'other-account',
    );
    expect(cloud.writes).toEqual([]);
  } finally {
    writes.mockRestore();
    stop();
  }
});
