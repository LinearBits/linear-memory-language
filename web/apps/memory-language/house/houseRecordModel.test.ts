import { describe, expect, it } from 'vitest';
import type { MemoryRoomDrillScore } from '../rooms/house';
import { MEMORY_ROOM_HOUSE_SCORE_ID } from '../rooms/house';
import type { MemoryRoomRecallAttempt } from '../rooms/house';
import { houseRecord, recordWeeks } from './houseRecordModel';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';

const DAY_MS = 24 * 60 * 60 * 1000;

/** Local noon, so a day step can never straddle a midnight or a DST edge. */
function daysAgo(now: number, days: number): number {
  const date = new Date(now);
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - days);
  return date.getTime();
}

function door(itemId: string, ordinal: number): MemoryRoomDoor {
  return {
    itemId,
    pluginId: undefined,
    title: itemId,
    difficulty: 'Medium',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'searching',
    topicTitle: 'Searching',
    ordinal,
    roomKey: itemId,
  };
}

function walkOf(open: number, total: number): EntitledMemoryRoomWalk {
  const doors = Array.from({ length: open }, (_, index) => door(`room-${index + 1}`, index + 1));
  return {
    ...buildMemoryRoomWalk(doors),
    total,
    withheld: total - open,
    freeAccountRooms: open,
    freeAccountDoors: doors,
    limit: total > open ? 'plan' : 'none',
  };
}

function clean(at: number): MemoryRoomRecallAttempt {
  return { at, grades: ['got', 'got', 'got', 'got'] };
}

function missed(at: number): MemoryRoomRecallAttempt {
  return { at, grades: ['got', 'missed', 'got', 'got'] };
}

function drill(at: number): MemoryRoomDrillScore {
  return { at, kind: 'dots', score: 0.8, rounds: 4 };
}

const NOW = new Date(2026, 7, 26, 9, 30).getTime();

describe('houseRecord', () => {
  it('reports the three coverage numbers from the walk, never a ratio of them', () => {
    // The lapsed-Pro case: more rooms have evidence than doors now open. The
    // panel must be able to say "41 walked / 24 open / 381 in the house"
    // without pretending 41 of 24 is a fraction.
    const record = houseRecord({
      walk: walkOf(2, 10),
      recallLog: { 'room-1': [clean(daysAgo(NOW, 1))], gone: [clean(daysAgo(NOW, 2))] },
      drillLog: { 'also-gone': [drill(daysAgo(NOW, 3))] },
      now: NOW,
    });

    expect(record.walked).toBe(3);
    expect(record.openDoors).toBe(2);
    expect(record.houseDoors).toBe(10);
  });

  it('counts a room walked on drill evidence alone', () => {
    const record = houseRecord({
      walk: walkOf(3, 3),
      recallLog: {},
      drillLog: { 'room-2': [drill(daysAgo(NOW, 1))] },
      now: NOW,
    });

    expect(record.walked).toBe(1);
    // A drill is not a graded recall, so it schedules nothing.
    expect(record.scheduled).toBe(0);
    expect(record.boxes).toEqual([0, 0, 0, 0, 0, 0]);
  });

  it('does not count an unwalked room as a failure, only as an unopened door', () => {
    const record = houseRecord({
      walk: walkOf(4, 4),
      recallLog: {},
      drillLog: {},
      now: NOW,
    });

    expect(record.walked).toBe(0);
    expect(record.scheduled).toBe(0);
    expect(record.days.size).toBe(0);
    expect(record.dayStreak).toBe(0);
  });

  it('reads Leitner boxes off the recall log without deriving a schedule of its own', () => {
    const record = houseRecord({
      walk: walkOf(3, 3),
      // Two clean attempts climb to box 3; one clean then a miss holds box 1.
      recallLog: {
        'room-1': [clean(daysAgo(NOW, 6)), clean(daysAgo(NOW, 2))],
        'room-2': [clean(daysAgo(NOW, 6)), missed(daysAgo(NOW, 2))],
        'room-3': [{ at: daysAgo(NOW, 1), grades: ['got', null, null, null] }],
      },
      drillLog: {},
      now: NOW,
    });

    expect(record.boxes).toEqual([1, 0, 1, 0, 0, 0]);
    // room-3 is walked but half-graded: evidence, not a schedule.
    expect(record.scheduled).toBe(2);
    expect(record.walked).toBe(3);
  });

  it('keeps a whole-house sweep out of the room counts and off the day tally', () => {
    // Blitz already files one row per room swept; the reserved house row is a
    // summary of those same prompts.
    const record = houseRecord({
      walk: walkOf(2, 2),
      recallLog: {},
      drillLog: {
        'room-1': [drill(daysAgo(NOW, 0))],
        [MEMORY_ROOM_HOUSE_SCORE_ID]: [
          { at: daysAgo(NOW, 0), kind: 'blitz', score: 0.5, rounds: 8 },
        ],
      },
      now: NOW,
    });

    expect(record.walked).toBe(1);
    expect([...record.days.values()]).toEqual([1]);
  });

  it('tallies attempts per local day across both logs', () => {
    const record = houseRecord({
      walk: walkOf(2, 2),
      recallLog: { 'room-1': [clean(daysAgo(NOW, 1)), clean(daysAgo(NOW, 1))] },
      drillLog: { 'room-2': [drill(daysAgo(NOW, 1)), drill(daysAgo(NOW, 4))] },
      now: NOW,
    });

    expect(record.days.get('2026-08-25')).toBe(3);
    expect(record.days.get('2026-08-22')).toBe(1);
    expect(record.days.size).toBe(2);
  });

  it('counts the streak back from today', () => {
    const record = houseRecord({
      walk: walkOf(1, 1),
      recallLog: {
        'room-1': [clean(daysAgo(NOW, 0)), clean(daysAgo(NOW, 1)), clean(daysAgo(NOW, 2))],
      },
      drillLog: {},
      now: NOW,
    });

    expect(record.dayStreak).toBe(3);
  });

  it('lets an unfinished today stand on yesterday rather than breaking the streak', () => {
    const record = houseRecord({
      walk: walkOf(1, 1),
      recallLog: { 'room-1': [clean(daysAgo(NOW, 1)), clean(daysAgo(NOW, 2))] },
      drillLog: {},
      now: NOW,
    });

    expect(record.dayStreak).toBe(2);
  });

  it('breaks the streak on a genuine gap', () => {
    const record = houseRecord({
      walk: walkOf(1, 1),
      recallLog: { 'room-1': [clean(daysAgo(NOW, 1)), clean(daysAgo(NOW, 3))] },
      drillLog: {},
      now: NOW,
    });

    expect(record.dayStreak).toBe(1);
  });

  it('ignores an attempt whose timestamp is not a real time', () => {
    const record = houseRecord({
      walk: walkOf(1, 1),
      recallLog: { 'room-1': [{ at: Number.NaN, grades: ['got', 'got', 'got', 'got'] }] },
      drillLog: {},
      now: NOW,
    });

    expect(record.days.size).toBe(0);
    expect(record.walked).toBe(1);
  });
});

describe('recordWeeks', () => {
  it('returns columns of seven, Sunday first, ending in the week that holds now', () => {
    const grid = recordWeeks(new Map(), 4, NOW);

    expect(grid).toHaveLength(4);
    for (const column of grid) expect(column).toHaveLength(7);
    // 2026-08-26 is a Wednesday, so its week opens on Sunday the 23rd.
    expect(grid[3]![0]!.date).toBe('2026-08-23');
    expect(grid[3]![6]!.date).toBe('2026-08-29');
    expect(grid[0]![0]!.date).toBe('2026-08-02');
  });

  it('walks consecutive days with no repeats or holes', () => {
    const grid = recordWeeks(new Map(), 20, NOW);
    const flat = grid.flat().map((cell) => cell.date);

    expect(new Set(flat).size).toBe(flat.length);
    for (let index = 1; index < flat.length; index += 1) {
      const gap =
        Date.parse(`${flat[index]!}T12:00:00`) - Date.parse(`${flat[index - 1]!}T12:00:00`);
      expect(Math.round(gap / DAY_MS)).toBe(1);
    }
  });

  it('carries each day its own count and zero for the rest', () => {
    const days = new Map([
      ['2026-08-25', 4],
      ['2026-08-24', 1],
    ]);
    const grid = recordWeeks(days, 2, NOW);
    const last = grid[1]!;

    expect(last[1]).toEqual({ date: '2026-08-24', count: 1 });
    expect(last[2]).toEqual({ date: '2026-08-25', count: 4 });
    expect(last[3]).toEqual({ date: '2026-08-26', count: 0 });
  });

  it('returns nothing for a non-positive or unusable week count', () => {
    expect(recordWeeks(new Map(), 0, NOW)).toEqual([]);
    expect(recordWeeks(new Map(), -3, NOW)).toEqual([]);
    expect(recordWeeks(new Map(), Number.NaN, NOW)).toEqual([]);
  });
});
