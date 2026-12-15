import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { Check, Eye, ImageOff, Pause, Play, Square, Timer, X } from 'lucide-react';
// Live, not sampled: the countdown must stop the moment the OS setting flips.
import { useReducedMotion } from '@/lib/utils/useReducedMotion';
import { useFocusTrap } from '@/lib/utils/useFocusTrap';
import { writeMemoryRoomsHash } from '@/lib/navigation/memoryRoomsRoute';
import { ContentMark } from '@/components/shared/ContentMark';
import { memoryRoomPlateSrcAttrs } from '@/lib/memory/memoryRoomPlate';
import { MEMORY_ROOM_HOUSE_SCORE_ID, recordDrillScore } from '../rooms/house';
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';
import { SaveToAccountHint } from '@/shell/SaveToAccountHint';
import {
  buildSweep,
  formatSweepDuration,
  startSweep,
  sweepReducer,
  sweepScore,
  type SweepState,
} from './blitzSweepEngine';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';
import { useMemoryRoomView } from './useMemoryRoomView';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

/**
 * Blitz sweep — name the turn, against the clock, across many rooms.
 *
 * Per-room recall is deep and slow, and a house of 381 doors cannot be audited
 * that way. The sweep is the shallow pass: plate up, turn hidden, eight seconds,
 * self-grade, next. It does not try to measure any one room well. It answers the
 * only question a learner cannot answer by looking at their own house — which
 * rooms have gone soft — and hands each of those back as a door to open.
 *
 * Self-graded on purpose. There is no way to check a sentence recalled in the
 * head against the authored turn, and a typed answer would be a spelling test
 * rather than a recall test. The grade is the learner's, and the drill log says
 * so by keeping blitz rows apart from the recall log's four verdicts: a sweep
 * probes, it never reschedules anything.
 */

/** Rooms in one sweep. Long enough to find a soft corner, short enough to finish. */
const SWEEP_SIZE = 12;
/** Per-room budget. Long enough to know, too short to reconstruct. */
const BUDGET_MS = 8000;
/**
 * Four ticks a second. The numeral only ever shows whole seconds, but a coarser
 * tick would make the last second of the budget visibly wrong.
 */
const TICK_MS = 250;

export function BlitzSweep({
  open,
  onClose,
  walk,
  startAt,
  onOpenRoom,
}: Readonly<{
  open: boolean;
  onClose: () => void;
  /** The pool to sweep — already scoped by the caller. */
  walk: EntitledMemoryRoomWalk;
  /** Item id to begin near; the sweep leads with that door when it exists. */
  startAt?: string | undefined;
  /**
   * Hand a soft room back to the host. Optional: without it the summary writes
   * the door's own route, which lands on the same page but drops whatever walk
   * mode (due, scoped) the host was in — so a host that has one should pass it.
   */
  onOpenRoom?: ((itemId: string) => void) | undefined;
}>) {
  // A whole new sweep, not a rewound one: "Sweep again" should not re-test the
  // twelve rooms it just told you about.
  const [runId, setRunId] = useState(0);

  if (!open || typeof document === 'undefined') return null;
  if (!walk.doors.length) {
    return <BlitzSweepEmpty onClose={onClose} />;
  }
  return (
    <BlitzSweepRun
      key={runId}
      onClose={onClose}
      onAgain={() => setRunId((id) => id + 1)}
      walk={walk}
      startAt={startAt}
      onOpenRoom={onOpenRoom}
    />
  );
}

function BlitzSweepShell({
  children,
  labelledBy,
  onEscape,
  onKeyDown,
  phase,
}: Readonly<{
  children: ReactNode;
  labelledBy: string;
  onEscape: () => void;
  /**
   * The drill's keyboard surface. It hangs on the dialog itself rather than on
   * a wrapper inside it, so the panel's children stay direct children and a
   * host laying them out does not have to reach through a div it never styled.
   */
  onKeyDown?: ((event: ReactKeyboardEvent<HTMLDivElement>) => void) | undefined;
  phase: SweepState['phase'] | 'empty';
}>) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Hide the page behind the scrim from assistive tech, unless something
  // already did — then its bookkeeping stands and this adds nothing to undo.
  //
  // Declared BEFORE the focus trap: cleanups run in declaration order, and the
  // trap's cleanup restores focus to the control that opened the sweep, which
  // is a focus() that would be refused while its subtree is still inert.
  useEffect(() => {
    const panel = panelRef.current?.parentElement ?? null;
    const siblings = [...document.body.children].filter(
      (node): node is HTMLElement =>
        node instanceof HTMLElement && node !== panel && !node.hasAttribute('inert'),
    );
    const previous = siblings.map((node) => [node, node.getAttribute('aria-hidden')] as const);
    for (const node of siblings) {
      node.setAttribute('aria-hidden', 'true');
      node.setAttribute('inert', '');
    }
    return () => {
      for (const [node, ariaHidden] of previous) {
        if (ariaHidden === null) node.removeAttribute('aria-hidden');
        else node.setAttribute('aria-hidden', ariaHidden);
        node.removeAttribute('inert');
      }
    };
  }, []);

  useFocusTrap(true, panelRef, {
    onEscape,
    initialFocusSelector: '[data-blitz-primary]',
    restoreFocusSelector: '[data-blitz-toggle]',
  });

  return createPortal(
    <div className="mroom-blitz">
      <div
        ref={panelRef}
        className="mroom-blitz__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        data-phase={phase}
        onKeyDown={onKeyDown}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}

function BlitzSweepEmpty({ onClose }: Readonly<{ onClose: () => void }>) {
  const titleId = useId();
  return (
    <BlitzSweepShell labelledBy={titleId} onEscape={onClose} phase="empty">
      <header className="mroom-blitz__head">
        <h2 id={titleId}>Blitz sweep</h2>
      </header>
      <p className="mroom-blitz__summary" role="status">
        There are no rooms on this walk to sweep. Open a wing with rooms in it, or widen the walk,
        and start the sweep from there.
      </p>
      <div className="mroom-blitz__grade">
        <button type="button" data-blitz-primary onClick={onClose}>
          Close
        </button>
      </div>
    </BlitzSweepShell>
  );
}

function BlitzSweepRun({
  onClose,
  onAgain,
  walk,
  startAt,
  onOpenRoom,
}: Readonly<{
  onClose: () => void;
  onAgain: () => void;
  walk: EntitledMemoryRoomWalk;
  startAt?: string | undefined;
  onOpenRoom?: ((itemId: string) => void) | undefined;
}>) {
  const titleId = useId();
  const { canSave: savePersonalization } = usePersonalizationAccess();
  const reduceMotion = useReducedMotion();

  // Both built once, on mount. A walk that changes under a running sweep — the
  // catalog swapping, the host rescoping — must not swap the rooms the learner
  // is halfway through grading, and the ordinals in the summary would stop
  // meaning anything if it did.
  const [doors] = useState<readonly MemoryRoomDoor[]>(() =>
    buildSweep(walk, {
      size: SWEEP_SIZE,
      startAt,
      shuffle: (n) => Math.floor(Math.random() * n),
    }),
  );
  const [state, setState] = useState<SweepState>(() =>
    startSweep(doors.length, reduceMotion ? 0 : BUDGET_MS),
  );

  const door = doors[state.index] ?? doors[0]!;
  // ONE view hook for the whole sweep, whose door argument moves with the
  // cursor. A hook per room would mean twelve payload fetches on open and a
  // hooks-order violation the first time a sweep was a different length.
  const view = useMemoryRoomView(door);
  const room = view.room;
  const turn = view.payload?.summary.turn ?? null;

  const [imageFailed, setImageFailed] = useState(false);
  useEffect(() => setImageFailed(false), [room?.imageUrl]);

  const primaryRef = useRef<HTMLButtonElement>(null);
  const pauseRef = useRef<HTMLButtonElement>(null);
  const shownAtRef = useRef(Date.now());
  const bankedRef = useRef(-1);
  const housedRef = useRef(false);

  // Restarted once the room has loaded too: the clocked sweep waits for the
  // payload, and the unclocked one must not bill the learner for the fetch.
  useEffect(() => {
    shownAtRef.current = Date.now();
  }, [state.index, view.payloadLoading]);

  // Reduced motion flipping mid-sweep must reach the reducer, or the panel
  // would hide a clock that is still counting down towards an auto-reveal.
  useEffect(() => {
    setState((current) =>
      sweepReducer(current, { type: 'budget', ms: reduceMotion ? 0 : BUDGET_MS }),
    );
  }, [reduceMotion]);

  // The clock waits for the room. Every door but the first arrives with its
  // payload unfetched, so a budget that started on mount spent its first
  // seconds counting down against a placeholder — and the placeholder said the
  // room had no painting, which is a different claim entirely.
  useEffect(() => {
    if (state.phase !== 'hidden' || state.paused || state.budgetMs <= 0) return;
    if (view.payloadLoading) return;
    const id = window.setInterval(() => {
      setState((current) => sweepReducer(current, { type: 'tick', ms: TICK_MS }));
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [state.phase, state.paused, state.budgetMs, state.index, view.payloadLoading]);

  // A budget that keeps running while the tab is in the background would grade
  // rooms the learner never saw. Coming back does NOT resume: the seconds are
  // the drill, and handing back a room mid-count is not the same room.
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) setState((current) => sweepReducer(current, { type: 'pause' }));
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // The drill owns focus: the control that does the next thing is the one under
  // the keyboard, every time the phase turns over.
  useEffect(() => {
    primaryRef.current?.focus();
  }, [state.phase, state.index]);

  // A pause disables Reveal, which would drop focus to the body (a hidden tab
  // pauses without a click), so it lands on the control that resumes.
  const pausedOnHidden = state.paused && state.phase === 'hidden';
  useEffect(() => {
    if (pausedOnHidden) pauseRef.current?.focus();
  }, [pausedOnHidden]);

  const reveal = useCallback(() => {
    setState((current) =>
      sweepReducer(current, { type: 'reveal', ms: Date.now() - shownAtRef.current }),
    );
  }, []);

  const grade = useCallback(
    (got: boolean) => {
      // Two clicks inside one React batch would both pass the reducer's own
      // guard's stale reading; the reducer swallows the second grade, but the
      // drill row is written out here and would be written twice.
      if (state.phase !== 'revealed' || bankedRef.current === state.index) return;
      bankedRef.current = state.index;
      const graded = doors[state.index];
      if (graded) {
        recordDrillScore(
          graded.itemId,
          {
            at: Date.now(),
            kind: 'blitz',
            score: got ? 1 : 0,
            rounds: 1,
            ms: state.revealMs,
          },
          savePersonalization,
        );
      }
      setState((current) => sweepReducer(current, { type: 'grade', got }));
    },
    [doors, savePersonalization, state.index, state.phase, state.revealMs],
  );

  // Stopping before the first grade has nothing to show: close, rather than
  // open a report that says so and asks for one more press.
  const graded = state.results.length;
  const stop = useCallback(() => {
    if (!graded) {
      onClose();
      return;
    }
    setState((current) => sweepReducer(current, { type: 'stop' }));
  }, [graded, onClose]);

  // One summary row for the sweep itself, under the reserved house id, once.
  // A sweep stopped before its first grade is not a result — it is a sweep that
  // did not happen, and filing a 0 for it would slander every room in it.
  useEffect(() => {
    if (state.phase !== 'done' || housedRef.current || !state.results.length) return;
    housedRef.current = true;
    recordDrillScore(
      MEMORY_ROOM_HOUSE_SCORE_ID,
      {
        at: Date.now(),
        kind: 'blitz',
        score: sweepScore(state),
        rounds: state.results.length,
        ms: state.elapsedMs,
      },
      savePersonalization,
    );
  }, [savePersonalization, state]);

  const openRoom = useCallback(
    (itemId: string) => {
      if (onOpenRoom) onOpenRoom(itemId);
      else writeMemoryRoomsHash({ problemId: itemId, view: 'room' }, { replace: false });
      onClose();
    },
    [onClose, onOpenRoom],
  );

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (state.phase === 'done') return;
    // A focused button owns its own Space and Enter — swallowing them here
    // would make Pause reveal the turn instead of pausing.
    const onControl =
      event.target instanceof Element && event.target.closest('button, a, input, textarea');
    if (!onControl && (event.key === ' ' || event.key === 'Enter')) {
      event.preventDefault();
      if (state.phase === 'hidden') {
        if (!state.paused) reveal();
      } else grade(true);
      return;
    }
    if (state.phase === 'revealed' && (event.key === 'm' || event.key === 'M')) {
      event.preventDefault();
      grade(false);
    }
  };

  const secondsLeft = state.budgetMs > 0 ? Math.ceil(state.remainingMs / 1000) : 0;
  // Coarse marks only. A polite live region carrying the numeral would say a
  // number a second for the length of the sweep and drown out everything else.
  const mark =
    state.paused && state.phase !== 'done'
      ? 'Sweep paused.'
      : state.phase === 'revealed' && state.lapsed
        ? 'Time up.'
        : state.phase === 'hidden' && state.budgetMs > 0 && secondsLeft === 5
          ? 'Five seconds left.'
          : state.phase === 'hidden' && state.budgetMs > 0 && secondsLeft === 3
            ? 'Three seconds left.'
            : '';

  const misses = state.results.filter((result) => !result.got);
  const got = state.results.length - misses.length;
  // The plate is the prompt, so its accessible name is the room's own name —
  // the cue a sighted learner is looking at — and never the problem title,
  // which would hand over half the answer before the turn is revealed.
  const plateLabel = !room
    ? `No published painting for room ${state.index + 1} of ${doors.length}`
    : imageFailed
      ? `${room.name} — painting could not be loaded`
      : room.name;

  return (
    <BlitzSweepShell
      labelledBy={titleId}
      phase={state.phase}
      onEscape={state.phase === 'done' ? onClose : stop}
      onKeyDown={onKeyDown}
    >
      <header className="mroom-blitz__head">
        <h2 id={titleId}>Blitz sweep</h2>
        <p className="mroom-blitz__progress">
          {state.phase === 'done'
            ? `${state.results.length} of ${doors.length} rooms graded`
            : `Room ${state.index + 1} of ${doors.length} · ${got} named so far`}
        </p>
        {state.phase !== 'done' && state.budgetMs > 0 ? (
          // role="timer" is aria-live="off" by definition; the explicit
          // attribute is here so nobody "fixes" it into polite later.
          <p className="mroom-blitz__clock" role="timer" aria-live="off">
            <Timer aria-hidden="true" />
            {secondsLeft}
            <span aria-hidden="true">s</span>
          </p>
        ) : null}
        {state.phase !== 'done' ? (
          <button
            ref={pauseRef}
            type="button"
            aria-label={state.paused ? 'Resume the sweep' : 'Pause the sweep'}
            aria-pressed={state.paused}
            aria-keyshortcuts="Space"
            onClick={() =>
              setState((current) =>
                sweepReducer(current, { type: current.paused ? 'resume' : 'pause' }),
              )
            }
          >
            {state.paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
        ) : null}
        {state.phase !== 'done' ? (
          <button type="button" aria-label="Stop the sweep and see the results" onClick={stop}>
            <Square aria-hidden="true" />
          </button>
        ) : null}
        <button
          type="button"
          aria-label="Close the blitz sweep"
          aria-keyshortcuts="Escape"
          onClick={onClose}
        >
          <X aria-hidden="true" />
        </button>
        <span className="sr-only" role="status">
          {mark}
        </span>
      </header>

      {state.phase === 'done' ? (
        <>
          <div className="mroom-blitz__summary" role="status">
            <p>
              {state.results.length
                ? `${got} of ${state.results.length} named, ${formatSweepDuration(state.elapsedMs)} under the clock.`
                : 'Sweep stopped before the first room was graded, so there is nothing to report.'}
            </p>
            {state.results.length > 0 && !misses.length ? (
              <p>Nothing went soft in this sweep. It says nothing about the rooms it skipped.</p>
            ) : null}
          </div>
          {state.results.length > 0 ? (
            <SaveToAccountHint
              source="memory-room-blitz"
              what="sweep scores"
              className="mroom-blitz__save"
            />
          ) : null}
          {misses.length ? (
            <ul className="mroom-blitz__misses">
              {misses.map((result) => {
                const missed = doors[result.index];
                if (!missed) return null;
                return (
                  <li key={missed.roomKey}>
                    <button type="button" onClick={() => openRoom(missed.itemId)}>
                      {missed.title}
                      <small>
                        {missed.courseTitle} · {missed.topicTitle}
                        {result.lapsed ? ' · ran out of time' : ''}
                      </small>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : null}
          <div className="mroom-blitz__grade">
            <button type="button" data-blitz-primary ref={primaryRef} onClick={onAgain}>
              Sweep again
            </button>
            <button type="button" onClick={onClose}>
              Close
            </button>
          </div>
        </>
      ) : (
        <>
          <figure className="mroom-blitz__plate lb-mark-host">
            {room && !imageFailed ? (
              <>
                <img
                  src={room.imageUrl}
                  alt={plateLabel}
                  {...(room.imageWidth ? { width: room.imageWidth } : {})}
                  {...(room.imageHeight ? { height: room.imageHeight } : {})}
                  decoding="async"
                  loading="lazy"
                  {...(memoryRoomPlateSrcAttrs(room.imageUrl, '(max-width: 720px) 100vw, 800px') ??
                    {})}
                  onError={() => setImageFailed(true)}
                />
                <ContentMark />
              </>
            ) : view.payloadLoading ? (
              // Not "no painting" — the room simply has not arrived. The clock
              // is held for exactly this window (see the tick effect), so this
              // card is never on screen while seconds are being spent.
              <p role="img" aria-label={`${plateLabel}, still loading`}>
                <span>Loading the room…</span>
              </p>
            ) : (
              <p role="img" aria-label={plateLabel}>
                <ImageOff aria-hidden="true" />
                <span>
                  {room
                    ? 'The plate could not be loaded. Name the turn from the room instead.'
                    : 'No painting has been published for this room yet.'}
                </span>
              </p>
            )}
          </figure>

          <div className="mroom-blitz__turn" role="status">
            {state.phase === 'revealed' ? (
              <>
                <strong>{door.title}</strong>
                <span>
                  {turn ??
                    (view.payloadError
                      ? 'The authored turn could not be loaded. Grade yourself on what you recalled.'
                      : 'The authored turn is still loading.')}
                </span>
              </>
            ) : (
              <span>
                {state.paused
                  ? 'Paused. Resume when you are looking at the plate again.'
                  : 'Say this room’s turn in your head, then reveal it.'}
              </span>
            )}
          </div>

          <div className="mroom-blitz__grade">
            {state.phase === 'hidden' ? (
              <button
                type="button"
                data-blitz-primary
                ref={primaryRef}
                disabled={state.paused}
                onClick={reveal}
              >
                <Eye aria-hidden="true" />
                Reveal the turn
              </button>
            ) : (
              <>
                <button
                  type="button"
                  data-blitz-primary
                  ref={primaryRef}
                  onClick={() => grade(true)}
                >
                  <Check aria-hidden="true" />
                  Got it
                </button>
                <button type="button" onClick={() => grade(false)}>
                  <X aria-hidden="true" />
                  Missed it
                </button>
              </>
            )}
            <small>
              {state.phase === 'hidden'
                ? 'Space reveals. Escape stops the sweep.'
                : 'Space marks it got, M marks it missed.'}
            </small>
          </div>
        </>
      )}
    </BlitzSweepShell>
  );
}
