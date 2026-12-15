import { ROOM_WIDTH, type DoorSpec } from './roomArt';
import { containsPoint, type Point, type Rect } from './roomEngine';
import { getRoomDoorLayout } from './roomVisualContracts';

export const crossedDoorPortal = (door: DoorSpec, previous: Point, next: Point) => {
  const plane =
    door.side === 'left'
      ? door.trigger.x + door.trigger.width * 0.62
      : door.trigger.x + door.trigger.width * 0.38;
  const crossedOutward =
    door.side === 'left'
      ? previous.x >= plane && next.x < plane
      : previous.x <= plane && next.x > plane;
  if (!crossedOutward) return false;
  const amount = (plane - previous.x) / (next.x - previous.x);
  const crossingY = previous.y + (next.y - previous.y) * amount;
  return crossingY >= door.trigger.y && crossingY <= door.trigger.y + door.trigger.height;
};

/** The exit door whose painted doorway holds the point; the floor beside it is still floor. */
export const hitTestRoomDoor = (doors: readonly DoorSpec[], point: Point): DoorSpec | null =>
  doors.find((door) => containsPoint(getRoomDoorLayout(door.side, ROOM_WIDTH).silhouette, point)) ??
  null;

/**
 * Where a walker of `radius` stands to leave through the door: against its wall,
 * level with the threshold. A click route stops short of the wall, so it never
 * crosses the door's portal on its own.
 */
export const roomDoorApproach = (door: DoorSpec, walkable: Rect, radius: number): Point => ({
  x: door.side === 'left' ? walkable.x + radius : walkable.x + walkable.width - radius,
  y: door.trigger.y + door.trigger.height / 2,
});
