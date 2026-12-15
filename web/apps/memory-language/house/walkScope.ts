/**
 * The slice of the house the pager currently walks.
 *
 * The house is one loop of ~381 doors in route order, and that order is the
 * point (grammar §5b: you walk to a room, you do not search for it). But a loop
 * that long has one failure mode — a learner who wants "just the graph floor"
 * either walks past forty doors or stops walking. A scope narrows the LOOP
 * without reordering it: the same hallway, fewer doors, still in house order.
 *
 * Scoping is deliberately NOT entitlement. A scoped walk is composed over the
 * entitled walk, never in place of it — see `useScopedMemoryRoomWalk` for why
 * that layering is load-bearing.
 */
import type { WalkScope } from '@/lib/navigation/memoryRoomsRoute';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

export type { WalkScope };

export const NO_WALK_SCOPE: WalkScope = { kind: 'none' };

/** Does this door fall inside the scope? */
export function doorInScope(door: MemoryRoomDoor, scope: WalkScope): boolean {
  switch (scope.kind) {
    case 'course':
      return door.courseId === scope.id;
    case 'topic':
      return door.topicId === scope.id;
    case 'difficulty':
      // Difficulty is free text on the catalog item and is absent on some
      // rooms; a missing difficulty is not "Easy", it is simply out of every
      // difficulty scope.
      return (door.difficulty ?? '').toLowerCase() === scope.id.toLowerCase();
    case 'none':
      return true;
  }
}

/**
 * What to call the scope in the pager and on the chip.
 *
 * Titles come from the doors rather than the scope, because an id is not a
 * name and the walk is the only thing that knows both.
 */
export function walkScopeLabel(scope: WalkScope, doors: readonly MemoryRoomDoor[]): string {
  const first = doors[0];
  switch (scope.kind) {
    case 'course':
      return first?.courseTitle ?? scope.id;
    case 'topic':
      return first?.topicTitle ?? scope.id;
    case 'difficulty':
      return first?.difficulty ?? scope.id;
    case 'none':
      return 'The whole house';
  }
}

export function walkScopesEqual(a: WalkScope, b: WalkScope): boolean {
  if (a.kind !== b.kind) return false;
  return a.kind === 'none' || b.kind === 'none' || a.id === b.id;
}
