import { describe, expect, it } from 'vitest';
import {
  canStand,
  createViewTransform,
  findPath,
  isWalkableSegment,
  moveWithCollisions,
  normalizeMovement,
  roomToScreen,
  screenToRoom,
  type Rect,
} from './roomEngine';

const bounds: Rect = { x: 0, y: 0, width: 1280, height: 720 };

describe('room engine', () => {
  it('normalizes diagonal movement without accelerating', () => {
    const movement = normalizeMovement(1, 1);
    expect(Math.hypot(movement.x, movement.y)).toBeCloseTo(1, 6);
  });

  it('slides along furniture instead of crossing its collision footprint', () => {
    const obstacle = { x: 200, y: 200, width: 120, height: 120 };
    const moved = moveWithCollisions({ x: 160, y: 240 }, { x: 80, y: 42 }, 20, bounds, [obstacle]);
    expect(moved.x).toBeCloseTo(180, 2);
    expect(moved.y).toBeCloseTo(282, 2);
    expect(canStand(moved, 20, bounds, [obstacle])).toBe(true);
  });

  it('cannot tunnel through a one-pixel furniture edge', () => {
    const thinObstacle = { x: 300, y: 0, width: 1, height: 300 };
    const moved = moveWithCollisions(
      { x: 100, y: 150 },
      { x: 400, y: 0 },
      12,
      { x: 0, y: 0, width: 600, height: 300 },
      [thinObstacle],
    );
    expect(moved.x).toBeCloseTo(288, 2);
    expect(moved.y).toBe(150);
    expect(
      isWalkableSegment({ x: 100, y: 150 }, { x: 500, y: 150 }, 12, bounds, [thinObstacle]),
    ).toBe(false);
  });

  it('stays consistent when a colliding movement is partitioned across frames', () => {
    const localBounds = { x: 0, y: 0, width: 600, height: 600 };
    const obstacle = { x: 200, y: 100, width: 90, height: 400 };
    const start = { x: 150, y: 180 };
    const singleFrame = moveWithCollisions(start, { x: 120, y: 90 }, 18, localBounds, [obstacle]);
    let partitioned = start;
    for (let frame = 0; frame < 12; frame += 1) {
      partitioned = moveWithCollisions(partitioned, { x: 10, y: 7.5 }, 18, localBounds, [obstacle]);
    }
    expect(singleFrame.x).toBeCloseTo(partitioned.x, 1);
    expect(singleFrame.y).toBeCloseTo(partitioned.y, 1);
  });

  it('round-trips pointer coordinates under cover scaling and camera panning', () => {
    const transform = createViewTransform(390, 844, 1280, 720, { x: 980, y: 510 });
    const roomPoint = { x: 990, y: 522 };
    const screenPoint = roomToScreen(roomPoint, transform);
    const recovered = screenToRoom(screenPoint, transform);
    expect(recovered.x).toBeCloseTo(roomPoint.x, 6);
    expect(recovered.y).toBeCloseTo(roomPoint.y, 6);
    expect(transform.scale).toBeGreaterThan(1);
  });

  it('routes around furniture and leaves every waypoint walkable', () => {
    const furniture = { x: 500, y: 150, width: 260, height: 410 };
    const route = findPath({ x: 180, y: 360 }, { x: 1080, y: 360 }, 22, bounds, [furniture], 36);
    expect(route.length).toBeGreaterThan(1);
    expect(route.every((point) => canStand(point, 22, bounds, [furniture]))).toBe(true);
    expect(route.at(-1)).toMatchObject({ x: 1080, y: 360 });
    let anchor = { x: 180, y: 360 };
    for (const waypoint of route) {
      expect(isWalkableSegment(anchor, waypoint, 22, bounds, [furniture])).toBe(true);
      anchor = waypoint;
    }
  });

  it('rejects blocked destinations instead of walking forever at the obstacle edge', () => {
    const furniture = { x: 500, y: 150, width: 260, height: 410 };
    expect(findPath({ x: 180, y: 360 }, { x: 620, y: 360 }, 22, bounds, [furniture])).toEqual([]);
  });

  it('validates route edges against thin walls and uses a boundary opening', () => {
    const localBounds = { x: 0, y: 0, width: 260, height: 180 };
    const sealedWall = { x: 128, y: 0, width: 2, height: 180 };
    expect(
      findPath({ x: 20, y: 20 }, { x: 240, y: 20 }, 10, localBounds, [sealedWall], 40),
    ).toEqual([]);

    const wallWithBoundaryOpening = { ...sealedWall, height: 130 };
    const route = findPath(
      { x: 20, y: 20 },
      { x: 240, y: 20 },
      10,
      localBounds,
      [wallWithBoundaryOpening],
      40,
    );
    expect(route.length).toBeGreaterThan(1);
    expect(route.some((point) => point.y >= 140)).toBe(true);
    let anchor = { x: 20, y: 20 };
    for (const waypoint of route) {
      expect(isWalkableSegment(anchor, waypoint, 10, localBounds, [wallWithBoundaryOpening])).toBe(
        true,
      );
      anchor = waypoint;
    }
  });
});
