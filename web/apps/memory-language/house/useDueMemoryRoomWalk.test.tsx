// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

const review = vi.hoisted(() => ({ cards: {} as Record<string, { due: number }> }));

vi.mock('../rooms/house', async () => {
  const leitner = await import('@/surfaces/learning/learn/memory-room/study/leitnerQueue');
  return {
    localDaysBetween: leitner.localDaysBetween,
    useMemoryRoomReviewCards: () => review.cards,
  };
});

import { useDueMemoryRoomWalk } from './useDueMemoryRoomWalk';

function door(itemId: string, ordinal: number): MemoryRoomDoor {
  return {
    itemId,
    pluginId: itemId,
    title: itemId,
    difficulty: 'Easy',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'arrays-basics',
    topicTitle: 'Basics',
    ordinal,
    roomKey: itemId,
  };
}

describe('useDueMemoryRoomWalk', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    review.cards = {};
  });

  it('queues a room when its FSRS card falls due, without waiting for a grade', () => {
    vi.setSystemTime(new Date(2026, 9, 20, 23, 0));
    review.cards = { 'two-sum': { due: new Date(2026, 9, 21, 8, 0).getTime() } };
    const house = buildMemoryRoomWalk([door('two-sum', 1), door('three-sum', 2)]);
    const { result } = renderHook(() => useDueMemoryRoomWalk(house));
    expect(result.current.dueIds.has('two-sum')).toBe(false);
    expect(result.current.scheduled).toBe(1);
    expect(result.current.nextDueInDays).toBe(1);

    act(() => {
      vi.advanceTimersByTime(2 * 60 * 60 * 1000);
    });
    expect(result.current.dueIds.has('two-sum')).toBe(false);
    expect(result.current.nextDueInDays).toBe(0);

    act(() => {
      vi.advanceTimersByTime(8 * 60 * 60 * 1000);
    });
    expect(result.current.dueIds.has('two-sum')).toBe(true);
    expect(result.current.walk.doors.map((entry) => entry.itemId)).toEqual(['two-sum']);
  });

  it('leaves a room whose item has no review card off the schedule', () => {
    vi.setSystemTime(new Date(2026, 9, 20, 12, 0));
    const { result } = renderHook(() =>
      useDueMemoryRoomWalk(buildMemoryRoomWalk([door('two-sum', 1)])),
    );
    expect(result.current.scheduled).toBe(0);
    expect(result.current.nextDueInDays).toBeNull();
  });

  it('reads the canonical card for a door still keyed by a legacy alias', () => {
    vi.setSystemTime(new Date(2026, 9, 20, 12, 0));
    review.cards = { subsets: { due: new Date(2026, 9, 19, 10, 0).getTime() } };
    const house = buildMemoryRoomWalk([door('imp-26-subsets', 1)]);
    const { result } = renderHook(() => useDueMemoryRoomWalk(house));
    expect(result.current.scheduled).toBe(1);
    expect(result.current.dueIds.has('imp-26-subsets')).toBe(true);
  });
});
