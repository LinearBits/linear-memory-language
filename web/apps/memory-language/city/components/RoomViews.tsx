import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { chromeText, cn, DataTable, focusRing, type DataTableColumn } from '@linearbits/sdk/ui';
import { formatCount } from '@memory/chrome/format';
import { Grid } from '@memory/chrome/layout';
import { paintingUrl, roomPath } from '../paths';
import { humanize, type GalleryRoom } from '../lib/catalog';
import { toRoomSort, type RoomSort } from '../lib/roomSort';
import { eyebrowClass } from './parts';

type RoomListProps = {
  readonly rooms: readonly GalleryRoom[];
  readonly bookmarks: ReadonlySet<string>;
};

function BookmarkMark({ className }: { readonly className?: string }) {
  return (
    <>
      <Bookmark
        aria-hidden="true"
        className={cn('size-3 shrink-0 fill-current text-[var(--eh-ink)]', className)}
      />
      <span className="sr-only">Bookmarked</span>
    </>
  );
}

function RoomCard({
  room,
  bookmarked,
}: {
  readonly room: GalleryRoom;
  readonly bookmarked: boolean;
}) {
  const cover = room.imageKeys[0];
  return (
    <li>
      <Link
        to={roomPath(room.id)}
        className={cn(
          focusRing,
          'group flex h-full flex-col overflow-hidden rounded-[var(--radius)] border border-edge bg-panel hover:border-[var(--eh-line,var(--edge2))]',
        )}
      >
        <span className="block aspect-video bg-panel2">
          {cover && (
            <img
              src={paintingUrl(cover)}
              alt=""
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          )}
        </span>
        <span className="flex flex-1 flex-col gap-1 p-3">
          <span className={cn(eyebrowClass, 'flex items-center gap-1.5')}>
            <span className="min-w-0 truncate">
              {humanize(room.courseId)} · {room.complexity}
            </span>
            {bookmarked && <BookmarkMark className="ms-auto" />}
          </span>
          <span
            className={cn(chromeText.sm, 'font-semibold text-ink capitalize group-hover:underline')}
          >
            {room.title}
          </span>
          <span className={cn(chromeText.xs, 'text-ink3')}>{room.pattern}</span>
          {room.scene && (
            <span className={cn(chromeText.xs, 'text-ink2 italic')}>{room.scene}</span>
          )}
        </span>
      </Link>
    </li>
  );
}

/** Rooms as painting cards. */
export function RoomCards({ rooms, bookmarks }: RoomListProps) {
  return (
    <Grid as="ul" min="14rem" label="Rooms">
      {rooms.map((room) => (
        <RoomCard key={room.id} room={room} bookmarked={bookmarks.has(room.id)} />
      ))}
    </Grid>
  );
}

const DETAIL_COLUMNS: readonly DataTableColumn<GalleryRoom>[] = [
  {
    key: 'course',
    header: 'Course',
    sortable: true,
    render: (room) => <span className="capitalize">{humanize(room.courseId)}</span>,
  },
  {
    key: 'pattern',
    header: 'Pattern',
    sortable: true,
    wrap: true,
    render: (room) => <span className="block min-w-[10rem]">{room.pattern}</span>,
  },
  {
    key: 'complexity',
    header: 'Complexity',
    render: (room) => <span className="tabular-nums">{room.complexity}</span>,
  },
  {
    key: 'paintings',
    header: 'Paintings',
    align: 'right',
    sortable: true,
    render: (room) => formatCount(room.imageKeys.length),
  },
];

/** Rooms as one sortable row each: room, course, pattern, complexity, paintings. */
export function RoomTable({
  rooms,
  bookmarks,
  sort,
  onSort,
  onOpen,
  loading,
}: RoomListProps & {
  readonly loading: boolean;
  readonly sort: RoomSort;
  readonly onSort: (sort: RoomSort) => void;
  readonly onOpen: (room: GalleryRoom) => void;
}) {
  const columns = useMemo<readonly DataTableColumn<GalleryRoom>[]>(
    () => [
      {
        key: 'title',
        header: 'Room',
        sortable: true,
        wrap: true,
        render: (room) => (
          <span className="block min-w-[12rem]">
            <span className="flex items-center gap-1.5">
              <Link
                to={roomPath(room.id)}
                className={cn(
                  focusRing,
                  'font-medium text-ink capitalize hover:text-[var(--eh-ink)] hover:underline',
                )}
              >
                {room.title}
              </Link>
              {bookmarks.has(room.id) && <BookmarkMark />}
            </span>
            {room.scene && (
              <span className={cn(chromeText.xs, 'mt-0.5 block text-ink2 italic')}>
                {room.scene}
              </span>
            )}
          </span>
        ),
      },
      ...DETAIL_COLUMNS,
    ],
    [bookmarks],
  );
  return (
    <DataTable
      label="Rooms"
      columns={columns}
      rows={rooms}
      rowKey={(room) => room.id}
      loading={loading}
      empty={{ title: 'No rooms to list' }}
      sort={sort || undefined}
      sortClearable
      onSort={(next) => onSort(toRoomSort(next))}
      onRowActivate={onOpen}
    />
  );
}
