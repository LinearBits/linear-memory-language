import { describe, expect, it } from 'vitest';
import {
  buildSweep,
  formatSweepDuration,
  startSweep,
  sweepReducer,
  sweepScore,
  type SweepState,
} from './blitzSweepEngine';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

function door(itemId: string, roomKey = itemId, ordinal = 1): MemoryRoomDoor {
  return {
    itemId,
    pluginId: undefined,
    title: itemId,
    difficulty: 'Easy',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'searching',
    topicTitle: 'Searching',
    ordinal,
    roomKey,
  };
}

const HOUSE = buildMemoryRoomWalk([door('a'), door('b'), door('c'), door('d'), door('e')]);

/** Run a sweep of `size` rooms to the end, grading each with the given verdict. */
function playThrough(verdicts: readonly boolean[], budgetMs = 8000): SweepState {
  let state = startSweep(verdicts.length, budgetMs);
  for (const got of verdicts) {
    state = sweepReducer(state, { type: 'reveal' });
    state = sweepReducer(state, { type: 'grade', got });
  }
  return state;
}

describe('sweepReducer', () => {
  it('counts every tick that lands in one batch', () => {
    // The reason the reducer is pure and applied functionally: React can batch
    // two interval callbacks into one render, and a countdown that dropped one
    // would run slow for as long as the tab is busy.
    let state = startSweep(3, 1000);
    state = sweepReducer(state, { type: 'tick', ms: 200 });
    state = sweepReducer(state, { type: 'tick', ms: 200 });
    expect(state.remainingMs).toBe(600);
    expect(state.phase).toBe('hidden');
  });

  it('reveals the turn itself when the budget runs out, and marks it lapsed', () => {
    let state = startSweep(2, 400);
    state = sweepReducer(state, { type: 'tick', ms: 250 });
    state = sweepReducer(state, { type: 'tick', ms: 250 });
    expect(state.phase).toBe('revealed');
    expect(state.remainingMs).toBe(0);
    expect(state.lapsed).toBe(true);
    // A lapsed room costs the whole budget.
    expect(state.revealMs).toBe(400);

    // Further ticks are inert once the turn is up.
    const settled = sweepReducer(state, { type: 'tick', ms: 250 });
    expect(settled).toBe(state);
  });

  it('charges a manual reveal only the time actually spent', () => {
    let state = startSweep(2, 8000);
    state = sweepReducer(state, { type: 'tick', ms: 1500 });
    state = sweepReducer(state, { type: 'reveal' });
    expect(state.phase).toBe('revealed');
    expect(state.lapsed).toBe(false);
    expect(state.revealMs).toBe(1500);
  });

  it('takes the caller wall clock only when there is no clock of its own', () => {
    // The reduced-motion sweep: nothing is counting down, so the panel's own
    // reading is the only measure there is.
    const state = sweepReducer(startSweep(2, 0), { type: 'reveal', ms: 3200 });
    expect(state.revealMs).toBe(3200);
    // ...and with a clock, the caller's number is ignored in its favour.
    const clocked = sweepReducer(startSweep(2, 8000), { type: 'reveal', ms: 99_000 });
    expect(clocked.revealMs).toBe(0);
  });

  it('never ticks an unclocked sweep down', () => {
    const state = startSweep(2, 0);
    expect(sweepReducer(state, { type: 'tick', ms: 5000 })).toBe(state);
  });

  it('banks a grade, refills the budget and stops on the last room', () => {
    let state = startSweep(2, 8000);
    state = sweepReducer(state, { type: 'tick', ms: 2000 });
    state = sweepReducer(state, { type: 'reveal' });
    state = sweepReducer(state, { type: 'grade', got: true });
    expect(state).toMatchObject({ index: 1, phase: 'hidden', remainingMs: 8000, revealMs: 0 });
    expect(state.results).toEqual([{ index: 0, got: true, ms: 2000, lapsed: false }]);

    state = sweepReducer(state, { type: 'reveal', ms: 0 });
    state = sweepReducer(state, { type: 'grade', got: false });
    expect(state.phase).toBe('done');
    // The cursor stays on the last room; the panel reads doors[index] every
    // render and an index past the end would blank the plate.
    expect(state.index).toBe(1);
    expect(state.elapsedMs).toBe(2000);
  });

  it('ignores a grade nobody has revealed', () => {
    const state = startSweep(2, 8000);
    expect(sweepReducer(state, { type: 'grade', got: true })).toBe(state);
  });

  it('holds the countdown while paused', () => {
    let state = sweepReducer(startSweep(2, 1000), { type: 'pause' });
    expect(sweepReducer(state, { type: 'tick', ms: 400 })).toBe(state);
    state = sweepReducer(state, { type: 'resume' });
    state = sweepReducer(state, { type: 'tick', ms: 400 });
    expect(state.remainingMs).toBe(600);
    // Pausing twice is not two pauses.
    const paused = sweepReducer(state, { type: 'pause' });
    expect(sweepReducer(paused, { type: 'pause' })).toBe(paused);
  });

  it('keeps the turn hidden while paused', () => {
    const paused = sweepReducer(startSweep(2, 0), { type: 'pause' });
    expect(sweepReducer(paused, { type: 'reveal', ms: 500 })).toBe(paused);
  });

  it('stops with the grades so far and then ignores everything', () => {
    let state = startSweep(4, 8000);
    state = sweepReducer(state, { type: 'reveal' });
    state = sweepReducer(state, { type: 'grade', got: true });
    state = sweepReducer(state, { type: 'stop' });
    expect(state.phase).toBe('done');
    expect(state.results).toHaveLength(1);
    expect(sweepReducer(state, { type: 'stop' })).toBe(state);
    expect(sweepReducer(state, { type: 'reveal' })).toBe(state);
    expect(sweepReducer(state, { type: 'pause' })).toBe(state);
  });

  it('adopts a clock that appears mid-room, and keeps time already spent', () => {
    let state = sweepReducer(startSweep(2, 0), { type: 'budget', ms: 8000 });
    expect(state).toMatchObject({ budgetMs: 8000, remainingMs: 8000 });
    state = sweepReducer(state, { type: 'tick', ms: 3000 });
    state = sweepReducer(state, { type: 'budget', ms: 4000 });
    expect(state.remainingMs).toBe(4000);
    expect(sweepReducer(state, { type: 'budget', ms: 4000 })).toBe(state);
  });
});

describe('sweepScore', () => {
  it('is the share of graded rooms that were named', () => {
    expect(sweepScore(startSweep(3, 0))).toBe(0);
    expect(sweepScore(playThrough([true, false, true, true]))).toBe(0.75);
  });
});

describe('formatSweepDuration', () => {
  it('reads coarsely', () => {
    expect(formatSweepDuration(0)).toBe('0s');
    expect(formatSweepDuration(8400)).toBe('8s');
    expect(formatSweepDuration(64_000)).toBe('1m 04s');
    expect(formatSweepDuration(-5)).toBe('0s');
  });
});

describe('buildSweep', () => {
  it('walks the hallway forward from the starting door, wrapping', () => {
    expect(buildSweep(HOUSE, { size: 3, startAt: 'd' }).map((entry) => entry.itemId)).toEqual([
      'd',
      'e',
      'a',
    ]);
  });

  it('starts at the first door when the id names nothing on this walk', () => {
    expect(buildSweep(HOUSE, { size: 2, startAt: 'missing' }).map((d) => d.itemId)).toEqual([
      'a',
      'b',
    ]);
  });

  it('never sweeps one room twice under two catalog ids', () => {
    // buildMemoryRoomWalk does not dedupe: `doors` keeps both rows while `byId`
    // keeps only the last. Sweeping the raw list would show one plate twice and
    // record two drill rows for one room.
    const twinned = buildMemoryRoomWalk([
      door('two-sum', 'two-sum'),
      door('two-sum-imported', 'two-sum'),
      door('three-sum', 'three-sum'),
    ]);
    expect(buildSweep(twinned, { size: 5 }).map((entry) => entry.itemId)).toEqual([
      'two-sum',
      'three-sum',
    ]);
  });

  it('samples the whole pool when shuffled, with the starting door leading', () => {
    // A shuffle that always picks index 0 is a total reversal of the tail —
    // deterministic, and enough to prove the order is not house order.
    const swept = buildSweep(HOUSE, { size: 4, startAt: 'c', shuffle: () => 0 });
    expect(swept[0]?.itemId).toBe('c');
    expect(swept).toHaveLength(4);
    expect(new Set(swept.map((entry) => entry.itemId)).size).toBe(4);
    expect(swept.map((entry) => entry.itemId).slice(1)).not.toEqual(['d', 'e', 'a']);
  });

  it('does not pin door one to the front of a shuffle nobody anchored', () => {
    const swept = buildSweep(HOUSE, { size: 5, shuffle: () => 0 });
    expect(swept).toHaveLength(5);
    expect(swept[0]?.itemId).not.toBe('a');
  });

  it('survives a shuffle that returns nonsense', () => {
    const swept = buildSweep(HOUSE, { size: 5, shuffle: () => Number.NaN });
    expect(new Set(swept.map((entry) => entry.itemId)).size).toBe(5);
    const wild = buildSweep(HOUSE, { size: 5, shuffle: (n) => n * 100 });
    expect(new Set(wild.map((entry) => entry.itemId)).size).toBe(5);
  });

  it('is empty for an empty pool or a nonsense size', () => {
    expect(buildSweep(buildMemoryRoomWalk([]), { size: 5 })).toEqual([]);
    expect(buildSweep(HOUSE, { size: 0 })).toEqual([]);
    expect(buildSweep(HOUSE, { size: -3 })).toEqual([]);
  });

  it('cannot ask for more rooms than the pool holds', () => {
    expect(buildSweep(HOUSE, { size: 99 })).toHaveLength(5);
    expect(buildSweep(HOUSE, { size: 99, shuffle: () => 0 })).toHaveLength(5);
  });
});

describe('sweep cost when the budget changes mid-room', () => {
  it('records the time actually spent, not budget minus remaining', () => {
    let s = startSweep(2, 8000);
    s = sweepReducer(s, { type: 'tick', ms: 6000 });
    s = sweepReducer(s, { type: 'budget', ms: 4000 });
    s = sweepReducer(s, { type: 'tick', ms: 1000 });
    s = sweepReducer(s, { type: 'reveal' });
    expect(s.revealMs).toBe(7000);
  });

  it('keeps the seconds spent before the clock was switched off and on', () => {
    let s = startSweep(2, 8000);
    s = sweepReducer(s, { type: 'tick', ms: 6000 });
    s = sweepReducer(s, { type: 'budget', ms: 0 });
    s = sweepReducer(s, { type: 'budget', ms: 8000 });
    s = sweepReducer(s, { type: 'tick', ms: 1000 });
    s = sweepReducer(s, { type: 'reveal' });
    expect(s.revealMs).toBe(7000);
  });

  it('bills a lapse at the time spent, and starts the next room from zero', () => {
    let s = startSweep(2, 8000);
    s = sweepReducer(s, { type: 'tick', ms: 6000 });
    s = sweepReducer(s, { type: 'budget', ms: 7000 });
    s = sweepReducer(s, { type: 'tick', ms: 2000 });
    expect(s.phase).toBe('revealed');
    expect(s.revealMs).toBe(8000);
    s = sweepReducer(s, { type: 'grade', got: true });
    s = sweepReducer(s, { type: 'tick', ms: 500 });
    s = sweepReducer(s, { type: 'reveal' });
    expect(s.revealMs).toBe(500);
  });
});
