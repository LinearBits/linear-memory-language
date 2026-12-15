/** @vitest-environment happy-dom */
import { afterEach, describe, expect, it } from 'vitest';
import {
  MEMORY_ROOM_SESSION_PLAN_KEY,
  clearSessionPlan,
  markSessionRoomDone,
  readSessionPlan,
  resetMemoryRoomSessionPlanForTests,
  startSessionPlan,
} from './sessionPlan';

afterEach(() => {
  resetMemoryRoomSessionPlanForTests();
  localStorage.clear();
});

describe('sessionPlan', () => {
  it('runs a free plan in memory without restoring a saved plan', () => {
    startSessionPlan(['saved']);
    startSessionPlan(['temporary'], false);
    markSessionRoomDone('temporary', false);
    expect(readSessionPlan(false)?.done).toEqual(['temporary']);
    expect(readSessionPlan()?.itemIds).toEqual(['saved']);
    clearSessionPlan(false);
    expect(readSessionPlan(false)).toBeNull();
    expect(readSessionPlan()?.itemIds).toEqual(['saved']);
  });

  it('starts a plan, keeps its order, and reads it back', () => {
    const before = Date.now();
    startSessionPlan(['c', 'a', 'b']);
    const plan = readSessionPlan();

    expect(plan?.itemIds).toEqual(['c', 'a', 'b']);
    expect(plan?.done).toEqual([]);
    expect(plan?.startedAt).toBeGreaterThanOrEqual(before);
  });

  it('stores item ids only — never an ordinal or an index', () => {
    startSessionPlan(['two-sum-sorted', 'valid-anagram']);
    const raw = JSON.parse(localStorage.getItem(MEMORY_ROOM_SESSION_PLAN_KEY) ?? 'null') as {
      itemIds: unknown;
    };
    // An ordinal is an address on ONE walk and is re-stamped by every rebuild;
    // persisting one would point tonight at a different room tomorrow.
    expect(raw.itemIds).toEqual(['two-sum-sorted', 'valid-anagram']);
  });

  it('drops repeated ids at the door', () => {
    startSessionPlan(['a', 'b', 'a']);
    expect(readSessionPlan()?.itemIds).toEqual(['a', 'b']);
  });

  it('marks a room done once, and only if tonight planned it', () => {
    startSessionPlan(['a', 'b']);
    markSessionRoomDone('a');
    markSessionRoomDone('a');
    markSessionRoomDone('never-planned');

    expect(readSessionPlan()?.done).toEqual(['a']);
  });

  it('ignores a room marked done with no plan running', () => {
    markSessionRoomDone('a');
    expect(readSessionPlan()).toBeNull();
  });

  it('clears the plan, and stops reporting the one it cleared', () => {
    startSessionPlan(['a', 'b']);
    clearSessionPlan();
    expect(readSessionPlan()).toBeNull();
    expect(localStorage.getItem(MEMORY_ROOM_SESSION_PLAN_KEY)).toBeNull();
  });

  it('treats a plan of no rooms as no plan at all', () => {
    startSessionPlan(['a']);
    startSessionPlan([]);
    expect(readSessionPlan()).toBeNull();
  });

  it('normalizes garbage rather than handing it to the panel', () => {
    const write = (value: unknown) =>
      localStorage.setItem(MEMORY_ROOM_SESSION_PLAN_KEY, JSON.stringify(value));

    write('not a plan');
    expect(readSessionPlan()).toBeNull();
    write({ itemIds: ['a'] });
    expect(readSessionPlan()).toBeNull();
    write({ startedAt: 1, itemIds: [] });
    expect(readSessionPlan()).toBeNull();
    write({ startedAt: 1, itemIds: ['a', 7, null, 'b'] });
    expect(readSessionPlan()?.itemIds).toEqual(['a', 'b']);

    localStorage.setItem(MEMORY_ROOM_SESSION_PLAN_KEY, '{oh no');
    expect(readSessionPlan()).toBeNull();
  });

  it('never lets `done` outgrow the rooms actually planned', () => {
    localStorage.setItem(
      MEMORY_ROOM_SESSION_PLAN_KEY,
      JSON.stringify({ startedAt: 1, itemIds: ['a'], done: ['a', 'a', 'z'] }),
    );
    // Otherwise the progress line could read "3 of 1 done".
    expect(readSessionPlan()?.done).toEqual(['a']);
  });

  it('caps a hand-edited plan at a night-sized walk', () => {
    const itemIds = Array.from({ length: 80 }, (_, index) => `room-${index}`);
    startSessionPlan(itemIds);
    expect(readSessionPlan()?.itemIds).toHaveLength(50);
  });
});
