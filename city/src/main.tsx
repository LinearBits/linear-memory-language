import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { BIG_O_CITY as city } from '@linearbits/rooms-3d/big-o-city/world';
import { BIG_O_CITY_KIT_ROOMS } from '@linearbits/rooms-3d/kitRooms';
import { roomFor } from '@linearbits/rooms-3d/palace';
import {
  RoomScene,
  type RoomSceneClassNames,
  type RoomSceneRooms,
} from '@linearbits/rooms-3d/RoomScene';
import { matchesRoom, updateGalleryUrl, type GalleryRoom } from './gallery';
import { RoomSceneHost } from './RoomSceneHost';
import './style.css';

type RoomSpec = {
  id: string;
  settingLine: string;
  data: string;
  oddity: string;
  probe: { means: string };
  images: { assetKey: string; roomId: string; role: string }[];
};

const CITY_ROOMS: RoomSceneRooms = { kits: BIG_O_CITY_KIT_ROOMS };
const SCENE_CLASSES: RoomSceneClassNames = {
  canvasRoot: 'scene-root',
  host: 'scene-host',
  focusButton: 'scene-focus',
  status: 'scene-status',
};
const DISTRICT_FALLBACK = 'Select a district below to read its story.';
const repoUrl = 'https://github.com/LinearBits/linear-memory-language';
const base = import.meta.env.BASE_URL;
const sourceUrl = import.meta.env.SITE_SOURCE || `${repoUrl}/tree/main/city`;
const cdnOrigin = (import.meta.env.VITE_CATALOG_ORIGIN || 'https://linearbits.com').replace(
  /\/+$/,
  '',
);
const learnOrigins = new Set([
  'https://linearbits.com',
  'https://www.linearbits.com',
  'https://learn-dev.linearbits.com',
]);
if (import.meta.env.DEV) {
  learnOrigins.add('http://localhost:5173');
  learnOrigins.add('http://localhost:3000');
}

function parentOrigin(): string | null {
  if (window.parent === window || !document.referrer) return null;
  try {
    const origin = new URL(document.referrer).origin;
    return learnOrigins.has(origin) ? origin : null;
  } catch {
    return null;
  }
}

function imageUrl(key: string): string {
  return `${cdnOrigin}/catalog/${key}`;
}

function App() {
  const query = new URLSearchParams(window.location.search);
  const embedded = query.get('embed') === '1';
  const [view, setView] = useState(query.get('view') === 'gallery' && !embedded ? 'gallery' : 'city');
  const [chamber, setChamber] = useState(query.get('chamber'));
  const [problem, setProblem] = useState(query.get('problem'));
  const [rooms, setRooms] = useState<GalleryRoom[]>([]);
  const [catalogStatus, setCatalogStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [record, setRecord] = useState<{ id: string; spec: RoomSpec | null } | null>(null);
  const spec = record?.id === problem ? record?.spec : undefined;
  const inspector = useRef<HTMLElement>(null);
  const returnTarget = useRef<HTMLButtonElement | null>(null);
  const searchField = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState(query.get('q') ?? '');
  const [course, setCourse] = useState(query.get('course') ?? '');
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden,
  );
  const [stageEl, setStageEl] = useState<HTMLDivElement | null>(null);
  const [stageInView, setStageInView] = useState(true);
  const room = roomFor(city, chamber);

  useEffect(() => {
    if (!embedded) return;
    const meta = document.querySelector('meta[name="robots"]');
    if (meta) meta.setAttribute('content', 'noindex,nofollow');
  }, [embedded]);

  useEffect(() => {
    const onVisibilityChange = () => {
      setPageVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  useEffect(() => {
    if (!stageEl || typeof IntersectionObserver === 'undefined') {
      setStageInView(true);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (entry) setStageInView(entry.isIntersecting);
    });
    observer.observe(stageEl);
    return () => observer.disconnect();
  }, [stageEl]);

  useEffect(() => {
    if (embedded) return;
    let mounted = true;
    fetch(`${base}data/rooms.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`Room catalog ${response.status}`);
        return response.json() as Promise<GalleryRoom[]>;
      })
      .then((data) => {
        if (!mounted) return;
        setRooms(data);
        setCatalogStatus('ready');
      })
      .catch(() => {
        if (mounted) setCatalogStatus('error');
      });
    return () => {
      mounted = false;
    };
  }, [embedded]);

  useEffect(() => {
    if (!problem || embedded) {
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
  }, [problem, embedded]);

  useEffect(() => {
    if (view !== 'gallery') return;
    const target = problem ? inspector.current : returnTarget.current;
    if (target?.isConnected) {
      if (problem) target.scrollTop = 0;
      if (!target.contains(document.activeElement)) target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'nearest' });
    }
    if (!problem) returnTarget.current = null;
  }, [problem, view]);

  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      setChamber(params.get('chamber'));
      setProblem(params.get('problem'));
      setSearch(params.get('q') ?? '');
      setCourse(params.get('course') ?? '');
      setView(params.get('view') === 'gallery' && !embedded ? 'gallery' : 'city');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [embedded]);

  useEffect(() => {
    if (!embedded) return;
    const origin = parentOrigin();
    if (!origin) return;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== origin || event.source !== window.parent) return;
      const data = event.data;
      if (data?.type !== 'linearbits:city:select-room' || typeof data.chamber !== 'string') return;
      if (!city.rooms.some((candidate) => candidate.id === data.chamber)) return;
      setChamber(data.chamber);
      const url = new URL(window.location.href);
      url.searchParams.set('chamber', data.chamber);
      window.history.replaceState(null, '', url);
    };
    window.addEventListener('message', onMessage);
    window.parent.postMessage({ type: 'linearbits:city:ready', chamber: room.id }, origin);
    return () => window.removeEventListener('message', onMessage);
  }, [embedded, room.id]);

  function selectChamber(id: string) {
    setChamber(id);
    const url = new URL(window.location.href);
    url.searchParams.set('chamber', id);
    const origin = embedded ? parentOrigin() : null;
    if (origin) window.history.replaceState(null, '', url);
    else window.history.pushState(null, '', url);
    if (origin) window.parent.postMessage({ type: 'linearbits:city:chamber', chamber: id }, origin);
  }

  function viewUrl(next: 'city' | 'gallery') {
    const url = new URL(window.location.href);
    if (next === 'gallery') url.searchParams.set('view', 'gallery');
    else url.searchParams.delete('view');
    return url;
  }

  function selectView(event: MouseEvent<HTMLAnchorElement>, next: 'city' | 'gallery') {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (next === view) return;
    setView(next);
    window.history.pushState(null, '', viewUrl(next));
  }

  function selectProblem(id: string | null) {
    if (!id && !returnTarget.current?.isConnected) searchField.current?.focus();
    setProblem(id);
    const url = updateGalleryUrl(new URL(window.location.href), search, course, id);
    window.history.pushState(null, '', url);
  }

  function updateFilters(text: string, courseId: string) {
    setSearch(text);
    setCourse(courseId);
    const selected = rooms.find((entry) => entry.id === problem);
    const id = selected && matchesRoom(selected, text, courseId) ? selected.id : null;
    if (!id) returnTarget.current = null;
    setProblem(id);
    const url = updateGalleryUrl(new URL(window.location.href), text, courseId, id);
    window.history.replaceState(null, '', url);
  }

  function clearFilters() {
    updateFilters('', '');
    searchField.current?.focus();
  }

  const matches = useMemo(
    () => rooms.filter((entry) => matchesRoom(entry, search, course)),
    [rooms, search, course],
  );
  const selectedIndex = matches.findIndex((entry) => entry.id === problem);
  const totals = useMemo(() => ({
    paintings: rooms.reduce((sum, entry) => sum + entry.imageKeys.length, 0),
    courses: [...new Set(rooms.map((entry) => entry.courseId))].sort(),
  }), [rooms]);

  return (
    <div className={embedded ? 'app app--embedded' : 'app'}>
      {!embedded && (
        <header className="site-header">
          <a className="skip-link" href="#city-main">Skip to content</a>
          <div className="brand">
            <span className="brand-mark">O</span>
            <div>
              <strong>Big O City</strong>
              <span>an open Memory Language world</span>
            </div>
          </div>
          <nav aria-label="Main navigation">
            <a href={viewUrl('city').href} aria-current={view === 'city' ? 'page' : undefined} onClick={(event) => selectView(event, 'city')}>
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21V10h6V3h10v18M2 21h20M9 10v11M13 7h2m-2 4h2m-2 4h2" /></svg>
              The city
            </a>
            <a href={viewUrl('gallery').href} aria-current={view === 'gallery' ? 'page' : undefined} onClick={(event) => selectView(event, 'gallery')}>
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3h5v18H3zM8 6h5v15H8zM14 5l4-1 4 16-4 1zM3 8h5m0 9h5" /></svg>
              Room library
            </a>
            <a href={`${base}content/memory-language/grammar.md`}>
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 4q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zM12 5v15M6 8h2m-2 4h2m8-4h2m-2 4h2" /></svg>
              Grammar
            </a>
            <a href={sourceUrl}>
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18" /></svg>
              Source
            </a>
          </nav>
        </header>
      )}

      {view === 'city' || embedded ? (
        <main id="city-main" className="city-layout" tabIndex={-1} aria-label="Big O City districts">
          <div className="city-intro">
            {!embedded && <p className="eyebrow">16 districts · one route</p>}
            <h1>{embedded ? city.name : 'Learn the city. Remember the code.'}</h1>
            <p>{city.description}</p>
          </div>
          <div className="city-stage" ref={setStageEl}>
            <RoomSceneHost
              roomId={room.id}
              failure={
                <div className="scene-fallback" role="alert">
                  This device could not draw the 3D room. {!embedded && DISTRICT_FALLBACK}
                </div>
              }
              unavailable={
                <div className="scene-fallback" role="status">
                  {embedded ? '3D is unavailable on this device.' : '3D is unavailable on this device. The district guide is still available below.'}
                </div>
              }
            >
              <RoomScene
                room={room}
                palace={city}
                rooms={CITY_ROOMS}
                active={pageVisible && stageInView}
                classNames={SCENE_CLASSES}
                rendererFallback={embedded ? 'The 3D view is unavailable.' : DISTRICT_FALLBACK}
              />
            </RoomSceneHost>
          </div>
          <div className="district-detail">
            <p className="eyebrow">District {room.order} of {city.rooms.length}</p>
            <h2>{room.title}</h2>
            <p>{room.metaphor}</p>
            <div className="district-facts">
              <span><b>Recall</b> {room.recallCue}</span>
              <span><b>Use when</b> {room.useWhen}</span>
              <span><b>Complexity</b> {room.complexity}</span>
            </div>
            <div className="district-navigation">
              <button type="button" onClick={() => selectChamber(city.rooms[(room.order + city.rooms.length - 2) % city.rooms.length]!.id)}>← Previous</button>
              <button type="button" onClick={() => selectChamber(city.rooms[room.order % city.rooms.length]!.id)}>Next →</button>
            </div>
          </div>
          <div className="district-list" aria-label="Choose a district">
            {city.rooms.map((entry) => (
              <button key={entry.id} type="button" aria-pressed={entry.id === room.id} onClick={() => selectChamber(entry.id)}>
                <span>{String(entry.order).padStart(2, '0')}</span>{entry.title}
              </button>
            ))}
          </div>
        </main>
      ) : (
        <main id="city-main" className="gallery-layout" tabIndex={-1} aria-label="Memory room gallery">
          <div className="gallery-heading">
            <p className="eyebrow">Memory Language</p>
            <h1>Memory room library</h1>
            <p>Find a problem by name, technique, setting, or course. Each room follows the open Memory Language grammar.</p>
            {catalogStatus === 'ready' && (
              <dl className="room-metrics">
                <div><dt>Problems</dt><dd>{rooms.length.toLocaleString()}</dd></div>
                <div><dt>Courses</dt><dd>{totals.courses.length.toLocaleString()}</dd></div>
                <div><dt>Approved paintings</dt><dd>{totals.paintings.toLocaleString()}</dd></div>
              </dl>
            )}
            <div className="gallery-filters">
              <label>
                Search rooms
                <input
                  ref={searchField}
                  id="room-search"
                  type="search"
                  value={search}
                  onChange={(event) => updateFilters(event.target.value, course)}
                  placeholder="Try sliding window, graph, heap…"
                />
              </label>
              <label>
                Course
                <select
                  id="room-course"
                  value={course}
                  onChange={(event) => updateFilters(search, event.target.value)}
                  disabled={catalogStatus !== 'ready'}
                >
                  <option value="">All courses</option>
                  {course && !totals.courses.includes(course) && <option value={course}>{course}</option>}
                  {totals.courses.map((id) => (
                    <option key={id} value={id}>{id.replaceAll('-', ' ')}</option>
                  ))}
                </select>
              </label>
              {(course || search) && matches.length > 0 && (
                <button type="button" onClick={clearFilters}>Clear filters</button>
              )}
            </div>
            <span role="status" className="results-count">
              {catalogStatus === 'loading' ? 'Loading rooms…' : catalogStatus === 'error'
                ? 'The room catalog could not be loaded.'
                : matches.length === 1 ? '1 room' : matches.length.toLocaleString() + ' rooms'}
            </span>
          </div>
          {problem && (
            <article
              className="room-detail"
              ref={inspector}
              tabIndex={-1}
              aria-label="Room details"
              onKeyDown={(event) => {
                if (event.key === 'Escape') selectProblem(null);
              }}
            >
              <div className="room-tools">
                {selectedIndex >= 0 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous room"
                      disabled={selectedIndex === 0}
                      onClick={() => selectProblem(matches[selectedIndex - 1]!.id)}
                    >←</button>
                    <span role="status">{selectedIndex + 1} of {matches.length}</span>
                    <button
                      type="button"
                      aria-label="Next room"
                      disabled={selectedIndex === matches.length - 1}
                      onClick={() => selectProblem(matches[selectedIndex + 1]!.id)}
                    >→</button>
                  </>
                )}
                <button type="button" className="close-detail" onClick={() => selectProblem(null)}>Close ×</button>
              </div>
              {spec === undefined ? <p role="status">Loading room…</p>
                : spec === null ? <p role="alert">Room details could not be loaded.</p>
                : <>
                  <p className="eyebrow">{spec.id.replaceAll('-', ' ')}</p>
                  <h2>{spec.settingLine}</h2>
                  <p><b>The moment:</b> {spec.oddity}</p>
                  <p><b>What it means:</b> {spec.probe.means}</p>
                  <div className="detail-images">
                    {spec.images.map((image) => <img key={image.assetKey} src={imageUrl(image.assetKey)} alt={`${spec.settingLine} (${image.role} view)`} loading="lazy" />)}
                  </div>
                  <a href={`${base}data/rooms/${encodeURIComponent(spec.id)}.json`}>Read the room spec</a>
                  <a href={`${repoUrl}/blob/main/city/content/rooms/${encodeURIComponent(spec.id)}.md`}>Read the render prompt</a>
                </>}
            </article>
          )}
          <div className="gallery-grid">
            {matches.map((entry) => (
              <button
                className="room-card"
                type="button"
                key={entry.id}
                aria-pressed={problem === entry.id}
                ref={(node) => {
                  if (node && entry.id === problem) returnTarget.current = node;
                }}
                onClick={() => selectProblem(entry.id === problem ? null : entry.id)}
              >
                <img src={imageUrl(entry.imageKeys[0]!)} alt="" loading="lazy" />
                <div>
                  <span>{entry.courseId} · {entry.complexity}</span>
                  <h2>{entry.title}</h2>
                  <p>{entry.pattern}</p>
                </div>
              </button>
            ))}
            {catalogStatus === 'ready' && matches.length === 0 && (
              <div className="empty-results">
                <p>No rooms match this search.</p>
                {(search || course) && <button type="button" onClick={clearFilters}>Clear filters</button>}
              </div>
            )}
          </div>
        </main>
      )}
      {embedded && <a className="embed-source" href={sourceUrl} target="_blank" rel="noreferrer">Source &amp; licenses</a>}
      {!embedded && <footer>Big O City and Memory Language · <a href={sourceUrl}>View source</a> · <a href={`${base}LICENSE-MAP.md`}>Licenses</a></footer>}
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
