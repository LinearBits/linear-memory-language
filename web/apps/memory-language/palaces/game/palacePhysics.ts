import type { MutableRefObject } from 'react';
import {
  getHallwayTargets,
  hallwayTargetEntered,
  hitTestHallwayTarget,
  nearestHallwayTarget,
  type HallwayTarget,
  type resolveHallwayArt,
} from './hallwayArt';
import type { PalaceDestination } from './palaceNavigation';
import type { DoorSpec, Facing, resolveRoomArt, SceneVisual } from './roomArt';
import {
  canStand,
  clamp,
  distance,
  findPath,
  moveWithCollisions,
  normalizeMovement,
  type Point,
  type Rect,
  type ViewTransform,
} from './roomEngine';
import { crossedDoorPortal, hitTestRoomDoor, roomDoorApproach } from './roomDoors';
import type { AssetMap } from './roomRenderer';

export type ResolvedRoomArt = ReturnType<typeof resolveRoomArt>;
export type ResolvedHallwayArt = ReturnType<typeof resolveHallwayArt>;

export type CanvasMetrics = { width: number; height: number; dpr: number };
export type RoomTransition = {
  direction: 'left' | 'right' | 'previous' | 'next';
  destination: PalaceDestination;
  targetName: string;
  kicker: string;
};

export const PLAYER_RADIUS = 24;
export const PLAYER_SPEED = 272;
export const PLAYER_ACCELERATION = 13;
export const PLAYER_DECELERATION = 18;
export const FOLLOWER_RADIUS = 15;
export const FOLLOWER_DISTANCE = 96;
export const FOLLOWER_MAX_SPEED = 318;
export const TRAIL_SAMPLE_DISTANCE = 9;
export const CAMERA_EASE = 8;

export const followerOffsetForFacing = (facing: Facing): Point => {
  if (facing === 'right') return { x: -92, y: 30 };
  if (facing === 'left') return { x: 92, y: 30 };
  if (facing === 'up') return { x: -34, y: 104 };
  return { x: -34, y: -104 };
};

export const followerSpawnForFacing = (
  player: Point,
  facing: Facing,
  bounds: Rect,
  obstacles: readonly Rect[],
) => {
  const preferred = followerOffsetForFacing(facing);
  const offsets = [
    preferred,
    { x: -preferred.x, y: preferred.y },
    { x: preferred.x, y: -preferred.y },
    { x: -preferred.x, y: -preferred.y },
  ];
  for (const offset of offsets) {
    const candidate = {
      x: clamp(
        player.x + offset.x,
        bounds.x + FOLLOWER_RADIUS,
        bounds.x + bounds.width - FOLLOWER_RADIUS,
      ),
      y: clamp(
        player.y + offset.y,
        bounds.y + FOLLOWER_RADIUS,
        bounds.y + bounds.height - FOLLOWER_RADIUS,
      ),
    };
    if (canStand(candidate, FOLLOWER_RADIUS, bounds, obstacles)) return candidate;
  }
  return { ...player };
};

export const pointBehindOnTrail = (
  trail: readonly Point[],
  player: Point,
  facing: Facing,
): Point => {
  let remaining = FOLLOWER_DISTANCE;
  let cursor = player;
  for (let index = trail.length - 1; index >= 0; index -= 1) {
    const previous = trail[index]!;
    const segmentLength = distance(cursor, previous);
    if (segmentLength >= remaining && segmentLength > 0) {
      const amount = remaining / segmentLength;
      return {
        x: cursor.x + (previous.x - cursor.x) * amount,
        y: cursor.y + (previous.y - cursor.y) * amount,
      };
    }
    remaining -= segmentLength;
    cursor = previous;
  }
  const offset = followerOffsetForFacing(facing);
  return trail[0] ?? { x: player.x + offset.x, y: player.y + offset.y };
};

export const moveWithStableCollisions = (
  point: Point,
  delta: Point,
  radius: number,
  bounds: Rect,
  obstacles: readonly Rect[],
) => {
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(delta.x), Math.abs(delta.y)) / 6));
  const step = { x: delta.x / steps, y: delta.y / steps };
  let next = { ...point };
  for (let index = 0; index < steps; index += 1) {
    if (Math.abs(step.y) > Math.abs(step.x)) {
      next = moveWithCollisions(next, { x: 0, y: step.y }, radius, bounds, obstacles);
      next = moveWithCollisions(next, { x: step.x, y: 0 }, radius, bounds, obstacles);
    } else {
      next = moveWithCollisions(next, step, radius, bounds, obstacles);
    }
  }
  return next;
};

export const isEditableTarget = (target: EventTarget | null) => {
  const element = target instanceof HTMLElement ? target : null;
  return Boolean(element?.closest("input, textarea, select, button, a, [contenteditable='true']"));
};

export const facingForMovement = (movement: Point, previous: Facing): Facing => {
  if (Math.abs(movement.x) < 0.04 && Math.abs(movement.y) < 0.04) return previous;
  if (Math.abs(movement.x) > Math.abs(movement.y)) {
    return movement.x < 0 ? 'left' : 'right';
  }
  return movement.y < 0 ? 'up' : 'down';
};

export type PointerWaypointResult =
  | { kind: 'hall-target'; target: HallwayTarget }
  | { kind: 'open-scene'; scene: SceneVisual }
  | { kind: 'route'; route: Point[]; announcement: string; exitDoor?: DoorSpec };

/** Computes the click/tap path or immediate interaction target inside a hallway or room. */
export function resolvePointerWaypoint({
  roomPoint,
  player,
  walkable,
  obstacles,
  hallwayArt,
  roomArt,
}: {
  roomPoint: Point;
  player: Point;
  walkable: Rect;
  obstacles: readonly Rect[];
  hallwayArt: ResolvedHallwayArt | null;
  roomArt: ResolvedRoomArt | null;
}): PointerWaypointResult | null {
  if (hallwayArt) {
    const target = hitTestHallwayTarget(hallwayArt, roomPoint);
    if (target && distance(player, target.approach) <= 88) {
      return { kind: 'hall-target', target };
    }
    if (target) {
      const route = findPath(player, target.approach, PLAYER_RADIUS, walkable, obstacles);
      return {
        kind: 'route',
        route,
        announcement: route.length
          ? target.kind === 'room-door'
            ? `Walking to ${target.room.name}`
            : target.label
          : 'That doorway is blocked',
      };
    }
    const destination = {
      x: clamp(
        roomPoint.x,
        walkable.x + PLAYER_RADIUS,
        walkable.x + walkable.width - PLAYER_RADIUS,
      ),
      y: clamp(
        roomPoint.y,
        walkable.y + PLAYER_RADIUS,
        walkable.y + walkable.height - PLAYER_RADIUS,
      ),
    };
    const route = findPath(player, destination, PLAYER_RADIUS, walkable, obstacles);
    return {
      kind: 'route',
      route,
      announcement: route.length ? 'Walking through the hallway' : 'That place is blocked',
    };
  }

  if (!roomArt) return null;
  const clickedScene = roomArt.scenes.find(
    (scene) =>
      roomPoint.x >= scene.point.x - scene.width / 2 &&
      roomPoint.x <= scene.point.x + scene.width / 2 &&
      roomPoint.y >= scene.point.y - scene.height - 24 &&
      roomPoint.y <= scene.point.y + 90,
  );
  if (clickedScene && distance(player, clickedScene.point) <= clickedScene.interactionRadius) {
    return { kind: 'open-scene', scene: clickedScene };
  }
  if (clickedScene) {
    const collision = clickedScene.collision;
    const approachPoints = [
      { x: clickedScene.point.x, y: collision.y - PLAYER_RADIUS - 12 },
      { x: collision.x - PLAYER_RADIUS - 12, y: collision.y + collision.height / 2 },
      {
        x: collision.x + collision.width + PLAYER_RADIUS + 12,
        y: collision.y + collision.height / 2,
      },
      {
        x: clickedScene.point.x,
        y: collision.y + collision.height + PLAYER_RADIUS + 12,
      },
    ].sort((left, right) => distance(player, left) - distance(player, right));
    const route = approachPoints
      .map((point) => findPath(player, point, PLAYER_RADIUS, walkable, obstacles))
      .find((candidate) => candidate.length > 0);
    return {
      kind: 'route',
      route: route ?? [],
      announcement: route
        ? `Walking to the ${clickedScene.kind}`
        : 'That object is blocked by furniture',
    };
  }

  const door = hitTestRoomDoor(roomArt.doors, roomPoint);
  if (door) {
    const approach = roomDoorApproach(door, walkable, PLAYER_RADIUS);
    const route = findPath(player, approach, PLAYER_RADIUS, walkable, obstacles);
    return {
      kind: 'route',
      route,
      exitDoor: door,
      announcement: route.length ? 'Walking to the hallway door' : 'That doorway is blocked',
    };
  }

  const destination = {
    x: clamp(
      roomPoint.x,
      walkable.x + PLAYER_RADIUS,
      walkable.x + walkable.width - PLAYER_RADIUS,
    ),
    y: clamp(
      roomPoint.y,
      walkable.y + PLAYER_RADIUS,
      walkable.y + walkable.height - PLAYER_RADIUS,
    ),
  };
  const route = findPath(player, destination, PLAYER_RADIUS, walkable, obstacles);
  return {
    kind: 'route',
    route,
    announcement: route.length
      ? 'Walking to the selected place'
      : 'That place is blocked by furniture',
  };
}

export interface PalaceSimulationRefs {
  pressedKeysRef: MutableRefObject<Set<string>>;
  joystickRef: MutableRefObject<Point>;
  routeRef: MutableRefObject<Point[]>;
  exitRouteRef: MutableRefObject<{ door: DoorSpec; route: Point[] } | null>;
  playerRef: MutableRefObject<Point>;
  bitRef: MutableRefObject<Point>;
  velocityRef: MutableRefObject<Point>;
  adaTrailRef: MutableRefObject<Point[]>;
  bitRouteRef: MutableRefObject<Point[]>;
  bitTargetRef: MutableRefObject<Point>;
  bitRouteRefreshRef: MutableRefObject<number>;
  cameraRef: MutableRefObject<Point>;
  facingRef: MutableRefObject<Facing>;
  movingRef: MutableRefObject<boolean>;
  metricsRef: MutableRefObject<CanvasMetrics>;
  transformRef: MutableRefObject<ViewTransform>;
  nearestSceneRef: MutableRefObject<SceneVisual | null>;
  nearestHallTargetRef: MutableRefObject<HallwayTarget | null>;
  activeSceneRef: MutableRefObject<SceneVisual | null>;
  completedRef: MutableRefObject<Set<string>>;
  assetsRef: MutableRefObject<AssetMap>;
  transitionRef: MutableRefObject<RoomTransition | null>;
  reducedMotionRef: MutableRefObject<boolean>;
  hiddenRef: MutableRefObject<boolean>;
}

/** Advances player movement, follower pathing, proximity triggers, and camera by deltaSeconds. */
export function stepPalaceSimulation({
  time,
  deltaSeconds,
  refs,
  walkable,
  obstacles,
  roomArt,
  hallwayArt,
  setNearestScene,
  setNearestHallTarget,
  setAnnouncement,
  beginDoorTransition,
  beginHallwayTransition,
}: {
  time: number;
  deltaSeconds: number;
  refs: PalaceSimulationRefs;
  walkable: Rect;
  obstacles: readonly Rect[];
  roomArt: ResolvedRoomArt | null;
  hallwayArt: ResolvedHallwayArt | null;
  setNearestScene: (scene: SceneVisual | null) => void;
  setNearestHallTarget: (target: HallwayTarget | null) => void;
  setAnnouncement: (text: string) => void;
  beginDoorTransition: (door: DoorSpec) => void;
  beginHallwayTransition: (target: HallwayTarget) => void;
}) {
  let movement = { x: 0, y: 0 };
  let movementSpeed = PLAYER_SPEED;

  if (!refs.hiddenRef.current && !refs.activeSceneRef.current && !refs.transitionRef.current) {
    const keys = refs.pressedKeysRef.current;
    movement = {
      x:
        (keys.has('d') || keys.has('arrowright') ? 1 : 0) -
        (keys.has('a') || keys.has('arrowleft') ? 1 : 0),
      y:
        (keys.has('s') || keys.has('arrowdown') ? 1 : 0) -
        (keys.has('w') || keys.has('arrowup') ? 1 : 0),
    };
    if (Math.hypot(refs.joystickRef.current.x, refs.joystickRef.current.y) > 0.08) {
      movement = { ...refs.joystickRef.current };
      refs.routeRef.current = [];
    } else if (Math.hypot(movement.x, movement.y) > 0.01) {
      refs.routeRef.current = [];
    } else if (refs.routeRef.current.length > 0) {
      const target = refs.routeRef.current[0]!;
      const remaining = distance(refs.playerRef.current, target);
      if (remaining < 10) {
        refs.routeRef.current.shift();
        if (refs.routeRef.current.length === 0) {
          refs.velocityRef.current = { x: 0, y: 0 };
          const exit = refs.exitRouteRef.current;
          if (exit?.route === refs.routeRef.current) beginDoorTransition(exit.door);
          else setAnnouncement('Ada arrived');
        }
      } else {
        movement = {
          x: (target.x - refs.playerRef.current.x) / remaining,
          y: (target.y - refs.playerRef.current.y) / remaining,
        };
        if (refs.routeRef.current.length === 1) {
          movementSpeed = clamp(remaining * 5.5, 64, PLAYER_SPEED);
        }
      }
    }
  }

  movement = normalizeMovement(movement.x, movement.y);
  const movementMagnitude = Math.hypot(movement.x, movement.y);
  const desiredVelocity = {
    x: movement.x * movementSpeed,
    y: movement.y * movementSpeed,
  };
  const response = movementMagnitude > 0.02 ? PLAYER_ACCELERATION : PLAYER_DECELERATION;
  const velocityAmount = refs.reducedMotionRef.current ? 1 : 1 - Math.exp(-response * deltaSeconds);
  refs.velocityRef.current.x += (desiredVelocity.x - refs.velocityRef.current.x) * velocityAmount;
  refs.velocityRef.current.y += (desiredVelocity.y - refs.velocityRef.current.y) * velocityAmount;
  if (
    movementMagnitude <= 0.02 &&
    Math.hypot(refs.velocityRef.current.x, refs.velocityRef.current.y) < 1
  ) {
    refs.velocityRef.current = { x: 0, y: 0 };
  }

  const previousPlayer = { ...refs.playerRef.current };
  const requestedDelta = {
    x: refs.velocityRef.current.x * deltaSeconds,
    y: refs.velocityRef.current.y * deltaSeconds,
  };
  if (Math.hypot(requestedDelta.x, requestedDelta.y) > 0.001) {
    refs.playerRef.current = moveWithStableCollisions(
      previousPlayer,
      requestedDelta,
      PLAYER_RADIUS,
      walkable,
      obstacles,
    );
  }

  const actualDelta = {
    x: refs.playerRef.current.x - previousPlayer.x,
    y: refs.playerRef.current.y - previousPlayer.y,
  };
  if (Math.abs(requestedDelta.x) > 0.01 && Math.abs(actualDelta.x - requestedDelta.x) > 0.35) {
    refs.velocityRef.current.x = 0;
  }
  if (Math.abs(requestedDelta.y) > 0.01 && Math.abs(actualDelta.y - requestedDelta.y) > 0.35) {
    refs.velocityRef.current.y = 0;
  }
  refs.movingRef.current = Math.hypot(actualDelta.x, actualDelta.y) > 0.04;
  if (refs.movingRef.current) {
    refs.facingRef.current = facingForMovement(actualDelta, refs.facingRef.current);
    const trail = refs.adaTrailRef.current;
    const lastSample = trail[trail.length - 1];
    if (!lastSample || distance(lastSample, refs.playerRef.current) >= TRAIL_SAMPLE_DISTANCE) {
      trail.push({ ...refs.playerRef.current });
      if (trail.length > 240) trail.shift();
    }
  }

  if (!refs.transitionRef.current && !refs.activeSceneRef.current) {
    const bitTarget = pointBehindOnTrail(
      refs.adaTrailRef.current,
      refs.playerRef.current,
      refs.facingRef.current,
    );
    const targetMoved = distance(refs.bitTargetRef.current, bitTarget) > 14;
    const routeStale =
      time - refs.bitRouteRefreshRef.current > 320 && distance(refs.bitRef.current, bitTarget) > 14;
    if (targetMoved || routeStale) {
      refs.bitRouteRef.current = findPath(
        refs.bitRef.current,
        bitTarget,
        FOLLOWER_RADIUS,
        walkable,
        obstacles,
        30,
      );
      refs.bitTargetRef.current = bitTarget;
      refs.bitRouteRefreshRef.current = time;
    }
    while (
      refs.bitRouteRef.current.length > 0 &&
      distance(refs.bitRef.current, refs.bitRouteRef.current[0]!) < 7
    ) {
      refs.bitRouteRef.current.shift();
    }
    const bitWaypoint = refs.bitRouteRef.current[0];
    if (bitWaypoint) {
      const followerGap = distance(refs.bitRef.current, bitWaypoint);
      const followerSpeed = clamp(followerGap * 5, 82, FOLLOWER_MAX_SPEED);
      const followerStep = Math.min(followerGap, followerSpeed * deltaSeconds);
      refs.bitRef.current = moveWithStableCollisions(
        refs.bitRef.current,
        {
          x: ((bitWaypoint.x - refs.bitRef.current.x) / followerGap) * followerStep,
          y: ((bitWaypoint.y - refs.bitRef.current.y) / followerGap) * followerStep,
        },
        FOLLOWER_RADIUS,
        walkable,
        obstacles,
      );
    }
  }

  if (!refs.transitionRef.current && !refs.activeSceneRef.current && roomArt) {
    const door = roomArt.doors.find((candidate) =>
      crossedDoorPortal(candidate, previousPlayer, refs.playerRef.current),
    );
    if (door) beginDoorTransition(door);
  }

  if (!refs.transitionRef.current && !refs.activeSceneRef.current && hallwayArt) {
    const enteredTarget = getHallwayTargets(hallwayArt).find((target) =>
      hallwayTargetEntered(target, refs.playerRef.current),
    );
    if (enteredTarget) beginHallwayTransition(enteredTarget);
  }

  let closest: SceneVisual | null = null;
  let closestDistance = Number.POSITIVE_INFINITY;
  for (const scene of roomArt?.scenes ?? []) {
    const nextDistance = distance(scene.point, refs.playerRef.current);
    if (nextDistance <= scene.interactionRadius && nextDistance < closestDistance) {
      closest = scene;
      closestDistance = nextDistance;
    }
  }
  if (closest?.scene.id !== refs.nearestSceneRef.current?.scene.id) {
    refs.nearestSceneRef.current = closest;
    setNearestScene(closest);
  }

  const closestHallTarget = hallwayArt
    ? nearestHallwayTarget(hallwayArt, refs.playerRef.current)
    : null;
  if (closestHallTarget?.id !== refs.nearestHallTargetRef.current?.id) {
    refs.nearestHallTargetRef.current = closestHallTarget;
    setNearestHallTarget(closestHallTarget);
  }

  const cameraAmount = refs.reducedMotionRef.current ? 1 : 1 - Math.exp(-CAMERA_EASE * deltaSeconds);
  refs.cameraRef.current.x += (refs.playerRef.current.x - refs.cameraRef.current.x) * cameraAmount;
  refs.cameraRef.current.y += (refs.playerRef.current.y - refs.cameraRef.current.y) * cameraAmount;
}
