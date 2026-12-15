import { describe, expect, it } from 'vitest';
import { PALACES } from '../palaces';
import { resolveRoomArt, roomObstacles } from './roomArt';
import { hitTestRoomDoor, roomDoorApproach } from './roomDoors';
import { canStand, findPath } from './roomEngine';

const RADIUS = 24;

describe('room exit doors', () => {
  it('finds the door under a click on its doorway and nowhere else', () => {
    const art = resolveRoomArt(PALACES[0]!, 0);
    const door = art.doors[0]!;
    const { trigger } = door;
    const threshold = { x: trigger.x + trigger.width / 2, y: trigger.y + trigger.height / 2 };
    const left = door.side === 'left';
    expect(hitTestRoomDoor(art.doors, threshold)).toBe(door);
    expect(hitTestRoomDoor(art.doors, { x: left ? 20 : 1260, y: 400 })).toBe(door);
    expect(hitTestRoomDoor(art.doors, { x: left ? 110 : 1170, y: threshold.y })).toBeNull();
    expect(hitTestRoomDoor(art.doors, art.spawn)).toBeNull();
  });

  it('gives every room a reachable place to stand at its exit', () => {
    for (const palace of PALACES) {
      palace.rooms.forEach((room, roomIndex) => {
        const art = resolveRoomArt(palace, roomIndex);
        const obstacles = roomObstacles(art);
        for (const door of art.doors) {
          const approach = roomDoorApproach(door, art.walkable, RADIUS);
          const label = `${palace.id}/${room.id}/${door.id}`;
          expect(canStand(approach, RADIUS, art.walkable, obstacles), label).toBe(true);
          expect(
            findPath(art.spawn, approach, RADIUS, art.walkable, obstacles).length,
            label,
          ).toBeGreaterThan(0);
        }
      });
    }
  });
});
