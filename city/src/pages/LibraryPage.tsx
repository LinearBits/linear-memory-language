import { useEffect, useMemo, useRef, useState } from 'react';
import { complexityRank, matchesRoom, type GalleryRoom } from '../gallery';
import type { RoomSpec } from '../data/types';
import { IconArrowLeft, IconArrowRight, IconSearch } from '../components/Icons';
import { Modal } from '../components/Modal';

const base = import.meta.env.BASE_URL;
const cdnOrigin = (import.meta.env.VITE_CATALOG_ORIGIN || 'https://linearbits.com').replace(
  /\/+$/,
  '',
);

function imageUrl(key: string): string {
  return `${cdnOrigin}/catalog/${key}`;
}

const TITLE_TOKENS: Record<string, string> = {
  ii: 'II',
  iii: 'III',
  iv: 'IV',
  v: 'V',
  url: 'URL',
  rle: 'RLE',
  bst: 'BST',
  bfs: 'BFS',
  dfs: 'DFS',
  dp: 'DP',
  lru: 'LRU',
  lfu: 'LFU',
  api: 'API',
  o1: 'O(1)',
  k: 'K',
  n: 'N',
};

function formatRoomTitle(raw: string): string {
  return raw
    .split(/\s+/)
    .map((word) => {
      const lower = word.toLowerCase();
      if (TITLE_TOKENS[lower]) return TITLE_TOKENS[lower];
      if (!word) return word;
      return word[0].toUpperCase() + word.slice(1);
    })
    .join(' ');
}

interface LibraryPageProps {
  rooms: GalleryRoom[];
  catalogStatus: 'loading' | 'ready' | 'error';
  search: string;
  course: string;
  problem: string | null;
  onUpdateFilters: (search: string, course: string) => void;
  onSelectProblem: (id: string | null) => void;
  onRetryCatalog: () => void;
}

function RoomThumb({ room }: { room: GalleryRoom }) {
  const [failed, setFailed] = useState(false);
  const key = room.imageKeys[0];

  if (!key || failed) {
    return (
      <div className="room-thumb">
        <div className="room-thumb-fallback">
          <span className="pill pill-brass mono">{room.complexity}</span>
          <span style={{ maxWidth: '24ch' }}>{room.setting}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="room-thumb">
      <img
        src={imageUrl(key)}
        alt={`${room.title} memory room illustration`}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export function LibraryPage({
  rooms,
  catalogStatus,
  search,
  course,
  problem,
  onUpdateFilters,
  onSelectProblem,
  onRetryCatalog,
}: LibraryPageProps) {
  const [sortBy, setSortBy] = useState<'default' | 'title' | 'complexity'>('default');
  const [record, setRecord] = useState<{ id: string; spec: RoomSpec | null } | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const searchRef = useRef<HTMLInputElement>(null);

  const courses = useMemo(
    () => [...new Set(rooms.map((entry) => entry.courseId))].sort(),
    [rooms],
  );
  const totalPaintings = useMemo(
    () => rooms.reduce((sum, entry) => sum + entry.imageKeys.length, 0),
    [rooms],
  );

  const filtered = useMemo(() => {
    const baseList = rooms.filter((entry) => matchesRoom(entry, search, course));
    if (sortBy === 'title') return [...baseList].sort((a, b) => a.title.localeCompare(b.title));
    if (sortBy === 'complexity')
      return [...baseList].sort(
        (a, b) =>
          complexityRank(a.complexity) - complexityRank(b.complexity) ||
          a.complexity.localeCompare(b.complexity),
      );
    return baseList;
  }, [rooms, search, course, sortBy]);

  const selectedIndex = filtered.findIndex((entry) => entry.id === problem);
  const selectedRoom = selectedIndex >= 0 ? filtered[selectedIndex] : null;
  const spec = record?.id === problem ? record.spec : undefined;

  useEffect(() => {
    // A picture that failed gets another chance when its room opens again.
    setImgErrors({});
    if (!problem) {
      setRecord(null);
      return;
    }
    let mounted = true;
    fetch(`${base}data/rooms/${encodeURIComponent(problem)}.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`Room spec ${response.status}`);
        return response.json() as Promise<RoomSpec>;
      })
      .then((data) => mounted && setRecord({ id: problem, spec: data }))
      .catch(() => mounted && setRecord({ id: problem, spec: null }));
    return () => {
      mounted = false;
    };
  }, [problem]);

  useEffect(() => {
    if (!problem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'ArrowRight' && selectedIndex >= 0 && selectedIndex < filtered.length - 1) {
        onSelectProblem(filtered[selectedIndex + 1].id);
      } else if (event.key === 'ArrowLeft' && selectedIndex > 0) {
        onSelectProblem(filtered[selectedIndex - 1].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [problem, selectedIndex, filtered, onSelectProblem]);

  return (
    <div className="container">
      <header className="page-intro">
        <p className="page-kicker">
          {rooms.length || 380} rooms · {totalPaintings || 476} approved paintings
        </p>
        <h1 className="page-title">Room Library</h1>
        <p className="page-lead">
          Browse every published Dialect 01 room by topic, pattern, physical setting, or
          complexity. Open any room to inspect its oddity, data staging, and recall question.
        </p>
      </header>

      <div className="filter-bar">
        <div className="search-wrap">
          <IconSearch className="search-icon" width={16} height={16} />
          <input
            ref={searchRef}
            type="search"
            className="search-input"
            placeholder="Try sliding window, graph, heap…"
            value={search}
            onChange={(e) => onUpdateFilters(e.target.value, course)}
            aria-label="Search memory rooms"
          />
        </div>

        <select
          className="select-input"
          value={course}
          onChange={(e) => onUpdateFilters(search, e.target.value)}
          aria-label="Filter by topic"
        >
          <option value="">All topics ({courses.length})</option>
          {courses.map((c) => (
            <option key={c} value={c}>
              {c.replace(/-/g, ' ')}
            </option>
          ))}
        </select>

        <select
          className="select-input"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'default' | 'title' | 'complexity')}
          aria-label="Sort rooms"
        >
          <option value="default">Curated order</option>
          <option value="title">Title (A–Z)</option>
          <option value="complexity">Complexity</option>
        </select>

        {(search || course) && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              onUpdateFilters('', '');
              searchRef.current?.focus();
            }}
          >
            Clear
          </button>
        )}
      </div>

      {catalogStatus === 'loading' && (
        <p className="results-meta" role="status">Loading room catalog…</p>
      )}
      {catalogStatus === 'error' && (
        <div className="empty-state" role="alert">
          <h3>Could not load the rooms</h3>
          <p>Check your connection and try again.</p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onRetryCatalog}>
            Retry
          </button>
        </div>
      )}

      {catalogStatus === 'ready' && (
        <>
          {problem && !selectedRoom && (
            <p className="results-meta" role="alert">
              {rooms.some((entry) => entry.id === problem)
                ? 'The room in this link is hidden by the filters above. '
                : 'The room in this link is not in the library. '}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() =>
                  rooms.some((entry) => entry.id === problem)
                    ? onUpdateFilters('', '')
                    : onSelectProblem(null)
                }
              >
                {rooms.some((entry) => entry.id === problem) ? 'Clear filters' : 'Dismiss'}
              </button>
            </p>
          )}
          <p className="results-meta" role="status">
            Showing {filtered.length} of {rooms.length} rooms
          </p>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>No rooms match these filters</h3>
              <p>Clear your search term or choose another topic to see more rooms.</p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onUpdateFilters('', '')}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="library-grid">
              {filtered.map((room) => (
                <button
                  key={room.id}
                  type="button"
                  className="room-card"
                  onClick={() => onSelectProblem(room.id)}
                >
                  <RoomThumb room={room} />
                  <div className="room-card-body">
                    <span className="room-meta">
                      {room.courseId.toUpperCase()} · {room.complexity}
                    </span>
                    <h2 className="room-title">{formatRoomTitle(room.title)}</h2>
                    <p className="room-pattern">{room.pattern}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {selectedRoom && (
        <Modal
          title={formatRoomTitle(selectedRoom.title)}
          subtitle={`${selectedRoom.courseId} · ${selectedRoom.complexity}`}
          wide
          onClose={() => onSelectProblem(null)}
          footer={
            <>
              <span style={{ fontSize: '12.5px', color: 'var(--ink-muted)' }}>
                Use ← / → keys to step through filtered rooms
              </span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={selectedIndex <= 0}
                  onClick={() => onSelectProblem(filtered[selectedIndex - 1].id)}
                >
                  <IconArrowLeft width={15} height={15} />
                  Prev
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={selectedIndex >= filtered.length - 1}
                  onClick={() => onSelectProblem(filtered[selectedIndex + 1].id)}
                >
                  Next
                  <IconArrowRight width={15} height={15} />
                </button>
              </div>
            </>
          }
        >
          <div className="room-detail-images">
            {selectedRoom.imageKeys.map((key) =>
              imgErrors[key] ? (
                <div
                  key={key}
                  className="room-thumb"
                  style={{ borderRadius: 'var(--radius-md)', border: '1px solid var(--rule-strong)' }}
                >
                  <div className="room-thumb-fallback">
                    <span className="pill pill-brass mono">{selectedRoom.complexity}</span>
                    <span>This picture could not be loaded</span>
                  </div>
                </div>
              ) : (
                <img
                  key={key}
                  src={imageUrl(key)}
                  alt={`${selectedRoom.title} room artwork`}
                  onError={() => setImgErrors((prev) => ({ ...prev, [key]: true }))}
                />
              ),
            )}
          </div>

          <dl style={{ margin: 0 }}>
            <div className="detail-kv">
              <dt>Pattern</dt>
              <dd>{selectedRoom.pattern}</dd>
            </div>
            <div className="detail-kv">
              <dt>Scene summary</dt>
              <dd>{selectedRoom.scene}</dd>
            </div>
            <div className="detail-kv">
              <dt>Setting</dt>
              <dd>{spec?.settingLine || selectedRoom.setting}</dd>
            </div>
            {record?.id === problem && record.spec === null && (
              <div className="detail-kv">
                <dt>Room spec</dt>
                <dd style={{ color: 'var(--crimson)' }}>
                  Could not load full room details. Try reopening this room or refreshing.
                </dd>
              </div>
            )}
            {spec?.data && (
              <div className="detail-kv">
                <dt>Data staging</dt>
                <dd>{spec.data}</dd>
              </div>
            )}
            {spec?.oddity && (
              <div className="detail-kv">
                <dt>The oddity</dt>
                <dd>{spec.oddity}</dd>
              </div>
            )}
            {spec?.probe?.means && (
              <div className="detail-kv">
                <dt>Recall meaning</dt>
                <dd>{spec.probe.means}</dd>
              </div>
            )}
          </dl>
        </Modal>
      )}
    </div>
  );
}
