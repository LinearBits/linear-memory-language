import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  courseCounts,
  fetchStatic,
  filterRooms,
  humanize,
  MissingFile,
  searchable,
  type GalleryRoom,
} from './catalog';

const publicRoot = join(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../../../linear-bits/web/public/erp-apps/big-o-city',
);

function room(overrides: Partial<GalleryRoom>): GalleryRoom {
  return {
    id: 'two-sum-sorted',
    title: 'two sum sorted',
    courseId: 'arrays',
    setting: 'pantry-run',
    pattern: 'Opposing two pointers',
    complexity: 'O(n)',
    scene: 'sum too big, right steps in',
    imageKeys: ['memory-scenes/a.webp'],
    ...overrides,
  };
}

const ROOMS: GalleryRoom[] = [
  room({}),
  room({
    id: 'max-heap',
    title: 'max heap',
    courseId: 'heaps',
    setting: 'junk-yard',
    pattern: 'Heap sift-up',
    scene: 'the biggest rises',
  }),
  {
    id: 'kth-largest',
    title: 'kth largest',
    courseId: 'heaps',
    setting: 'pantry-run',
    pattern: 'Top K',
    complexity: 'O(n log k)',
    imageKeys: [],
  },
];

afterEach(() => vi.unstubAllGlobals());

describe('room library search', () => {
  it('ignores case and punctuation', () => {
    expect(searchable('Two-Sum, SORTED!')).toBe('two sum sorted');
    expect(searchable('  O(n²)  ')).toBe('o n²');
  });

  it('matches id, title, course, pattern, setting, and scene', () => {
    expect(filterRooms(ROOMS, 'two pointers').map((r) => r.id)).toEqual(['two-sum-sorted']);
    expect(filterRooms(ROOMS, 'junk yard').map((r) => r.id)).toEqual(['max-heap']);
    expect(filterRooms(ROOMS, 'BIGGEST').map((r) => r.id)).toEqual(['max-heap']);
    expect(filterRooms(ROOMS, 'heaps').map((r) => r.id)).toEqual(['max-heap', 'kth-largest']);
    expect(filterRooms(ROOMS, '')).toHaveLength(3);
    expect(filterRooms(ROOMS, 'graph')).toEqual([]);
    expect(filterRooms(ROOMS, 'undefined')).toEqual([]);
  });

  it('narrows by course as well as by text', () => {
    expect(filterRooms(ROOMS, '', 'heaps').map((r) => r.id)).toEqual(['max-heap', 'kth-largest']);
    expect(filterRooms(ROOMS, 'top k', 'heaps').map((r) => r.id)).toEqual(['kth-largest']);
    expect(filterRooms(ROOMS, 'top k', 'arrays')).toEqual([]);
  });

  it('counts courses in first-seen order', () => {
    expect(courseCounts(ROOMS)).toEqual([
      { id: 'arrays', count: 1 },
      { id: 'heaps', count: 2 },
    ]);
    expect(humanize('dynamic-programming')).toBe('dynamic programming');
  });

  it('caches normalized haystacks per room object across repeated keystrokes', () => {
    let patternReads = 0;
    const tracked: GalleryRoom = {
      id: 'sliding-window-max',
      title: 'Sliding Window Maximum',
      courseId: 'sliding-window',
      setting: 'observatory',
      get pattern() {
        patternReads += 1;
        return 'Monotonic deque';
      },
      complexity: 'O(n)',
      scene: 'tallest lens evicts smaller lenses',
      imageKeys: [],
    };
    for (const q of ['m', 'mo', 'mon', 'monotonic', 'deque', 'nope']) {
      filterRooms([tracked], q);
    }
    expect(patternReads).toBe(1);
    expect(filterRooms([tracked], 'monotonic')).toEqual([tracked]);
  });
});

describe('static files', () => {
  it('treats a 404 or the app shell answering for a missing file as missing', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () =>
          new Response('<!doctype html>', {
            headers: { 'content-type': 'text/html' },
          }),
      ),
    );
    await expect(fetchStatic('/erp-apps/big-o-city/data/rooms/nope.json')).rejects.toBeInstanceOf(
      MissingFile,
    );
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('', { status: 404 })),
    );
    await expect(fetchStatic('/x.json')).rejects.toBeInstanceOf(MissingFile);
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('', { status: 503 })),
    );
    await expect(fetchStatic('/x.json')).rejects.not.toBeInstanceOf(MissingFile);
  });

  it('lists paintings for every room and ships no paid room specs as public files', () => {
    const rooms = JSON.parse(
      readFileSync(join(publicRoot, 'data/rooms.json'), 'utf8'),
    ) as GalleryRoom[];
    expect(rooms.length).toBeGreaterThan(300);
    expect(new Set(rooms.map((entry) => entry.id)).size).toBe(rooms.length);
    for (const entry of rooms) expect(entry.imageKeys.length, entry.id).toBeGreaterThan(0);
    expect(existsSync(join(publicRoot, 'data/rooms'))).toBe(false);
    expect(existsSync(join(publicRoot, 'content/rooms'))).toBe(false);
  });
});
