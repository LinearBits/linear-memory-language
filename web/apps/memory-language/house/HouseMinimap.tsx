import { memo, useEffect, useMemo, useRef, type RefObject } from 'react';
import { rovingKeyDown } from '@/lib/utils/rovingFocus';
import { useDrillLog, useRecallLog } from '../rooms/house';
import {
  countWalkedDoors,
  doorCountLabel,
  groupHouse,
  houseWalkedLabel,
  minimapDoorState,
  walkedRoomIds,
  type MinimapDoor,
  type MinimapDoorState,
} from './houseMinimapModel';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';
import type {
  MemoryRoomDoor,
  MemoryRoomWalk,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { NO_WALK_SCOPE, walkScopesEqual, type WalkScope } from './walkScope';

/** Full door marks stay on the current wing; other wings collapse to headings. */
const COLLAPSE_OTHER_WINGS_AT = 48;

/**
 * The house as a spine you can see and click.
 *
 * The pager is a good way to learn the building and a bad way to find your
 * place in it: at door 143 of 381 there is nothing on screen that says which
 * wing you are in, how much of it is left, or how to get back to the floor you
 * half-remember. The map answers all three, and every mark on it is also the
 * way to walk there.
 *
 * Two rules the map must not break:
 *
 *  - A withheld door is DRAWN but never numbered and never clickable. Hiding
 *    it would misdescribe the house; numbering it would hand out an address
 *    that does not exist on this viewer's walk.
 *  - Heading presses SCOPE the pager, they do not filter the map. Pressing the
 *    heading of the scope already running clears it, so the same control both
 *    enters and leaves a wing.
 */
export const HouseMinimap = memo(function HouseMinimap({
  door,
  walk,
  house,
  scope,
  onGo,
  onScope,
}: Readonly<{
  door: MemoryRoomDoor;
  walk: EntitledMemoryRoomWalk;
  house: MemoryRoomWalk;
  scope: WalkScope;
  onGo: (itemId: string) => void;
  onScope: (scope: WalkScope) => void;
}>) {
  // One read of each log for the whole map. Asking per door would run the
  // store's parse ~381 times per render.
  const recall = useRecallLog();
  const drills = useDrillLog();

  const model = useMemo(() => groupHouse(walk.doors, house.doors), [walk.doors, house.doors]);
  const walked = useMemo(() => walkedRoomIds(recall, drills), [recall, drills]);
  const walkedDoors = useMemo(() => countWalkedDoors(model, walked), [model, walked]);

  // Roving tabIndex: exactly one door is in the tab order. The open door is the
  // natural landing spot; the first door this viewer may open is the fallback
  // for the moment before one is chosen.
  const tabbableId = walk.door(door.itemId)?.itemId ?? model.firstOpenId;

  const currentRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    // A ~381-door column scrolls far past the viewport, so walking with the
    // pager has to drag the map along or the mark goes off-screen and the map
    // stops being a map. Optional-called: happy-dom defines scrollIntoView,
    // leaner DOM shims do not.
    currentRef.current?.scrollIntoView?.({ block: 'nearest' });
  }, [door.itemId]);

  const pressScope = (next: WalkScope) => {
    onScope(walkScopesEqual(scope, next) ? NO_WALK_SCOPE : next);
  };
  const collapseOtherWings = model.doors >= COLLAPSE_OTHER_WINGS_AT;

  return (
    <div
      className="mroom-map"
      // The role is load-bearing beyond the semantics: the page's document-level
      // arrow handler stands down inside a listbox, so left/right in the map
      // stops also paging the house behind it. The scope headings live inside
      // the same element for that reason.
      role="listbox"
      aria-label="The house, wing by wing"
      aria-orientation="vertical"
      data-mroom-scroller
      onKeyDown={(event) =>
        // Move-only: activating on focus would open a door on every arrow press,
        // which is the opposite of a map you can look around.
        rovingKeyDown(event, '[role="option"]', { activate: false, orientation: 'vertical' })
      }
    >
      <p className="mroom-map__summary" role="status">
        {houseWalkedLabel(walkedDoors, model.doors, model.doors - model.open)}
      </p>

      {model.wings.map((wing) => {
        const wingScope: WalkScope = { kind: 'course', id: wing.courseId };
        const wingActive = walkScopesEqual(scope, wingScope);
        return (
          <div
            key={wing.courseId}
            className="mroom-map__wing"
            role="group"
            aria-label={`${wing.courseTitle} wing, ${doorCountLabel(wing.open, wing.doors)}`}
          >
            <button
              tabIndex={0}
              type="button"
              className="mroom-map__wing-head"
              aria-pressed={wingActive}
              aria-label={
                wingActive
                  ? `Walk the whole house again, not just ${wing.courseTitle}`
                  : `Walk only the ${wing.courseTitle} wing`
              }
              onClick={() => pressScope(wingScope)}
            >
              <span>{wing.courseTitle}</span>
              <small>{doorCountLabel(wing.open, wing.doors)}</small>
            </button>

            {wing.floors.map((floor) => {
              const floorScope: WalkScope = { kind: 'topic', id: floor.topicId };
              const floorActive = walkScopesEqual(scope, floorScope);
              const showDoors = !collapseOtherWings || wing.courseId === door.courseId;
              return (
                <div
                  key={floor.topicId}
                  className="mroom-map__floor"
                  role="group"
                  aria-label={`${floor.topicTitle} floor, ${doorCountLabel(floor.open, floor.doors.length)}`}
                >
                  <button
                    tabIndex={0}
                    type="button"
                    className="mroom-map__floor-head"
                    title={floor.topicTitle}
                    aria-pressed={floorActive}
                    aria-label={
                      floorActive
                        ? `Walk the whole house again, not just ${floor.topicTitle}`
                        : `Walk only the ${floor.topicTitle} floor`
                    }
                    onClick={() => pressScope(floorScope)}
                  >
                    <span>{floor.topicTitle}</span>
                    <small>{doorCountLabel(floor.open, floor.doors.length)}</small>
                  </button>

                  {/* role="none" keeps the row a layout box only, so the floor
                      group still owns the door marks directly. */}
                  {showDoors ? (
                    <div className="mroom-map__doors" role="none">
                      {floor.doors.map((entry) => (
                        <MinimapDoorMark
                          key={entry.door.roomKey}
                          entry={entry}
                          currentItemId={door.itemId}
                          walked={walked}
                          tabbableId={tabbableId}
                          currentRef={currentRef}
                          onGo={onGo}
                        />
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
});

const MinimapDoorMark = memo(function MinimapDoorMark({
  entry,
  currentItemId,
  walked,
  tabbableId,
  currentRef,
  onGo,
}: {
  entry: MinimapDoor;
  currentItemId: string;
  walked: ReadonlySet<string>;
  tabbableId: string | undefined;
  currentRef: RefObject<HTMLButtonElement | null>;
  onGo: (itemId: string) => void;
}) {
  const state = minimapDoorState(entry, currentItemId, walked);
  const current = state === 'current';
  const locked = state === 'locked';
  const label = doorLabel(entry.door, state);
  return (
    <button
      ref={current ? currentRef : undefined}
      type="button"
      className="mroom-map__door"
      role="option"
      data-state={state}
      aria-selected={current}
      aria-current={current ? 'true' : undefined}
      aria-disabled={locked}
      tabIndex={!locked && entry.door.itemId === tabbableId ? 0 : -1}
      aria-label={label}
      title={label}
      onClick={locked ? undefined : () => onGo(entry.door.itemId)}
    >
      <span aria-hidden="true">{locked ? '·' : entry.door.ordinal}</span>
    </button>
  );
});

/**
 * The mark's whole meaning in one string, for both the tooltip and assistive
 * tech. A locked room is named but not numbered — see the module header.
 */
function doorLabel(door: MemoryRoomDoor, state: MinimapDoorState): string {
  switch (state) {
    case 'locked':
      return `${door.title}, locked — this room is not on your walk`;
    case 'current':
      return `Door ${door.ordinal}, ${door.title}, the room you are in`;
    case 'walked':
      return `Door ${door.ordinal}, ${door.title}, walked`;
    case 'fresh':
      return `Door ${door.ordinal}, ${door.title}, not yet walked`;
  }
}
