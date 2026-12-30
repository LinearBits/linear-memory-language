import { useMemo, useRef, useState, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import { LayoutGridIcon, ListIcon } from 'lucide-react';
import { cn, focusRing, INPUT_CLS } from '@linearbits/sdk/ui';
import { canonicalItemId } from '@/lib/content/itemAliases';
import { memoryRoomPlateSrcAttrs, memoryRoomPlateThumb } from '@/lib/memory/memoryRoomPlate';
import { countLabel } from '@/lib/utils/plural';
import { ViewToggle } from '@memory/chrome/controls';
import { SearchField } from '@memory/chrome/feedback';
import { sortRowsBy } from '@memory/chrome/format';
import { loadRoomCatalog, searchable, type GalleryRoom } from '@memory/chrome/roomCatalog';
import { usePref } from '@memory/chrome/usePref';

export interface FoyerWingEntry {
  readonly courseId: string;
  readonly courseTitle: string;
  readonly count: number;
}

export interface FoyerCatalogDoor {
  readonly itemId: string;
  readonly title: string;
  readonly difficulty?: string | undefined;
  readonly courseId: string;
  readonly courseTitle: string;
  readonly topicTitle: string;
  readonly previewImageUrl?: string | undefined;
  readonly previewDomain?: string | undefined;
  readonly previewCue?: string | undefined;
  readonly plate?: string | null | undefined;
  readonly visited: boolean;
  readonly state?: 'faded' | 'fading' | 'firm' | 'fresh' | undefined;
}

const STATE_LABEL: Readonly<Record<NonNullable<FoyerCatalogDoor['state']>, string>> = {
  faded: 'Due now',
  fading: 'Fading',
  firm: 'Firm',
  fresh: 'New',
};

const VIEW_OPTIONS = [
  { value: 'grid' as const, label: 'Cards view', icon: LayoutGridIcon },
  { value: 'list' as const, label: 'Compact list', icon: ListIcon },
];

export interface FoyerSplitCatalogProps {
  readonly doors: readonly FoyerCatalogDoor[];
  readonly wings: readonly FoyerWingEntry[];
  readonly onOpenDoor: (itemId: string) => void;
  readonly onOpenPalette: () => void;
  readonly queueContent: ReactNode;
}

function isDueOrFading(door: FoyerCatalogDoor): boolean {
  return door.state === 'faded' || door.state === 'fading';
}

function formatSettingLabel(setting: string | undefined): string | undefined {
  if (!setting) return undefined;
  const trimmed = setting.trim();
  if (!trimmed) return undefined;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(trimmed)) return trimmed;
  const spaced = trimmed.replace(/-/g, ' ');
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

export function FoyerSplitCatalog({
  doors,
  wings,
  onOpenDoor,
  onOpenPalette,
  queueContent,
}: FoyerSplitCatalogProps) {
  const runtime = useAppRuntime();
  const [selectedWing, setSelectedWing] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [visit, setVisit] = useState('all');
  const [sort, setSort] = usePref('mroom.foyer.sort', '', ['', 'title', 'topic']);
  const searchRef = useRef<HTMLInputElement>(null);
  const [view, setView] = usePref<'grid' | 'list'>('mroom.foyer.view', 'grid');

  const catalogQuery = useQuery(
    {
      queryKey: ['memory-language', 'room-catalog'],
      // Static room catalog is optional (offline unit tests or restricted previews).
      queryFn: ({ signal }) => loadRoomCatalog(signal),
      staleTime: Infinity,
      retry: false,
    },
    runtime.queryClient,
  );

  const catalogMap = useMemo<ReadonlyMap<string, GalleryRoom>>(() => {
    const map = new Map<string, GalleryRoom>();
    for (const room of catalogQuery.data ?? []) {
      map.set(room.id, room);
      map.set(canonicalItemId(room.id), room);
    }
    return map;
  }, [catalogQuery.data]);

  const doorSearchIndex = useMemo(() => {
    const index = new Map<
      FoyerCatalogDoor,
      { readonly catalog: GalleryRoom | undefined; readonly haystack: string }
    >();
    for (const door of doors) {
      const catalog = catalogMap.get(door.itemId) ?? catalogMap.get(canonicalItemId(door.itemId));
      const haystack = searchable(
        [
          door.itemId,
          door.title,
          door.courseTitle,
          door.topicTitle,
          door.previewCue ?? '',
          catalog?.pattern ?? '',
          catalog?.setting ?? '',
          catalog?.scene ?? '',
        ].join(' '),
      );
      index.set(door, { catalog, haystack });
    }
    return index;
  }, [catalogMap, doors]);

  const dueCount = useMemo(() => doors.filter(isDueOrFading).length, [doors]);

  const filtered = useMemo(() => {
    const terms = searchable(query).split(/\s+/).filter(Boolean);
    const matches = doors.filter((door) => {
      if (selectedWing === 'due' && !isDueOrFading(door)) {
        return false;
      }
      if (selectedWing !== 'all' && selectedWing !== 'due' && door.courseId !== selectedWing) {
        return false;
      }
      if (visit !== 'all' && door.visited !== (visit === 'visited')) return false;
      const haystack = doorSearchIndex.get(door)?.haystack ?? '';
      return terms.every((term) => haystack.includes(term));
    });
    return sortRowsBy(matches, sort, {
      title: (door) => door.title,
      topic: (door) => door.topicTitle,
    });
  }, [doorSearchIndex, doors, query, selectedWing, sort, visit]);

  const activeWingTitle =
    selectedWing === 'all'
      ? 'All wings & scenes'
      : selectedWing === 'due'
        ? 'Due for recall'
        : (wings.find((wing) => wing.courseId === selectedWing)?.courseTitle ?? 'Selected wing');

  return (
    <div className="mroom-foyer__split" data-testid="foyer-split-catalog">
      <aside className="mroom-foyer__rail" aria-label="Room filters and tonight's queue">
        <div className="mroom-foyer__rail-card">
          <p className="mroom-foyer__rail-heading">Wings &amp; queues</p>
          <ul className="mroom-foyer__filter-list">
            <li>
              <button
                tabIndex={0}
                type="button"
                aria-pressed={selectedWing === 'all'}
                onClick={() => setSelectedWing('all')}
              >
                <span>All rooms</span>
                <span>{doors.length}</span>
              </button>
            </li>
            {dueCount > 0 || selectedWing === 'due' ? (
              <li>
                <button
                  tabIndex={0}
                  type="button"
                  aria-pressed={selectedWing === 'due'}
                  onClick={() => setSelectedWing('due')}
                >
                  <span>Due &amp; fading</span>
                  <span>{dueCount}</span>
                </button>
              </li>
            ) : null}
            {wings.map((wing) => (
              <li key={wing.courseId}>
                <button
                  tabIndex={0}
                  type="button"
                  aria-pressed={selectedWing === wing.courseId}
                  onClick={() => setSelectedWing(wing.courseId)}
                >
                  <span>{wing.courseTitle}</span>
                  <span>{wing.count}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="mroom-foyer__rail-card">
          <p className="mroom-foyer__rail-heading">Tonight&apos;s walk queue</p>
          {queueContent}
        </div>
      </aside>

      <div className="mroom-foyer__catalog">
        <div className="mroom-foyer__catalog-bar">
          <div>
            <h2>{activeWingTitle}</h2>
            <p className="mroom-foyer__note" role="status">
              {countLabel(filtered.length, 'room')}
            </p>
          </div>
          <div className="mroom-foyer__catalog-controls">
            <form
              className="mroom-foyer__search"
              onSubmit={(event) => {
                event.preventDefault();
                if (filtered[0]) onOpenDoor(filtered[0].itemId);
              }}
            >
              <SearchField
                value={query}
                inputRef={searchRef}
                onChange={setQuery}
                onClear={() => setQuery('')}
                label="Filter rooms and scenes"
                placeholder="Search title, topic, pattern…"
              />
              <button
                type="submit"
                tabIndex={0}
                disabled={!filtered.length}
                className="mroom-foyer__btn"
                title={filtered[0]?.title}
              >
                Open first
              </button>
            </form>
            <select
              className={cn(INPUT_CLS, 'w-auto')}
              aria-label="Filter by visits"
              value={visit}
              onChange={(event) => setVisit(event.target.value)}
            >
              <option value="all">All visits</option>
              <option value="new">Unvisited</option>
              <option value="visited">Visited</option>
            </select>
            <select
              className={cn(INPUT_CLS, 'w-auto')}
              aria-label="Sort rooms"
              value={sort}
              onChange={(event) => setSort(event.target.value as typeof sort)}
            >
              <option value="">House order</option>
              <option value="title">Title A–Z</option>
              <option value="topic">Topic A–Z</option>
            </select>
            <button
              tabIndex={0}
              type="button"
              className="mroom-foyer__btn"
              aria-label="Search the house"
              onClick={onOpenPalette}
            >
              Jump <kbd aria-hidden="true">/</kbd>
            </button>
            <ViewToggle
              label="Room layout"
              options={VIEW_OPTIONS}
              value={view}
              onChange={setView}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mroom-foyer__empty-grid">
            <p>No rooms match this filter.</p>
            {query || selectedWing !== 'all' || visit !== 'all' ? (
              <button
                tabIndex={0}
                type="button"
                className="mroom-foyer__btn"
                onClick={() => {
                  setQuery('');
                  setSelectedWing('all');
                  setVisit('all');
                  searchRef.current?.focus();
                }}
              >
                Reset filters
              </button>
            ) : null}
          </div>
        ) : view === 'list' ? (
          <div className="mroom-foyer__table-wrap">
            <ul className="mroom-foyer__room-list" aria-label="Memory rooms">
              {filtered.map((door) => {
                const catalog = doorSearchIndex.get(door)?.catalog;
                return (
                  <li key={door.itemId}>
                    <button
                      tabIndex={0}
                      type="button"
                      className={cn(focusRing, 'mroom-foyer__list-row')}
                      onClick={() => onOpenDoor(door.itemId)}
                    >
                      <span className="mroom-foyer__list-title">{door.title}</span>
                      <span className="mroom-foyer__list-meta">
                        {catalog?.pattern || door.previewDomain || door.topicTitle} ·{' '}
                        {door.courseTitle}
                      </span>
                      {catalog?.complexity ? (
                        <span className="mroom-foyer__list-badge">{catalog.complexity}</span>
                      ) : null}
                      {door.state ? (
                        <span className="mroom-foyer__list-state" data-state={door.state}>
                          {STATE_LABEL[door.state]}
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <ul className="mroom-foyer__room-grid" aria-label="Memory rooms">
            {filtered.map((door) => {
              const catalog = doorSearchIndex.get(door)?.catalog;
              const image = door.plate
                ? (memoryRoomPlateThumb(door.plate) ?? door.plate)
                : door.previewImageUrl;
              const cue = door.previewCue ?? catalog?.scene ?? formatSettingLabel(catalog?.setting);
              return (
                <li key={door.itemId}>
                  <button
                    tabIndex={0}
                    type="button"
                    className={cn(focusRing, 'mroom-foyer__room-card')}
                    onClick={() => onOpenDoor(door.itemId)}
                  >
                    <span className="mroom-foyer__room-card-media">
                      {image ? (
                        <img
                          src={image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          {...(door.plate
                            ? (memoryRoomPlateSrcAttrs(door.plate, '320px') ?? {})
                            : {})}
                        />
                      ) : (
                        <span className="mroom-foyer__room-card-placeholder" aria-hidden="true" />
                      )}
                      {door.state ? (
                        <span className="mroom-foyer__room-card-state" data-state={door.state}>
                          {STATE_LABEL[door.state]}
                        </span>
                      ) : null}
                    </span>
                    <span className="mroom-foyer__room-card-body">
                      <span className="mroom-foyer__room-card-eyebrow">
                        {door.courseTitle}
                        {catalog?.complexity ? ` · ${catalog.complexity}` : ''}
                      </span>
                      <strong>{door.title}</strong>
                      <span className="mroom-foyer__room-card-topic">
                        {catalog?.pattern || door.previewDomain || door.topicTitle}
                      </span>
                      {cue ? <span className="mroom-foyer__room-card-cue">{cue}</span> : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
