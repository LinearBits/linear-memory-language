import { useEffect, useState } from 'react';
import { BIG_O_CITY as city } from '@linearbits/rooms-3d/big-o-city/world';
import { BIG_O_CITY_KIT_ROOMS } from '@linearbits/rooms-3d/kitRooms';
import { roomFor } from '@linearbits/rooms-3d/palace';
import {
  RoomScene,
  type RoomSceneClassNames,
  type RoomSceneRooms,
} from '@linearbits/rooms-3d/RoomScene';
import { RoomSceneHost } from '../RoomSceneHost';
import { IconArrowLeft, IconArrowRight } from '../components/Icons';

const CITY_ROOMS: RoomSceneRooms = { kits: BIG_O_CITY_KIT_ROOMS };
const SCENE_CLASSES: RoomSceneClassNames = {
  canvasRoot: 'scene-root',
  host: 'scene-host',
  focusButton: 'scene-focus',
  status: 'scene-status',
};
const DISTRICT_FALLBACK = 'Select a district below to read its story.';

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

interface CityPageProps {
  embedded: boolean;
  chamber: string | null;
  onSelectChamber: (id: string) => void;
}

export function CityPage({ embedded, chamber, onSelectChamber }: CityPageProps) {
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden,
  );
  const [stageEl, setStageEl] = useState<HTMLDivElement | null>(null);
  const [stageInView, setStageInView] = useState(true);

  const room = roomFor(city, chamber);
  const roomIndex = Math.max(
    0,
    city.rooms.findIndex((candidate) => candidate.id === room.id),
  );

  useEffect(() => {
    if (!embedded) return;
    const meta = document.querySelector('meta[name="robots"]');
    if (meta) meta.setAttribute('content', 'noindex,nofollow');
  }, [embedded]);

  useEffect(() => {
    const onVisibilityChange = () => setPageVisible(!document.hidden);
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
    if (!embedded) return;
    const origin = parentOrigin();
    if (!origin) return;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== origin || event.source !== window.parent) return;
      const data = event.data;
      if (data?.type !== 'linearbits:city:select-room' || typeof data.chamber !== 'string') return;
      if (!city.rooms.some((candidate) => candidate.id === data.chamber)) return;
      onSelectChamber(data.chamber);
    };
    window.addEventListener('message', onMessage);
    window.parent.postMessage({ type: 'linearbits:city:ready', chamber: room.id }, origin);
    return () => window.removeEventListener('message', onMessage);
  }, [embedded, room.id, onSelectChamber]);

  function handleSelect(id: string) {
    onSelectChamber(id);
    const origin = embedded ? parentOrigin() : null;
    if (origin) window.parent.postMessage({ type: 'linearbits:city:chamber', chamber: id }, origin);
  }

  const stage = (
    <div ref={setStageEl} className="city-stage">
      <RoomSceneHost
        roomId={room.id}
        unavailable={
          <div className="empty-state" style={{ height: '100%', display: 'grid', placeContent: 'center', border: 0 }}>
            <h3>3D view unavailable</h3>
            <p>WebGL is required to render the interactive district cutaway.</p>
          </div>
        }
        failure={
          <div className="empty-state" style={{ height: '100%', display: 'grid', placeContent: 'center', border: 0 }}>
            <h3>Could not load district</h3>
            <p>Try refreshing the page or choosing another district below.</p>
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
  );

  if (embedded) {
    return <main className="embed-shell">{stage}</main>;
  }

  return (
    <div className="container">
      <header className="page-intro">
        <p className="page-kicker">Dialect 01 · {city.rooms.length} interactive 3D districts</p>
        <h1 className="page-title">Big O City 3D</h1>
        <p className="page-lead">
          The flagship algorithmic dialect of the Memory Language. Walk every district to see how
          the recurring cast performs each pattern in shared architectural space.
        </p>
      </header>

      <div className="city-layout">
        {stage}

        <aside className="city-plaque" aria-live="polite">
          <div>
            <span className="pill pill-brass mono">
              District {room.order} of {city.rooms.length}
            </span>
            <h2>{room.title}</h2>
          </div>

          <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.62, color: 'var(--ink-secondary)' }}>
            {room.metaphor || DISTRICT_FALLBACK}
          </p>

          {room.recallCue && (
            <div className="city-plaque-block">
              <h3>Recall hook</h3>
              <p>{room.recallCue}</p>
            </div>
          )}

          {room.useWhen && (
            <div className="city-plaque-block">
              <h3>Use when</h3>
              <p>{room.useWhen}</p>
            </div>
          )}

          {room.complexity && (
            <div className="city-plaque-block">
              <h3>Complexity</h3>
              <p className="mono" style={{ color: 'var(--accent)', fontSize: '13.5px' }}>
                {room.complexity}
              </p>
            </div>
          )}

          <div style={{ display: 'flex', gap: '8px', paddingTop: '6px' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ flex: 1 }}
              onClick={() =>
                handleSelect(city.rooms[(roomIndex + city.rooms.length - 1) % city.rooms.length]!.id)
              }
            >
              <IconArrowLeft width={15} height={15} />
              Previous
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ flex: 1 }}
              onClick={() => handleSelect(city.rooms[(roomIndex + 1) % city.rooms.length]!.id)}
            >
              Next
              <IconArrowRight width={15} height={15} />
            </button>
          </div>
        </aside>
      </div>

      <section aria-label="District selector" style={{ marginTop: '28px' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '22px',
            fontWeight: 500,
            margin: '0 0 14px',
          }}
        >
          All {city.rooms.length} districts
        </h2>
        <div className="district-grid">
          {city.rooms.map((candidate) => (
            <button
              key={candidate.id}
              type="button"
              className="district-btn"
              aria-pressed={candidate.id === room.id}
              onClick={() => handleSelect(candidate.id)}
            >
              <strong>
                {String(candidate.order).padStart(2, '0')}. {candidate.title}
              </strong>
              <span>{candidate.complexity || candidate.id}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
