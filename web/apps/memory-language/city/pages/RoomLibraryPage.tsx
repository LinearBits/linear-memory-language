import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import { BookmarkIcon, LayoutGridIcon, LibraryBigIcon, ListIcon, ShuffleIcon } from 'lucide-react';
import { Btn, chromeText, cn, EmptyState, INPUT_CLS, Skeleton } from '@linearbits/sdk/ui';
import { Switch, ViewToggle, type ViewToggleOption } from '@memory/chrome/controls';
import { LoadFailed, noMatchesEmpty, SearchField } from '@memory/chrome/feedback';
import { countOf, formatCount, sortRowsBy } from '@memory/chrome/format';
import { Grid, Stack, Toolbar } from '@memory/chrome/layout';
import { Page } from '@memory/chrome/Page';
import { usePref } from '@memory/chrome/usePref';
import { useQueryParam, useQueryText } from '@memory/chrome/useQueryParam';
import { roomPath } from '../paths';
import {
  courseCounts,
  filterRooms,
  humanize,
  loadRoomCatalog,
  type GalleryRoom,
} from '../lib/catalog';
import { readBookmarkedRooms, subscribeBigOCityCloudHydration } from '../lib/prefs';
import {
  ROOM_SORT_LABELS,
  ROOM_SORT_VALUES,
  ROOM_SORTS,
  toRoomSort,
  type RoomSort,
} from '../lib/roomSort';
import { RoomCards, RoomTable } from '../components/RoomViews';

type LibraryView = 'cards' | 'list';

const VIEWS: readonly ViewToggleOption<LibraryView>[] = [
  { value: 'cards', label: 'Cards', icon: LayoutGridIcon },
  { value: 'list', label: 'List', icon: ListIcon },
];
const VIEW_MODES: readonly LibraryView[] = ['cards', 'list'];

const NO_ROOMS: readonly GalleryRoom[] = [];
const LEDE =
  'Find a problem by name, technique, setting, or course; every room follows the open Memory Language grammar.';

/**
 * `/learn/memory/city/rooms`: every Memory Language room, searchable (`?q=`), by course
 * (`?course=`), and sortable (`?sort=`: column headers in the list, a menu over the
 * cards).
 */
export default function RoomLibraryPage() {
  const runtime = useAppRuntime();
  const [bookmarks, setBookmarks] = useState<ReadonlySet<string>>(readBookmarkedRooms);
  useEffect(() => subscribeBigOCityCloudHydration(() => setBookmarks(readBookmarkedRooms())), []);
  const [view, setView] = usePref<LibraryView>('big-o-city.rooms.layout', 'cards', VIEW_MODES);
  const [bookmarkedOnly, setBookmarkedOnly] = usePref<boolean>(
    'big-o-city.rooms.bookmarked-only',
    false,
  );
  const [sort, setSort] = useQueryParam<RoomSort>('sort', '', { allowed: ROOM_SORTS });
  const navigate = useNavigate();
  const searchRef = useRef<HTMLInputElement>(null);
  const bookmarkedRef = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useQueryText('q');
  const [course, setCourse] = useQueryParam('course', '');
  const [art, setArt] = useQueryParam<'all' | 'painted'>('art', 'all', {
    allowed: ['all', 'painted'],
  });
  const searching = query.trim() !== '' || course !== '' || art !== 'all';
  const deferredQuery = useDeferredValue(query);

  const catalogQuery = useQuery(
    {
      queryKey: ['memory-language', 'room-catalog'],
      queryFn: async ({ signal }) => {
        try {
          return await loadRoomCatalog(signal);
        } catch (error: unknown) {
          if (!signal.aborted) {
            console.error('[big-o-city] room library unavailable', error);
          }
          throw error;
        }
      },
      staleTime: Infinity,
      retry: false,
    },
    runtime.queryClient,
  );
  const load = catalogQuery.isError
    ? ({ status: 'error' } as const)
    : catalogQuery.data
      ? ({ status: 'ready', rooms: catalogQuery.data } as const)
      : ({ status: 'loading' } as const);

  const rooms = load.status === 'ready' ? load.rooms : NO_ROOMS;
  const courses = useMemo(() => courseCounts(rooms), [rooms]);
  const found = useMemo(() => {
    const results = filterRooms(rooms, deferredQuery, course);
    return art === 'painted' ? results.filter((room) => room.imageKeys.length > 0) : results;
  }, [rooms, deferredQuery, course, art]);
  const matches = useMemo(
    () =>
      sortRowsBy(
        bookmarkedOnly ? found.filter((room) => bookmarks.has(room.id)) : found,
        sort,
        ROOM_SORT_VALUES,
      ),
    [found, bookmarkedOnly, bookmarks, sort],
  );
  const paintings = useMemo(
    () => rooms.reduce((total, room) => total + room.imageKeys.length, 0),
    [rooms],
  );

  const clearSearch = () => {
    setQuery('');
    setCourse(null, { resets: ['art'] });
  };
  const openRoom = (room: GalleryRoom) => {
    void navigate(roomPath(room.id));
  };
  const table = (
    <RoomTable
      rooms={matches}
      bookmarks={bookmarks}
      loading={load.status === 'loading'}
      sort={sort}
      onSort={setSort}
      onOpen={openRoom}
    />
  );

  return (
    <Page
      icon={LibraryBigIcon}
      title="Room library"
      description={
        load.status === 'ready'
          ? `${countOf(rooms.length, 'problem')} · ${countOf(paintings, 'room painting')}. ${LEDE}`
          : LEDE
      }
    >
      <Stack>
        <Toolbar
          label="Find rooms"
          start={
            <>
              <SearchField
                slashFocus
                inputRef={searchRef}
                value={query}
                onChange={setQuery}
                onClear={() => setQuery('')}
                label="Search rooms"
                placeholder="Try sliding window, graph, heap…"
                className="flex-[1_1_18rem]"
              />
              <label className="flex items-center gap-2">
                <span className={cn(chromeText.xs, 'text-ink3')}>Course</span>
                <select
                  value={course}
                  onChange={(event) => setCourse(event.target.value)}
                  className={cn(INPUT_CLS, 'w-auto max-w-[min(16rem,60vw)]')}
                >
                  <option value="">All courses</option>
                  {course && !courses.some((entry) => entry.id === course) && (
                    <option value={course}>{humanize(course)}</option>
                  )}
                  {courses.map((entry) => (
                    <option key={entry.id} value={entry.id}>
                      {humanize(entry.id)} ({formatCount(entry.count)})
                    </option>
                  ))}
                </select>
              </label>
              <Switch
                checked={art === 'painted'}
                onChange={(checked) => setArt(checked ? 'painted' : null)}
                label="With paintings"
              />
              <Switch
                ref={bookmarkedRef}
                checked={bookmarkedOnly}
                onChange={setBookmarkedOnly}
                label="Bookmarked only"
                disabled={!bookmarkedOnly && bookmarks.size === 0}
              />
            </>
          }
          end={
            <>
              <span
                className={cn(chromeText.xs, 'min-w-[4.5rem] text-end text-ink3 tabular-nums')}
                role="status"
              >
                {load.status === 'ready' ? countOf(matches.length, 'room') : ''}
              </span>
              {(searching || bookmarkedOnly) && (
                <Btn
                  variant="ghost"
                  onClick={() => {
                    clearSearch();
                    setBookmarkedOnly(false);
                    searchRef.current?.focus();
                  }}
                >
                  Reset filters
                </Btn>
              )}
              <Btn
                disabled={!matches.length || query !== deferredQuery}
                onClick={() => {
                  const room = matches[Math.floor(Math.random() * matches.length)];
                  if (room) openRoom(room);
                }}
              >
                <ShuffleIcon aria-hidden="true" className="size-3.5" />
                Random room
              </Btn>
              {view === 'cards' && (
                <label className="flex items-center gap-2">
                  <span className={cn(chromeText.xs, 'text-ink3')}>Sort</span>
                  <select
                    value={sort}
                    onChange={(event) => setSort(toRoomSort(event.target.value))}
                    className={cn(INPUT_CLS, 'w-auto')}
                  >
                    {ROOM_SORTS.map((value) => (
                      <option key={value} value={value}>
                        {ROOM_SORT_LABELS[value]}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <ViewToggle label="Room layout" options={VIEWS} value={view} onChange={setView} />
            </>
          }
        />

        {load.status === 'loading' ? (
          view === 'list' ? (
            table
          ) : (
            <Grid min="14rem" aria-busy="true">
              <Skeleton className="aspect-video" ariaLabel="Loading the room library" />
              <Skeleton className="aspect-video" />
              <Skeleton className="aspect-video" />
              <Skeleton className="aspect-video" />
            </Grid>
          )
        ) : load.status === 'error' ? (
          <LoadFailed
            title="The room library could not be loaded"
            error="Check your connection and try again."
            onRetry={() => void catalogQuery.refetch()}
          />
        ) : rooms.length === 0 ? (
          <EmptyState
            icon={<LibraryBigIcon />}
            title="The library has no rooms yet"
            hint="Rooms appear here once the room catalog is published."
          />
        ) : matches.length > 0 ? (
          view === 'list' ? (
            table
          ) : (
            <RoomCards rooms={matches} bookmarks={bookmarks} />
          )
        ) : found.length > 0 ? (
          <EmptyState
            {...noMatchesEmpty({
              onClear: () => setBookmarkedOnly(false),
              clearLabel: 'Show every room',
              focusAfterClear: bookmarkedRef,
              icon: <BookmarkIcon />,
              title: 'No bookmarked rooms here',
              hint: 'Bookmark a room from its page to keep it in this list.',
              action: searching && (
                <Btn
                  variant="ghost"
                  onClick={() => {
                    clearSearch();
                    searchRef.current?.focus();
                  }}
                >
                  Clear the search
                </Btn>
              ),
            })}
          />
        ) : (
          <EmptyState
            {...noMatchesEmpty({
              onClear: clearSearch,
              clearLabel: 'Clear the search',
              title: 'No rooms match this search',
            })}
          />
        )}
      </Stack>
    </Page>
  );
}
