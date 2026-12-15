import { describe, expect, it } from 'vitest';
import { sortRowsBy } from '@memory/chrome/format';
import type { GalleryRoom } from './catalog';
import { ROOM_SORT_LABELS, ROOM_SORT_VALUES, ROOM_SORTS, toRoomSort } from './roomSort';

function room(id: string, courseId: string, pattern: string, paintings: number): GalleryRoom {
  return {
    id,
    title: id.replaceAll('-', ' '),
    courseId,
    setting: 'pantry-run',
    pattern,
    complexity: 'O(n)',
    imageKeys: Array.from({ length: paintings }, (_, index) => `memory-scenes/${id}-${index}.webp`),
  };
}

const ROOMS: GalleryRoom[] = [
  room('two-sum', 'arrays', 'Two pointers', 1),
  room('max-heap', 'heaps', 'Heap sift-up', 3),
  room('Kth-largest', 'heaps', 'Top K', 0),
  room('merge-intervals', 'arrays', 'Sweep', 1),
];

function ids(sort: string): string[] {
  return sortRowsBy(ROOMS, sort, ROOM_SORT_VALUES).map((entry) => entry.id);
}

describe('room table sorting', () => {
  it('keeps the catalog order without a sort', () => {
    expect(sortRowsBy(ROOMS, '', ROOM_SORT_VALUES)).toBe(ROOMS);
  });

  it('sorts names without regard to case, either way', () => {
    expect(ids('title')).toEqual(['Kth-largest', 'max-heap', 'merge-intervals', 'two-sum']);
    expect(ids('-title')).toEqual(['two-sum', 'merge-intervals', 'max-heap', 'Kth-largest']);
  });

  it('orders courses by their shown name and paintings by count, keeping ties in catalog order', () => {
    expect(ids('course')).toEqual(['two-sum', 'merge-intervals', 'max-heap', 'Kth-largest']);
    expect(ids('-paintings')).toEqual(['max-heap', 'two-sum', 'merge-intervals', 'Kth-largest']);
  });

  it('sorts by pattern', () => {
    expect(ids('pattern')).toEqual(['max-heap', 'merge-intervals', 'Kth-largest', 'two-sum']);
  });

  it('allows every column both ways and the catalog order, each with words', () => {
    expect(ROOM_SORTS).toEqual([
      '',
      'title',
      '-title',
      'course',
      '-course',
      'pattern',
      '-pattern',
      'paintings',
      '-paintings',
    ]);
    expect(Object.keys(ROOM_SORT_LABELS).sort()).toEqual([...ROOM_SORTS].sort());
  });

  it('reads anything that is not a room sort as the catalog order', () => {
    expect(toRoomSort('-paintings')).toBe('-paintings');
    expect(toRoomSort('complexity')).toBe('');
    expect(toRoomSort(undefined)).toBe('');
  });
});
