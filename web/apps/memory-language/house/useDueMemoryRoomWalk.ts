/**
 * The walk, narrowed to the rooms whose Leitner box says "today".
 *
 * Composed over the entitled walk the same way that one composes over the
 * house: filter the doors, rebuild. That layering is load-bearing — a room the
 * viewer can no longer open (a lapsed plan) drops out of the queue with the
 * door, so the chip never counts a review the page could not serve.
 *
 * The queue only ever holds rooms recall has fully graded at least once: an
 * unvisited house is not 381 overdue reviews, it is a house. Dueness is read
 * from the recall log at render time (see `leitnerQueue`) — nothing extra is
 * stored, and grading a room reschedules it in the same breath.
 */
import { useEffect, useMemo, useState } from 'react';
import { canonicalItemId } from '@/lib/content/itemAliases';
import { leitnerDaysUntilDue, leitnerStateFor, useRecallLog } from '../rooms/house';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
  type MemoryRoomWalk,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

/**
 * The learner's local calendar day, re-read just past each local midnight. The
 * boxes are day-granular (see `leitnerDaysUntilDue`), so this is the only clock
 * the queue needs — a per-minute tick would re-render the house for nothing.
 */
function useLocalDay(): string {
  const [day, setDay] = useState(() => new Date().toDateString());
  useEffect(() => {
    const now = new Date();
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime();
    // A second past midnight: a timer that fires on the boundary itself can
    // still read the old day, and an unchanged day would never re-arm it.
    const timer = setTimeout(
      () => setDay(new Date().toDateString()),
      Math.max(1, nextMidnight - now.getTime() + 1_000),
    );
    return () => clearTimeout(timer);
  }, [day]);
  return day;
}

export type DueMemoryRoomWalk = Readonly<{
  /** The due rooms as a walk of their own, in house order. */
  walk: MemoryRoomWalk;
  /** Item ids of the doors due today. */
  dueIds: ReadonlySet<string>;
  /** Rooms with a box at all — rooms recall has ever fully graded. */
  scheduled: number;
  /** Days until the nearest coming review, when one is scheduled ahead. */
  nextDueInDays: number | null;
  /**
   * The first due door past this one in house order, wrapping — the door the
   * queue steps to once the open room is graded off it. Doors returned are the
   * source walk's own objects, so their ordinals are house addresses.
   */
  nextDueAfter: (itemId: string | null | undefined) => MemoryRoomDoor | undefined;
}>;

export function useDueMemoryRoomWalk(house: MemoryRoomWalk): DueMemoryRoomWalk {
  const log = useRecallLog();
  // Keyed on the log and the walk alone, a page left open across midnight kept
  // yesterday's queue — today's due rooms missing, the due count at zero —
  // until the next grade happened to change the log.
  const today = useLocalDay();

  return useMemo(() => {
    void today;
    const now = Date.now();
    const dueDoors: MemoryRoomDoor[] = [];
    const dueIds = new Set<string>();
    let scheduled = 0;
    let nextDueInDays: number | null = null;

    for (const door of house.doors) {
      // The log is keyed by canonical id; a door may still carry an alias.
      const state = leitnerStateFor(log[canonicalItemId(door.itemId)] ?? []);
      if (!state) continue;
      scheduled += 1;
      const inDays = leitnerDaysUntilDue(state, now);
      if (inDays <= 0) {
        dueDoors.push(door);
        dueIds.add(door.itemId);
      } else if (nextDueInDays === null || inDays < nextDueInDays) {
        nextDueInDays = inDays;
      }
    }

    const nextDueAfter = (itemId: string | null | undefined) => {
      if (!dueDoors.length) return undefined;
      const from = (itemId ? house.door(itemId)?.ordinal : undefined) ?? 0;
      return dueDoors.find((candidate) => candidate.ordinal > from) ?? dueDoors[0];
    };

    return {
      walk: buildMemoryRoomWalk(dueDoors),
      dueIds,
      scheduled,
      nextDueInDays,
      nextDueAfter,
    };
  }, [house, log, today]);
}
