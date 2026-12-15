/**
 * The blitz sweep: many rooms, seconds each.
 *
 * Recall is the deep probe — one room rebuilt from memory, four prompts, a
 * Leitner box at the end. A sweep is the other half of the same job: it does
 * not measure any single room carefully, it finds the rooms worth measuring.
 * Eight seconds per plate is long enough to know whether the sentence is there
 * and far too short to reconstruct it, which is exactly the discrimination a
 * learner cannot make by looking at their own house.
 *
 * Everything time-dependent lives in this reducer rather than in the panel, for
 * one reason: two ticks landing inside a single React batch must both count.
 * A reducer applied through a functional updater sees the state the previous
 * tick produced; a `setState(now - start)` written against a captured render
 * would drop one of them and the budget would run slow.
 */
import type {
  MemoryRoomDoor,
  MemoryRoomWalk,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

/**
 * `hidden` — the plate is up and the turn is not.
 * `revealed` — the turn is on screen, waiting for a self-grade.
 * `done` — the sweep is over, by exhaustion or by Escape.
 */
type SweepPhase = 'hidden' | 'revealed' | 'done';

type SweepResult = Readonly<{
  /** Position in the sweep, so the caller can name the door it belongs to. */
  index: number;
  got: boolean;
  /** Milliseconds under the clock before the turn came up. */
  ms: number;
  /** True when the budget revealed it rather than the learner. */
  lapsed: boolean;
}>;

export type SweepState = Readonly<{
  size: number;
  index: number;
  phase: SweepPhase;
  /** Per-room budget. Zero means no clock at all — see `startSweep`. */
  budgetMs: number;
  remainingMs: number;
  /**
   * Clocked time spent on the current room. Counted on its own rather than read
   * back as budget minus remaining: a budget change mid-room (reduced motion
   * toggled) resets that difference and the room's cost came out short.
   */
  spentMs: number;
  /** What the current room cost, filled in at reveal and banked at grade. */
  revealMs: number;
  lapsed: boolean;
  paused: boolean;
  results: readonly SweepResult[];
  /** Time under the clock across graded rooms — not wall clock of the sweep. */
  elapsedMs: number;
}>;

export type SweepAction =
  | Readonly<{ type: 'tick'; ms: number }>
  | Readonly<{ type: 'reveal'; ms?: number | undefined }>
  | Readonly<{ type: 'grade'; got: boolean }>
  | Readonly<{ type: 'pause' }>
  | Readonly<{ type: 'resume' }>
  | Readonly<{ type: 'stop' }>
  | Readonly<{ type: 'budget'; ms: number }>;

/**
 * A fresh sweep.
 *
 * `budgetMs` of 0 is the reduced-motion sweep: no countdown runs, nothing
 * reveals itself, and the drill becomes reveal-on-demand. That is a real mode,
 * not a degraded one — a learner who cannot have a ticking numeral on screen
 * still gets the many-rooms-quickly shape, just without the clock.
 */
export function startSweep(size: number, budgetMs: number): SweepState {
  const budget = Math.max(0, Math.floor(budgetMs));
  return {
    size: Math.max(0, Math.floor(size)),
    index: 0,
    phase: 'hidden',
    budgetMs: budget,
    remainingMs: budget,
    spentMs: 0,
    revealMs: 0,
    lapsed: false,
    paused: false,
    results: [],
    elapsedMs: 0,
  };
}

/**
 * Pure. Every ignored action returns the SAME object, not an equal one: this
 * state drives a `useState` and a new identity per idle tick would re-render
 * the panel — and the plate under it — several times a second.
 */
export function sweepReducer(state: SweepState, action: SweepAction): SweepState {
  switch (action.type) {
    case 'tick': {
      if (state.phase !== 'hidden' || state.paused || state.budgetMs <= 0) return state;
      const step = Number.isFinite(action.ms) ? Math.max(0, action.ms) : 0;
      const remainingMs = Math.max(0, state.remainingMs - step);
      const spentMs = state.spentMs + (state.remainingMs - remainingMs);
      if (remainingMs > 0) return { ...state, remainingMs, spentMs };
      // The budget running out is not a failure to record — it is the reveal.
      // A room you could not name in eight seconds still gets graded, which is
      // the whole point of putting a clock on it.
      return {
        ...state,
        remainingMs: 0,
        spentMs,
        phase: 'revealed',
        revealMs: spentMs,
        lapsed: true,
      };
    }

    case 'reveal': {
      // A paused sweep shows a disabled Reveal; the keyboard path must agree.
      if (state.phase !== 'hidden' || state.paused) return state;
      // With a clock the reducer already knows the cost exactly, pauses
      // included; the caller's wall-clock reading is only consulted for the
      // unclocked sweep, where nothing else was counting.
      const spent =
        state.budgetMs > 0
          ? state.spentMs
          : Math.max(0, Number.isFinite(action.ms ?? 0) ? (action.ms ?? 0) : 0);
      return { ...state, phase: 'revealed', revealMs: spent, lapsed: false };
    }

    case 'grade': {
      if (state.phase !== 'revealed') return state;
      const results = [
        ...state.results,
        { index: state.index, got: action.got, ms: state.revealMs, lapsed: state.lapsed },
      ];
      const elapsedMs = state.elapsedMs + state.revealMs;
      if (state.index >= state.size - 1) {
        // The cursor stays on the last room rather than running past the end:
        // the panel reads `doors[index]` every render and an index one past
        // the array would be a blank plate under the summary.
        return { ...state, phase: 'done', results, elapsedMs };
      }
      return {
        ...state,
        phase: 'hidden',
        index: state.index + 1,
        remainingMs: state.budgetMs,
        spentMs: 0,
        revealMs: 0,
        lapsed: false,
        results,
        elapsedMs,
      };
    }

    case 'pause':
      if (state.phase === 'done' || state.paused) return state;
      return { ...state, paused: true };

    case 'resume':
      if (state.phase === 'done' || !state.paused) return state;
      return { ...state, paused: false };

    case 'stop':
      // Escape stops without a confirmation, so it must keep what was already
      // graded: the summary of a sweep abandoned at room four is still the
      // answer to "which of those four have gone soft".
      if (state.phase === 'done') return state;
      return { ...state, phase: 'done', paused: false };

    case 'budget': {
      const ms = Number.isFinite(action.ms) ? Math.max(0, Math.floor(action.ms)) : 0;
      if (ms === state.budgetMs) return state;
      if (state.phase !== 'hidden') return { ...state, budgetMs: ms };
      // Turning the clock ON mid-room gives this room the full budget; turning
      // it down never hands back time the learner has already spent.
      const remainingMs = state.budgetMs === 0 ? ms : Math.min(state.remainingMs, ms);
      return { ...state, budgetMs: ms, remainingMs };
    }
  }
}

/** Rooms named right, out of rooms graded. */
export function sweepScore(state: SweepState): number {
  if (!state.results.length) return 0;
  const got = state.results.filter((result) => result.got).length;
  return got / state.results.length;
}

/** `1m 04s` / `8s`. Coarse on purpose — nobody is timing a sweep to the tick. */
export function formatSweepDuration(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  if (!minutes) return `${seconds}s`;
  return `${minutes}m ${String(seconds).padStart(2, '0')}s`;
}

function pickIndex(shuffle: (n: number) => number, n: number): number {
  const raw = Math.floor(shuffle(n));
  if (!Number.isFinite(raw)) return 0;
  return Math.min(n - 1, Math.max(0, raw));
}

/**
 * Choose the rooms this sweep will walk.
 *
 * Deduped by `roomKey`, never by item id. `buildMemoryRoomWalk` does not
 * dedupe — its `byId` map overwrites, so a room reachable under two catalog ids
 * keeps only the last ordinal while `doors` still holds both. Sweeping the raw
 * list would show the same plate twice in one sweep and record two drill rows
 * for one room, which is the exact evidence a sweep exists to produce honestly.
 *
 * Without `shuffle` the sweep is the next `size` doors in house order from
 * `startAt` — a contiguous stretch of hallway, reproducible, which is what a
 * test and a "sweep this floor" both want. With `shuffle` it samples the whole
 * pool instead, because a sweep meant to find soft rooms should not keep
 * re-testing the same corner of the house. `startAt`, when it names a real
 * door, always leads either way: the sweep starts where the learner is.
 */
export function buildSweep(
  walk: MemoryRoomWalk,
  opts: { size: number; startAt?: string | undefined; shuffle?: (n: number) => number },
): readonly MemoryRoomDoor[] {
  const size = Number.isFinite(opts.size) ? Math.floor(opts.size) : 0;
  if (size <= 0) return [];

  const pool: MemoryRoomDoor[] = [];
  const seen = new Set<string>();
  for (const door of walk.doors) {
    if (seen.has(door.roomKey)) continue;
    seen.add(door.roomKey);
    pool.push(door);
  }
  if (!pool.length) return [];

  const from = walk.door(opts.startAt);
  const startIndex = from ? pool.findIndex((door) => door.roomKey === from.roomKey) : -1;
  const take = Math.min(size, pool.length);

  if (!opts.shuffle) {
    const head = startIndex < 0 ? 0 : startIndex;
    return Array.from({ length: take }, (_, offset) => pool[(head + offset) % pool.length]!);
  }

  const lead = startIndex < 0 ? [] : [pool[startIndex]!];
  const rest = pool.filter((_, index) => index !== startIndex);
  for (let i = rest.length - 1; i > 0; i -= 1) {
    const j = pickIndex(opts.shuffle, i + 1);
    const swap = rest[i]!;
    rest[i] = rest[j]!;
    rest[j] = swap;
  }
  return [...lead, ...rest].slice(0, take);
}
