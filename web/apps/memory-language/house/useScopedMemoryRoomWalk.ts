/**
 * The entitled walk, narrowed to one wing, one floor, or one difficulty.
 *
 * Composed OVER the entitled walk the same way the due queue is, and for the
 * same reason: a room the viewer cannot open must not reappear because they
 * scoped to its floor. Narrowing an already-narrowed walk keeps one rule —
 * a door is walkable if the viewer may open it AND it is in scope — instead of
 * two policies that can disagree.
 *
 * `buildMemoryRoomWalk` re-stamps ordinals, which is the whole reason this
 * returns a built walk rather than a filtered `doors` array: `step()` indexes
 * by ordinal, so a scoped walk carrying house ordinals would page to the wrong
 * door and read "door 143 of 12".
 *
 * The entitlement counts (`total`, `withheld`, `freeAccountRooms`,
 * `freeAccountDoors`, `limit`) are carried through UNCHANGED. They describe
 * the house and this viewer, not the slice on screen; recomputing them per
 * scope would make the limit notice claim the scope was the paywall.
 */
import { useMemo } from 'react';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';
import { buildMemoryRoomWalk } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import type { WalkScope } from '@/lib/navigation/memoryRoomsRoute';
import { doorInScope } from './walkScope';

export function useScopedMemoryRoomWalk(
  walk: EntitledMemoryRoomWalk,
  scope: WalkScope,
): EntitledMemoryRoomWalk {
  return useMemo(() => {
    if (scope.kind === 'none') return walk;
    const doors = walk.doors.filter((door) => doorInScope(door, scope));
    // An empty scope is a dead pager. Degrade to the whole walk rather than
    // stranding the learner: the scope chip reports the miss, the walk still
    // works. (Reachable by hand-editing the hash, and by a scope whose rooms
    // are all withheld from this viewer.)
    if (!doors.length) return walk;
    return {
      ...buildMemoryRoomWalk(doors),
      total: walk.total,
      withheld: walk.withheld,
      freeAccountRooms: walk.freeAccountRooms,
      freeAccountDoors: walk.freeAccountDoors,
      limit: walk.limit,
    };
  }, [scope, walk]);
}
