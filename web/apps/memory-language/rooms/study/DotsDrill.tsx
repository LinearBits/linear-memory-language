import type { JSX } from 'react';
import {
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import { CrosshairIcon, MapPinIcon } from 'lucide-react';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import type { MemoryRoomHotspot, MemoryRoomSceneSpec } from '@/shell/memoryLanguageRoomSeam';
import { recordDrillScore } from '@/shell/memoryLanguageStudySeam';
import { usePersonalizationAccess } from '@/shell/memoryLanguageHostSeam';
import { SaveToAccountHint } from '@/shell/SaveToAccountHint';
import {
  meanPlacementScore,
  scorePlacement,
  type MemoryRoomDotsBand,
  type MemoryRoomDotsVerdict,
} from './dotsDrillScoring';
import { useMemoryRoomStudy } from './MemoryRoomStudyContext';

/**
 * Place the dots: the drill the plate has never actually asked for.
 *
 * Every other view of a memory room SHOWS the learner where each cue sits,
 * which trains recognition. The spatial half of a memory palace — "the shears
 * are on the left-hand workbench, the rug is under the table" — is only ever
 * exercised by being asked to point. This hides the dots, names one cue at a
 * time in its own words, and scores where the learner puts it.
 *
 * The drill renders in the stage's `overlay` slot, a box pinned over the plate
 * with the image's own aspect ratio already applied. That matters: the plate is
 * `contain`-fitted, so the IMAGE's rect and the STAGE's rect are the same box
 * only because the stage carries `--mroom-plate-ar`. Every coordinate here is
 * read off the overlay's own rect for that reason.
 */

/** Rounds below this are not a drill, they are a coin toss. */
const MIN_ROUNDS = 3;

/** Arrow-key nudge, in percent — the same grammar the plate's dot placer uses. */
const STEP = 1;
const FINE_STEP = 0.1;

const BAND_COPY: Readonly<Record<MemoryRoomDotsBand, string>> = {
  exact: 'Exact',
  close: 'Close',
  region: 'Right region',
  miss: 'Missed',
};

type Placement = Readonly<{
  hotspotId: string;
  guess: Readonly<{ x: number; y: number }>;
  truth: Readonly<{ x: number; y: number }>;
  verdict: MemoryRoomDotsVerdict;
}>;

type DrillSession = Readonly<{
  /** The plate the order was drawn for; a room swap starts a new session. */
  sceneKey: string;
  /** Hotspot ids in the order they will be asked. */
  order: readonly string[];
  index: number;
  /** This round's result, held so the truth can be shown before advancing. */
  placed: Placement | null;
  results: readonly Placement[];
  startedAt: number;
}>;

/**
 * The cues worth scoring against.
 *
 * `placement` is tested EXPLICITLY rather than by excluding `'derived'`,
 * because the two are not the same test. A derived dot is the grammar's guess
 * at where a cue belongs on a plate nobody measured — scoring a learner's
 * pointing against a guess marks correct answers wrong, which is the one
 * failure that would make this drill worse than not shipping it. An absent
 * `placement` is a hand-written decode with the same problem, so it is out too.
 *
 * Stand-ins are excluded for the same reason from the other direction: the
 * coordinate is real, but it points at the nearest visible object rather than
 * the cue's own, so "where is the rug" has no honest answer on that plate.
 */
function placeableHotspots(spec: MemoryRoomSceneSpec): readonly MemoryRoomHotspot[] {
  return spec.hotspots.filter(
    (hotspot) =>
      (hotspot.placement === 'measured' || hotspot.placement === 'authored') && !hotspot.standIn,
  );
}

/** True when this scene has coordinates trustworthy enough to score against. */
export function memoryRoomDotsDrillReady(spec: MemoryRoomSceneSpec): boolean {
  return placeableHotspots(spec).length >= MIN_ROUNDS;
}

function shuffled(hotspots: readonly MemoryRoomHotspot[]): readonly string[] {
  const ids = hotspots.map((hotspot) => hotspot.id);
  for (let index = ids.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [ids[index], ids[swap]] = [ids[swap]!, ids[index]!];
  }
  return ids;
}

function newSession(spec: MemoryRoomSceneSpec): DrillSession {
  return {
    sceneKey: spec.key,
    order: shuffled(placeableHotspots(spec)),
    index: 0,
    placed: null,
    results: [],
    startedAt: Date.now(),
  };
}

function clampPercent(value: number): number {
  return value < 0 ? 0 : value > 100 ? 100 : value;
}

/**
 * The plate's aspect ratio, for the anisotropic distance.
 *
 * The spec's own dimensions come first because they define the percent space
 * the hotspots were authored in; the rendered box is a fallback for a spec that
 * shipped without them, and a square is the last resort. Reading the rect
 * instead would be wrong the moment a browser rounds the contain-fitted box.
 */
function plateAspectRatio(spec: MemoryRoomSceneSpec, rect: DOMRect | null): number {
  if (spec.imageWidth && spec.imageHeight) return spec.imageWidth / spec.imageHeight;
  if (rect && rect.width > 0 && rect.height > 0) return rect.width / rect.height;
  return 1;
}

function pointStyle(point: Readonly<{ x: number; y: number }>): CSSProperties {
  return { '--mroom-dots-x': `${point.x}%`, '--mroom-dots-y': `${point.y}%` } as CSSProperties;
}

export function MemoryRoomDotsDrill({
  onExit,
}: Readonly<{ onExit: () => void }>): JSX.Element | null {
  const { spec } = useMemoryRoomScene();
  const { subject } = useMemoryRoomStudy();
  const { canSave: savePersonalization } = usePersonalizationAccess();
  const fieldRef = useRef<HTMLDivElement>(null);
  const [crosshair, setCrosshair] = useState({ x: 50, y: 50 });
  const [session, setSession] = useState<DrillSession | null>(() =>
    spec && memoryRoomDotsDrillReady(spec) ? newSession(spec) : null,
  );

  // The drill takes the plate over, so it takes the keyboard with it: without
  // this the learner would have to Tab into a picture to start pointing.
  useEffect(() => {
    fieldRef.current?.focus();
  }, []);

  if (!spec || !memoryRoomDotsDrillReady(spec)) return null;

  // Reset during render rather than in an effect: an effect would paint one
  // frame of the old room's cue over the new plate.
  let live = session;
  if (!live || live.sceneKey !== spec.key) {
    live = newSession(spec);
    setSession(live);
    setCrosshair({ x: 50, y: 50 });
  }

  const hotspots = placeableHotspots(spec);
  const hotspotById = (id: string) => hotspots.find((hotspot) => hotspot.id === id) ?? null;
  const done = live.index >= live.order.length;
  const current = done ? null : hotspotById(live.order[live.index]!);
  const fact = current?.factId
    ? (spec.facts.find((candidate) => candidate.id === current.factId) ?? null)
    : null;
  // The cue's own words, never a paraphrase — the learner is being asked to
  // find the thing the room sentence names, in the sentence's language.
  const promptLabel = fact?.label ?? current?.label ?? '';
  const promptValue = fact?.value ?? current?.detail ?? '';

  const place = (x: number, y: number, rect: DOMRect | null) => {
    if (!current || live.placed) return;
    setSession({
      ...live,
      placed: {
        hotspotId: current.id,
        guess: { x, y },
        truth: { x: current.x, y: current.y },
        verdict: scorePlacement(
          { x, y },
          { x: current.x, y: current.y },
          plateAspectRatio(spec, rect),
        ),
      },
    });
  };

  const advance = () => {
    const placed = live.placed;
    if (!placed) return;
    const results = [...live.results, placed];
    const next = live.index + 1;
    // Recorded here, in the handler that ends the round, and not in an effect:
    // an effect keyed on `done` re-fires under StrictMode's double mount and
    // would file the same attempt twice.
    if (next >= live.order.length) {
      recordDrillScore(
        subject.itemId,
        {
          at: Date.now(),
          kind: 'dots',
          score: meanPlacementScore(results.map((result) => result.verdict)),
          rounds: results.length,
          ms: Date.now() - live.startedAt,
        },
        savePersonalization,
      );
    }
    setSession({ ...live, index: next, placed: null, results });
    setCrosshair({ x: 50, y: 50 });
  };

  const onFieldClick = (event: MouseEvent<HTMLDivElement>) => {
    if (done || live.placed) return;
    // Read inside the handler, every time. The plate resizes with the viewport
    // and the rail, and a rect captured on mount silently offsets every
    // coordinate the moment it does.
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = clampPercent(((event.clientX - rect.left) / rect.width) * 100);
    const y = clampPercent(((event.clientY - rect.top) / rect.height) * 100);
    setCrosshair({ x, y });
    place(x, y, rect);
  };

  const nudge = (dx: number, dy: number, fine: boolean) => {
    const step = fine ? FINE_STEP : STEP;
    setCrosshair((point) => ({
      x: clampPercent(point.x + dx * step),
      y: clampPercent(point.y + dy * step),
    }));
  };

  const onFieldKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      // Consumed so the host dialog's own Escape does not close underneath the
      // drill: one keystroke, one layer.
      event.preventDefault();
      event.stopPropagation();
      onExit();
      return;
    }
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      // A held key would place and grade every remaining cue unseen.
      if (event.repeat) return;
      if (done) {
        onExit();
        return;
      }
      if (live.placed) advance();
      else place(crosshair.x, crosshair.y, fieldRef.current?.getBoundingClientRect() ?? null);
      return;
    }
    const delta =
      event.key === 'ArrowLeft'
        ? [-1, 0]
        : event.key === 'ArrowRight'
          ? [1, 0]
          : event.key === 'ArrowUp'
            ? [0, -1]
            : event.key === 'ArrowDown'
              ? [0, 1]
              : null;
    if (!delta) return;
    // preventDefault is load-bearing beyond stopping the page scroll: the
    // house's document-level pager explicitly stands down on a defaultPrevented
    // arrow, which is what keeps a nudge from walking to the next room.
    event.preventDefault();
    if (done || live.placed) return;
    nudge(delta[0]!, delta[1]!, event.shiftKey);
  };

  const verdict = live.placed?.verdict ?? null;
  const verdictText = verdict
    ? verdict.distance < 0.5
      ? `${BAND_COPY[verdict.band]} — on the mark`
      : `${BAND_COPY[verdict.band]} — ${Math.round(verdict.distance)}% off`
    : '';
  const mean = done ? meanPlacementScore(live.results.map((result) => result.verdict)) : 0;
  const hits = live.results.filter((result) => result.verdict.band !== 'miss').length;

  return (
    <div className="mroom-dots" data-phase={done ? 'done' : live.placed ? 'verdict' : 'aim'}>
      {/*
        role="application" over a slider pair. A slider pair is the textbook
        two-axis control, but pointing at a painting is ONE act, and splitting
        it across two focus stops makes the learner Tab between axes in the
        middle of remembering where a thing is. `application` hands every key
        to this handler for one focus stop, and the accessible name carries the
        cue, the live crosshair position and the key grammar — the three things
        a slider pair would have announced separately.

        It also keeps the arrows: the page pager yields to defaultPrevented, and
        every key consumed below is prevented.
      */}
      <div
        ref={fieldRef}
        className="mroom-dots__field"
        role="application"
        tabIndex={0}
        aria-label={
          done
            ? `Drill finished. ${hits} of ${live.results.length} cues placed on target. Press Enter to close.`
            : live.placed
              ? `${verdictText}. Press Enter for the next cue.`
              : `Place ${promptLabel}: ${promptValue}. Crosshair at ${Math.round(crosshair.x)} percent across, ${Math.round(crosshair.y)} percent down. Arrow keys move it, hold Shift for fine steps, Enter places it.`
        }
        data-band={verdict?.band ?? ''}
        onClick={onFieldClick}
        onKeyDown={onFieldKeyDown}
      >
        {!done && !live.placed ? (
          <span className="mroom-dots__crosshair" style={pointStyle(crosshair)}>
            <CrosshairIcon aria-hidden="true" />
            <small aria-hidden="true">
              {Math.round(crosshair.x)}% · {Math.round(crosshair.y)}%
            </small>
          </span>
        ) : null}

        {live.placed ? (
          <>
            <span
              className="mroom-dots__guess"
              style={pointStyle(live.placed.guess)}
              data-band={live.placed.verdict.band}
              aria-hidden="true"
            >
              <CrosshairIcon />
            </span>
            <span
              className="mroom-dots__truth"
              style={pointStyle(live.placed.truth)}
              aria-hidden="true"
            >
              <MapPinIcon />
            </span>
          </>
        ) : null}
      </div>

      {!done && current ? (
        <p className="mroom-dots__prompt">
          <small>
            Cue {live.index + 1} of {live.order.length}
          </small>
          <strong>{promptLabel}</strong>
          <span>{promptValue}</span>
        </p>
      ) : null}

      {/*
        One status region for the whole drill. It is deliberately empty while
        the learner is still aiming — a verdict is the only thing here worth
        interrupting for, and the crosshair's position rides the field's own
        accessible name instead of competing for this one.
      */}
      <p className="mroom-dots__verdict" role="status">
        {verdictText}
      </p>

      {/* Enter on the field is the keyboard's way on; a pointer or touch
          learner needs a control, or the first placed cue is the last. */}
      {!done && live.placed ? (
        <button
          tabIndex={0}
          type="button"
          className="mroom-dots__next"
          onClick={() => {
            advance();
            fieldRef.current?.focus();
          }}
        >
          {live.index + 1 >= live.order.length ? 'See score' : 'Next cue'}
        </button>
      ) : null}

      {done ? (
        <div className="mroom-dots__done">
          <strong>{Math.round(mean * 100)}%</strong>
          <span>
            {hits} of {live.results.length} {live.results.length === 1 ? 'cue' : 'cues'} landed in
            the right region or better.
          </span>
          <SaveToAccountHint
            source="memory-room-dots"
            what="drill scores"
            className="mroom-dots__save"
          />
        </div>
      ) : null}

      <button tabIndex={0} type="button" className="mroom-dots__exit" onClick={onExit}>
        {done ? 'Done' : 'Leave drill'}
      </button>
    </div>
  );
}
