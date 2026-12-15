import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { BIG_O_CITY as city } from '@linearbits/rooms-3d/big-o-city/world';
import { BIG_O_CITY_KIT_ROOMS } from '@linearbits/rooms-3d/kitRooms';
import { roomFor } from '@linearbits/rooms-3d/palace';
import {
  RoomScene,
  type RoomSceneClassNames,
  type RoomSceneRooms,
} from '@linearbits/rooms-3d/RoomScene';
import './style.css';

type GalleryRoom = {
  id: string;
  title: string;
  courseId: string;
  setting: string;
  pattern: string;
  complexity: string;
  scene: string;
  imageKeys: string[];
};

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
const repoUrl = 'https://github.com/LinearBits/linear-memory-language-oss';
const base = import.meta.env.BASE_URL;
const sourceUrl = `${repoUrl}/tree/main/city`;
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

function searchable(value: string): string {
  return value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <div className="scene-fallback" role="alert">
        This device could not draw the 3D room. {DISTRICT_FALLBACK}
      </div>
    ) : (
      this.props.children
    );
  }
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
  const [search, setSearch] = useState('');
  const [webgl] = useState(supportsWebGL);
  const room = roomFor(city, chamber);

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
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'nearest' });
    }
    if (!problem) returnTarget.current = null;
  }, [problem, view]);

  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      setChamber(params.get('chamber'));
      setProblem(params.get('problem'));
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

  function selectView(next: 'city' | 'gallery') {
    setView(next);
    const url = new URL(window.location.href);
    if (next === 'gallery') url.searchParams.set('view', 'gallery');
    else url.searchParams.delete('view');
    window.history.pushState(null, '', url);
  }

  function selectProblem(id: string | null) {
    setProblem(id);
    const url = new URL(window.location.href);
    if (id) url.searchParams.set('problem', id);
    else url.searchParams.delete('problem');
    window.history.pushState(null, '', url);
  }

  const matches = useMemo(() => {
    const needle = searchable(search);
    if (!needle) return rooms;
    return rooms.filter((entry) =>
      searchable([entry.id, entry.title, entry.courseId, entry.pattern, entry.setting, entry.scene]
        .join(' '))
        .includes(needle),
    );
  }, [rooms, search]);
  const totals = useMemo(() => ({
    paintings: rooms.reduce((sum, entry) => sum + entry.imageKeys.length, 0),
    courses: new Set(rooms.map((entry) => entry.courseId)).size,
  }), [rooms]);

  return (
    <main className={embedded ? 'app app--embedded' : 'app'}>
      {!embedded && (
        <header className="site-header">
          <div className="brand">
            <span className="brand-mark">O</span>
            <div>
              <strong>Big O City</strong>
              <span>an open Memory Language world</span>
            </div>
          </div>
          <nav aria-label="Main navigation">
            <button aria-current={view === 'city' ? 'page' : undefined} onClick={() => selectView('city')}>The city</button>
            <button aria-current={view === 'gallery' ? 'page' : undefined} onClick={() => selectView('gallery')}>Room library</button>
            <a href={`${base}content/memory-language/grammar.md`}>Grammar</a>
            <a href={sourceUrl}>Source</a>
          </nav>
        </header>
      )}

      {view === 'city' || embedded ? (
        <section className="city-layout" aria-label="Big O City districts">
          <div className="city-intro">
            {!embedded && <p className="eyebrow">16 districts · one route</p>}
            <h1>{embedded ? city.name : 'Learn the city. Remember the code.'}</h1>
            <p>{city.description}</p>
          </div>
          <div className="city-stage">
            {webgl ? (
              <SceneBoundary key={room.id}>
                <RoomScene
                  room={room}
                  palace={city}
                  rooms={CITY_ROOMS}
                  active
                  classNames={SCENE_CLASSES}
                  rendererFallback={DISTRICT_FALLBACK}
                />
              </SceneBoundary>
            ) : (
              <div className="scene-fallback" role="status">3D is unavailable on this device. The district guide is still available below.</div>
            )}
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
              <button key={entry.id} type="button" className={entry.id === room.id ? 'active' : ''} onClick={() => selectChamber(entry.id)}>
                <span>{String(entry.order).padStart(2, '0')}</span>{entry.title}
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section className="gallery-layout" aria-label="Memory room gallery">
          <div className="gallery-heading">
            <p className="eyebrow">Memory Language</p>
            <h1>Memory room library</h1>
            <p>Find a problem by name, technique, setting, or course. Each room follows the open Memory Language grammar.</p>
            {catalogStatus === 'ready' && (
              <dl className="room-metrics">
                <div><dt>Problems</dt><dd>{rooms.length.toLocaleString()}</dd></div>
                <div><dt>Courses</dt><dd>{totals.courses.toLocaleString()}</dd></div>
                <div><dt>Approved paintings</dt><dd>{totals.paintings.toLocaleString()}</dd></div>
              </dl>
            )}
            <label htmlFor="room-search">Search rooms</label>
            <input id="room-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Try sliding window, graph, heap…" />
            <span role="status" className="results-count">
              {catalogStatus === 'loading' ? 'Loading rooms…' : catalogStatus === 'error'
                ? 'The room catalog could not be loaded.'
                : matches.length === 1 ? '1 room' : matches.length.toLocaleString() + ' rooms'}
            </span>
          </div>
          {problem && (
            <article className="room-detail" ref={inspector} tabIndex={-1} aria-label="Room details">
              <button type="button" className="close-detail" onClick={() => selectProblem(null)}>Close ×</button>
              {spec === undefined ? <p role="status">Loading room…</p>
                : spec === null ? <p role="alert">Room details could not be loaded.</p>
                : <>
              <p className="eyebrow">{spec.id.replaceAll('-', ' ')}</p>
              <h2>{spec.settingLine}</h2>
              <p><b>The moment:</b> {spec.oddity}</p>
              <p><b>What it means:</b> {spec.probe.means}</p>
              <div className="detail-images">
                {spec.images.map((image) => <img key={image.assetKey} src={imageUrl(image.assetKey)} alt={`${spec.id} ${image.role} room`} loading="lazy" />)}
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
                onClick={(event) => {
                  returnTarget.current = event.currentTarget;
                  selectProblem(entry.id === problem ? null : entry.id);
                }}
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
                {search && <button type="button" onClick={() => setSearch('')}>Clear search</button>}
              </div>
            )}
          </div>
        </section>
      )}
      {embedded && <a className="embed-source" href={sourceUrl} target="_blank" rel="noreferrer">Source &amp; licenses</a>}
      {!embedded && <footer>Big O City and Memory Language · <a href={sourceUrl}>View source and licenses</a></footer>}
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
