/**
 * The house record: what the two learning logs actually say, read as one.
 *
 * Derived, never stored — the same discipline `leitnerQueue` keeps. Recall and
 * drill evidence stays separable here on purpose: they are different probes
 * (a room rebuilt in full versus a narrow, timed prompt) and averaging them
 * into one "accuracy" would invent a number neither log contains. What they
 * genuinely share is *that work happened on a day*, so only the day counts and
 * the walked set pool them.
 *
 * `now` is injected rather than read, because every number below is answered
 * against a local calendar day and a test that cannot choose "today" cannot
 * assert a streak.
 */
import {
  MEMORY_ROOM_HOUSE_SCORE_ID,
  MEMORY_ROOM_LEITNER_INTERVALS_DAYS,
  leitnerStateFor,
  type MemoryRoomDrillScore,
  type MemoryRoomRecallAttempt,
} from '../rooms/house';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';

export type HouseRecord = Readonly<{
  /** Rooms with any evidence at all — a graded recall or a drill result. */
  walked: number;
  /** Rooms this viewer may walk. */
  openDoors: number;
  /** Rooms that exist, entitled or not. */
  houseDoors: number;
  /** Rooms per recall box (strength, not schedule), index 0 = box 1. Always six long. */
  boxes: readonly number[];
  /** Rooms with a box at all — rooms recall has ever fully graded. */
  scheduled: number;
  /** Consecutive local days, counted back from today, with at least one attempt. */
  dayStreak: number;
  /** 'YYYY-MM-DD' (local) -> attempts recorded that day. */
  days: ReadonlyMap<string, number>;
}>;

/** One cell of the heat grid. */
export type HouseRecordDay = { date: string; count: number };

function dayKey(date: Date): string {
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * Local days, not UTC ones. A 9pm session in UTC-5 belongs to the evening the
 * learner had, and a UTC key would file it under tomorrow and break the streak
 * they can see they earned.
 */
function localDayKey(at: number): string {
  return dayKey(new Date(at));
}

function startOfLocalDay(at: number): Date {
  const date = new Date(at);
  date.setHours(0, 0, 0, 0);
  return date;
}

/**
 * The run of days ending today. Today is allowed to be empty without ending
 * the run: a streak the learner could still finish this evening must not read
 * as already broken at breakfast.
 */
function dayStreakFrom(days: ReadonlyMap<string, number>, now: number): number {
  const cursor = startOfLocalDay(now);
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
    cursor.setHours(0, 0, 0, 0);
  }
  return streak;
}

export function houseRecord(input: {
  walk: EntitledMemoryRoomWalk;
  recallLog: Readonly<Record<string, readonly MemoryRoomRecallAttempt[]>>;
  drillLog: Readonly<Record<string, readonly MemoryRoomDrillScore[]>>;
  now: number;
}): HouseRecord {
  const { walk, recallLog, drillLog, now } = input;
  const walked = new Set<string>();
  const days = new Map<string, number>();
  const boxes = MEMORY_ROOM_LEITNER_INTERVALS_DAYS.map(() => 0);
  let scheduled = 0;

  const bump = (at: number) => {
    if (!Number.isFinite(at)) return;
    const key = localDayKey(at);
    days.set(key, (days.get(key) ?? 0) + 1);
  };

  for (const [itemId, attempts] of Object.entries(recallLog)) {
    if (!attempts.length || itemId === MEMORY_ROOM_HOUSE_SCORE_ID) continue;
    walked.add(itemId);
    for (const attempt of attempts) bump(attempt.at);
    // Boxes come from recall alone. A drill is a narrower probe and does not
    // reschedule anything (see `drillScores`), so counting it here would put
    // rooms in boxes the due queue would never agree with.
    const state = leitnerStateFor(attempts);
    if (!state) continue;
    scheduled += 1;
    boxes[state.box - 1] = (boxes[state.box - 1] ?? 0) + 1;
  }

  for (const [itemId, scores] of Object.entries(drillLog)) {
    // The reserved house id is a sweep's summary, not a room — and a blitz
    // already files one row per room it swept, so counting the summary too
    // would double-count the same evening's work.
    if (!scores.length || itemId === MEMORY_ROOM_HOUSE_SCORE_ID) continue;
    walked.add(itemId);
    for (const score of scores) bump(score.at);
  }

  return {
    walked: walked.size,
    openDoors: walk.doors.length,
    houseDoors: walk.total,
    boxes,
    scheduled,
    dayStreak: dayStreakFrom(days, now),
    days,
  };
}

/**
 * The last `weeks` calendar weeks as columns of seven, Sunday first, with the
 * week containing `now` last. Whole weeks rather than a rolling window of days
 * so every row of the rendered grid is one weekday — the shape that makes a
 * weekend-only habit visible at a glance.
 */
export function recordWeeks(
  days: ReadonlyMap<string, number>,
  weeks: number,
  now: number,
): readonly (readonly HouseRecordDay[])[] {
  const columns = Number.isFinite(weeks) ? Math.floor(weeks) : 0;
  if (columns <= 0) return [];
  const cursor = startOfLocalDay(now);
  cursor.setDate(cursor.getDate() - cursor.getDay() - (columns - 1) * 7);

  const grid: HouseRecordDay[][] = [];
  for (let week = 0; week < columns; week += 1) {
    const column: HouseRecordDay[] = [];
    for (let weekday = 0; weekday < 7; weekday += 1) {
      // Re-flatten to local midnight each step: a DST switch can land the
      // rolled date on 23:00 the day before, which would emit a key twice.
      cursor.setHours(0, 0, 0, 0);
      const date = dayKey(cursor);
      column.push({ date, count: days.get(date) ?? 0 });
      cursor.setDate(cursor.getDate() + 1);
    }
    grid.push(column);
  }
  return grid;
}
