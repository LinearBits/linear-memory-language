// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import type { MemoryRoomRecallAttempt } from '@/surfaces/learning/learn/memory-room/study/recallGrades';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

const recall = vi.hoisted(() => ({ log: {} as Record<string, MemoryRoomRecallAttempt[]> }));

vi.mock('../rooms/house', async () => {
  const leitner = await import('@/surfaces/learning/learn/memory-room/study/leitnerQueue');
  return {
    leitnerDaysUntilDue: leitner.leitnerDaysUntilDue,
    leitnerStateFor: leitner.leitnerStateFor,
    useRecallLog: () => recall.log,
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
    recall.log = {};
  });

  it('rolls the queue over at local midnight without waiting for a grade', () => {
    vi.setSystemTime(new Date(2026, 9, 20, 23, 0));
    // One clean rebuild yesterday: box 2, so it waits two days and is due tomorrow.
    recall.log = {
      'two-sum': [
        { at: new Date(2026, 9, 19, 10, 0).getTime(), grades: ['got', 'got', 'got', 'got'] },
      ],
    };
    const house = buildMemoryRoomWalk([door('two-sum', 1), door('three-sum', 2)]);
    const { result } = renderHook(() => useDueMemoryRoomWalk(house));
    expect(result.current.dueIds.has('two-sum')).toBe(false);
    expect(result.current.nextDueInDays).toBe(1);

    act(() => {
      vi.advanceTimersByTime(2 * 60 * 60 * 1000);
    });

    expect(result.current.dueIds.has('two-sum')).toBe(true);
    expect(result.current.walk.doors.map((entry) => entry.itemId)).toEqual(['two-sum']);
  });

  it('reads the canonical log entry for a door still keyed by a legacy alias', () => {
    vi.setSystemTime(new Date(2026, 9, 20, 12, 0));
    // The recall log folds alias ids onto the curated id when it loads.
    recall.log = {
      subsets: [
        { at: new Date(2026, 9, 10, 10, 0).getTime(), grades: ['got', 'got', 'got', 'got'] },
      ],
    };
    const house = buildMemoryRoomWalk([door('imp-26-subsets', 1)]);
    const { result } = renderHook(() => useDueMemoryRoomWalk(house));
    expect(result.current.scheduled).toBe(1);
    expect(result.current.dueIds.has('imp-26-subsets')).toBe(true);
  });
});
