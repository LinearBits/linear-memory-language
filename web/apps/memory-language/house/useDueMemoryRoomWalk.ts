/**
 * The walk, narrowed to the rooms whose FSRS review is due.
 *
 * Composed over the entitled walk the same way that one composes over the
 * house: filter the doors, rebuild. That layering is load-bearing — a room the
 * viewer can no longer open (a lapsed plan) drops out of the queue with the
 * door, so the chip never counts a review the page could not serve.
 *
 * A room's schedule is its item's FSRS card, the one the "Review N due" run
 * walks: a fully graded recall reviews it (see `recallReview`), and so does the
 * problem's own review, so the house and the review queue count the same cards.
 * A room whose item has no card is not scheduled: an unvisited house is not 381
 * overdue reviews, it is a house.
 */
import { useEffect, useMemo, useState } from 'react';
import { canonicalItemId } from '@/lib/content/itemAliases';
import { localDaysBetween, useMemoryRoomReviewCards } from '../rooms/house';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
  type MemoryRoomWalk,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Milliseconds until the queue must be re-read: when the nearest coming review
 * falls due, or a second past local midnight (the day count), whichever is first.
 * A timer that fires on the boundary itself can still read the old day.
 */
function msUntilNextChange(comingAt: number | null, now: number): number {
  const today = new Date(now);
  const midnight = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1).getTime();
  const at = Math.min(midnight + 1_000, comingAt ?? Infinity);
  return Math.min(DAY_MS, Math.max(1, at - now + 1));
}

export type DueMemoryRoomWalk = Readonly<{
  /** The due rooms as a walk of their own, in house order. */
  walk: MemoryRoomWalk;
  /** Item ids of the doors due now. */
  dueIds: ReadonlySet<string>;
  /** Rooms whose item has an FSRS card. */
  scheduled: number;
  /** Local days until the nearest coming review (0: later today), when one is scheduled ahead. */
  nextDueInDays: number | null;
  /**
   * The first due door past this one in house order, wrapping — the door the
   * queue steps to once the open room is graded off it. Doors returned are the
   * source walk's own objects, so their ordinals are house addresses.
   */
  nextDueAfter: (itemId: string | null | undefined) => MemoryRoomDoor | undefined;
}>;

export function useDueMemoryRoomWalk(house: MemoryRoomWalk): DueMemoryRoomWalk {
  const cards = useMemoryRoomReviewCards();
  // Keyed on the cards and the walk alone, a page left open kept a review that
  // fell due off the queue until the next grade happened to change the deck.
  const [tick, setTick] = useState(0);

  const queue = useMemo(() => {
    void tick;
    const now = Date.now();
    const dueDoors: MemoryRoomDoor[] = [];
    const dueIds = new Set<string>();
    let scheduled = 0;
    let comingAt: number | null = null;

    for (const door of house.doors) {
      // Cards are keyed by canonical id; a door may still carry an alias.
      const card = cards[canonicalItemId(door.itemId)] ?? cards[door.itemId];
      if (!card || !Number.isFinite(card.due)) continue;
      scheduled += 1;
      if (card.due <= now) {
        dueDoors.push(door);
        dueIds.add(door.itemId);
      } else if (comingAt === null || card.due < comingAt) {
        comingAt = card.due;
      }
    }
    const nextDueInDays = comingAt === null ? null : localDaysBetween(now, comingAt);

    const nextDueAfter = (itemId: string | null | undefined) => {
      if (!dueDoors.length) return undefined;
      const from = (itemId ? house.door(itemId)?.ordinal : undefined) ?? 0;
      return dueDoors.find((candidate) => candidate.ordinal > from) ?? dueDoors[0];
    };

    return {
      comingAt,
      walk: buildMemoryRoomWalk(dueDoors),
      dueIds,
      scheduled,
      nextDueInDays,
      nextDueAfter,
    };
  }, [house, cards, tick]);

  useEffect(() => {
    const timer = setTimeout(
      () => setTick((value) => value + 1),
      msUntilNextChange(queue.comingAt, Date.now()),
    );
    return () => clearTimeout(timer);
  }, [queue]);
  return queue;
}
