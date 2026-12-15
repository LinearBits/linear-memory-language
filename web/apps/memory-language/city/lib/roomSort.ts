import { humanize, type GalleryRoom } from './catalog';

const SORT_KEYS = ['title', 'course', 'pattern', 'paintings'] as const;

type RoomSortKey = (typeof SORT_KEYS)[number];

/** A room table sort: a column key, `-` first for descending; `''` keeps the catalog's course order. */
export type RoomSort = '' | RoomSortKey | `-${RoomSortKey}`;

export const ROOM_SORTS: readonly RoomSort[] = [
  '',
  ...SORT_KEYS.flatMap((key) => [key, `-${key}` as const]),
];

/** What each sortable room column orders by, for `sortRowsBy`. */
export const ROOM_SORT_VALUES: Readonly<
  Record<RoomSortKey, (room: GalleryRoom) => string | number>
> = {
  title: (room) => room.title,
  course: (room) => humanize(room.courseId),
  pattern: (room) => room.pattern,
  paintings: (room) => room.imageKeys.length,
};

/** Each sort in words, for the card layout's sort menu. */
export const ROOM_SORT_LABELS: Readonly<Record<RoomSort, string>> = {
  '': 'Catalog order',
  title: 'Room, A to Z',
  '-title': 'Room, Z to A',
  course: 'Course, A to Z',
  '-course': 'Course, Z to A',
  pattern: 'Pattern, A to Z',
  '-pattern': 'Pattern, Z to A',
  paintings: 'Fewest paintings first',
  '-paintings': 'Most paintings first',
};

/** `value` as a room sort, or `''` (the catalog order) when it is not one. */
export function toRoomSort(value: string | undefined): RoomSort {
  return ROOM_SORTS.find((sort) => sort === value) ?? '';
}
