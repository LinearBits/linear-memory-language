import { describe, expect, it } from 'vitest';
import { PALACES } from '../palaces';
import {
  getHallwayTargets,
  hallwayObstacles,
  hallwayTargetEntered,
  resolveHallwayArt,
  type HallwayArtDirection,
} from './hallwayArt';
import {
  HALL_ROOM_RETURN_INSET,
  HALL_ROOMS_PER_WING,
  getAdjacentHallwayDestination,
  getHallDoorAddress,
  getHallWingCount,
  getHallWingRoomIndexes,
  getRoomDoorSide,
  type PalaceLocation,
} from './palaceNavigation';
import { resolveRoomArt, roomObstacles } from './roomArt';
import { canStand, findPath, type Point, type Rect } from './roomEngine';

const PLAYER_RADIUS = 24;

const intersects = (left: Rect, right: Rect) =>
  left.x < right.x + right.width &&
  left.x + left.width > right.x &&
  left.y < right.y + right.height &&
  left.y + left.height > right.y;

const nodeFor = (palaceId: string, location: PalaceLocation) =>
  location.kind === 'hallway'
    ? `${palaceId}:hall:${location.wingIndex}`
    : `${palaceId}:room:${location.roomIndex}`;

const addEdge = (graph: Map<string, Set<string>>, from: string, to: string) => {
  const edges = graph.get(from) ?? new Set<string>();
  edges.add(to);
  graph.set(from, edges);
};

const roomDoorApproach = (trigger: Rect, walkable: Rect): Point => ({
  x: Math.min(
    walkable.x + walkable.width - PLAYER_RADIUS,
    Math.max(walkable.x + PLAYER_RADIUS, trigger.x + trigger.width / 2),
  ),
  y: Math.min(
    walkable.y + walkable.height - PLAYER_RADIUS,
    Math.max(walkable.y + PLAYER_RADIUS, trigger.y + trigger.height / 2),
  ),
});

const inboundHallwaySpawns = (palaceRoomCount: number, hallway: HallwayArtDirection): Point[] => {
  const points = [hallway.spawn, ...hallway.doors.map((door) => door.approach)];
  if (hallway.wingIndex > 0) {
    const fromPrevious = getAdjacentHallwayDestination(
      hallway.wingIndex - 1,
      'next',
      palaceRoomCount,
    );
    if (fromPrevious) points.push(fromPrevious.spawn);
  }
  if (hallway.wingIndex < hallway.wingCount - 1) {
    const fromNext = getAdjacentHallwayDestination(
      hallway.wingIndex + 1,
      'previous',
      palaceRoomCount,
    );
    if (fromNext) points.push(fromNext.spawn);
  }
  return points;
};

describe('palace hallway art and topology', () => {
  it('gives every hallway wing one named, visually distinct resident', () => {
    const ids = new Set<string>();
    const names = new Set<string>();
    const kinds = new Set<string>();

    for (const palace of PALACES) {
      for (let wingIndex = 0; wingIndex < getHallWingCount(palace.rooms.length); wingIndex += 1) {
        const hallway = resolveHallwayArt(palace, wingIndex);
        const { resident } = hallway;
        expect(resident.id).toContain(`${palace.id}-wing-${wingIndex + 1}`);
        expect(resident.name.length, resident.id).toBeGreaterThan(3);
        expect(resident.epithet.length, resident.id).toBeGreaterThan(8);
        expect(resident.keepsake.length, resident.id).toBeGreaterThan(8);
        expect(resident.greeting.length, resident.id).toBeGreaterThan(12);
        expect(ids.has(resident.id), resident.id).toBe(false);
        expect(names.has(resident.name), resident.name).toBe(false);
        expect(kinds.has(resident.kind), resident.kind).toBe(false);
        expect(
          canStand(
            resident.point,
            0,
            hallway.walkable,
            hallway.obstacles.filter((obstacle) => obstacle !== resident.footprint),
          ),
        ).toBe(true);
        expect(
          hallway.doors.some((door) => intersects(resident.footprint, door.trigger)),
          `${resident.name} overlaps a room entrance`,
        ).toBe(false);
        expect(
          hallway.portals.some((portal) => intersects(resident.footprint, portal.trigger)),
          `${resident.name} overlaps a wing portal`,
        ).toBe(false);
        ids.add(resident.id);
        names.add(resident.name);
        kinds.add(resident.kind);
      }
    }

    expect(ids.size).toBe(11);
    expect(names.size).toBe(11);
    expect(kinds.size).toBe(11);
  });

  it('maps all 65 rooms to one hallway door each with no gaps or duplicates', () => {
    const globalDoorIds = new Set<string>();
    let mappedRoomCount = 0;

    for (const palace of PALACES) {
      const wingCount = getHallWingCount(palace.rooms.length);
      const mappedIndexes: number[] = [];

      for (let wingIndex = 0; wingIndex < wingCount; wingIndex += 1) {
        const hallway = resolveHallwayArt(palace, wingIndex);
        const expectedIndexes = getHallWingRoomIndexes(palace.rooms.length, wingIndex);
        expect(hallway.wingIndex, `${palace.id} wing index`).toBe(wingIndex);
        expect(hallway.wingCount, `${palace.id} wing count`).toBe(wingCount);
        expect(hallway.roomIndexes, `${palace.id} wing ${wingIndex} indexes`).toEqual(
          expectedIndexes,
        );
        expect(
          hallway.doors.map((door) => door.address.roomIndex),
          `${palace.id} wing ${wingIndex} doors`,
        ).toEqual(expectedIndexes);

        for (const door of hallway.doors) {
          expect(globalDoorIds.has(`${palace.id}:${door.id}`), door.id).toBe(false);
          globalDoorIds.add(`${palace.id}:${door.id}`);
          expect(door.address).toEqual(getHallDoorAddress(door.address.roomIndex));
          expect(door.room).toBe(palace.rooms[door.address.roomIndex]);
          mappedIndexes.push(door.address.roomIndex);
        }
      }

      expect(mappedIndexes, `${palace.id} complete hallway coverage`).toEqual(
        Array.from({ length: palace.rooms.length }, (_, index) => index),
      );
      expect(new Set(mappedIndexes).size).toBe(palace.rooms.length);
      mappedRoomCount += mappedIndexes.length;
    }

    expect(mappedRoomCount).toBe(65);
    expect(globalDoorIds.size).toBe(65);
  });

  it('alternates physical doors left and right and balances every six-room wing', () => {
    for (const palace of PALACES) {
      const wingCount = getHallWingCount(palace.rooms.length);
      for (let wingIndex = 0; wingIndex < wingCount; wingIndex += 1) {
        const hallway = resolveHallwayArt(palace, wingIndex);
        let leftCount = 0;
        let rightCount = 0;

        hallway.doors.forEach((door, index) => {
          const expectedSide = door.address.slotIndex % 2 === 0 ? 'left' : 'right';
          expect(door.side, door.id).toBe(expectedSide);
          expect(door.address.side, door.id).toBe(expectedSide);
          expect(door.address.slotIndex, door.id).toBe(index);
          expect(door.address.wingIndex, door.id).toBe(wingIndex);
          expect(door.point.x < 640, `${door.id} physical side`).toBe(expectedSide === 'left');
          expect(door.approach.x < 640, `${door.id} approach side`).toBe(expectedSide === 'left');
          if (expectedSide === 'left') leftCount += 1;
          else rightCount += 1;
        });

        expect(leftCount, `${palace.id} wing ${wingIndex} left doors`).toBeLessThanOrEqual(3);
        expect(rightCount, `${palace.id} wing ${wingIndex} right doors`).toBeLessThanOrEqual(3);
        expect(Math.abs(leftCount - rightCount)).toBeLessThanOrEqual(1);
      }
    }
  });

  it('keeps partial final wings valid without ghost doors', () => {
    expect(HALL_ROOMS_PER_WING).toBe(6);
    const expected = [
      { palaceId: 'array-city', wings: 5, finalRooms: [24, 25, 26, 27, 28] },
      { palaceId: 'algorithms-house', wings: 4, finalRooms: [18, 19, 20, 21, 22, 23] },
      { palaceId: 'data-structures-cabin', wings: 2, finalRooms: [6, 7, 8, 9, 10, 11] },
    ];

    for (const contract of expected) {
      const palace = PALACES.find((candidate) => candidate.id === contract.palaceId)!;
      expect(getHallWingCount(palace.rooms.length), palace.id).toBe(contract.wings);
      const finalHallway = resolveHallwayArt(palace, contract.wings - 1);
      expect(finalHallway.roomIndexes, palace.id).toEqual(contract.finalRooms);
      expect(
        finalHallway.doors.map((door) => door.address.roomIndex),
        palace.id,
      ).toEqual(contract.finalRooms);
      expect(finalHallway.doors.every((door) => door.address.slotIndex < 6)).toBe(true);
      expect(finalHallway.portals.some((portal) => portal.direction === 'next')).toBe(false);
    }
  });

  it('round-trips every room through its exact hallway address and spawn', () => {
    for (const palace of PALACES) {
      const wingCount = getHallWingCount(palace.rooms.length);
      for (let wingIndex = 0; wingIndex < wingCount; wingIndex += 1) {
        const hallway = resolveHallwayArt(palace, wingIndex);

        for (const hallDoor of hallway.doors) {
          const { address } = hallDoor;
          expect(hallDoor.destination.location).toEqual({
            kind: 'room',
            roomIndex: address.roomIndex,
            hallDoor: address,
          });
          expect(hallDoor.destination.spawn).toEqual({
            x: address.side === 'left' ? 1080 : 200,
            y: 526,
          });
          expect(hallDoor.destination.facing).toBe(address.side === 'left' ? 'left' : 'right');

          const roomArt = resolveRoomArt(palace, address.roomIndex);
          expect(roomArt.spawn, `${palace.id}/${roomArt.room.id} entry spawn`).toEqual(
            hallDoor.destination.spawn,
          );
          expect(roomArt.doors, `${palace.id}/${roomArt.room.id} return doors`).toHaveLength(1);
          const returnDoor = roomArt.doors[0]!;
          expect(returnDoor.side).toBe(getRoomDoorSide(address));
          expect(returnDoor.destination).toEqual({
            location: {
              kind: 'hallway',
              wingIndex,
              arrivalDoor: address,
            },
            spawn: {
              x:
                hallDoor.approach.x +
                (address.side === 'left' ? HALL_ROOM_RETURN_INSET : -HALL_ROOM_RETURN_INSET),
              y: hallDoor.approach.y,
            },
            facing: address.side === 'left' ? 'right' : 'left',
          });

          const roomObstaclesList = roomObstacles(roomArt);
          const returnApproach = roomDoorApproach(returnDoor.trigger, roomArt.walkable);
          expect(
            canStand(roomArt.spawn, PLAYER_RADIUS, roomArt.walkable, roomObstaclesList),
            `${palace.id}/${roomArt.room.id} spawn`,
          ).toBe(true);
          expect(
            canStand(returnApproach, PLAYER_RADIUS, roomArt.walkable, roomObstaclesList),
            `${palace.id}/${roomArt.room.id} return approach`,
          ).toBe(true);
          expect(
            findPath(
              roomArt.spawn,
              returnApproach,
              PLAYER_RADIUS,
              roomArt.walkable,
              roomObstaclesList,
              30,
            ).length,
            `${palace.id}/${roomArt.room.id} route to hallway`,
          ).toBeGreaterThan(0);
        }
      }
    }
  });

  it('connects every wing and room in a directed graph reachable from hallway wing one', () => {
    for (const palace of PALACES) {
      const graph = new Map<string, Set<string>>();
      const wingCount = getHallWingCount(palace.rooms.length);

      for (let wingIndex = 0; wingIndex < wingCount; wingIndex += 1) {
        const hallway = resolveHallwayArt(palace, wingIndex);
        const hallNode = nodeFor(palace.id, { kind: 'hallway', wingIndex });
        graph.set(hallNode, graph.get(hallNode) ?? new Set());
        for (const door of hallway.doors) {
          addEdge(graph, hallNode, nodeFor(palace.id, door.destination.location));
        }
        for (const portal of hallway.portals) {
          addEdge(graph, hallNode, nodeFor(palace.id, portal.destination.location));
          const inverseDirection = portal.direction === 'next' ? 'previous' : 'next';
          const targetHallway = resolveHallwayArt(palace, portal.targetWingIndex);
          expect(
            targetHallway.portals.some(
              (candidate) =>
                candidate.direction === inverseDirection &&
                candidate.targetWingIndex === hallway.wingIndex,
            ),
            `${palace.id} wing ${wingIndex} ${portal.direction} inverse`,
          ).toBe(true);
        }
      }

      palace.rooms.forEach((_, roomIndex) => {
        const roomArt = resolveRoomArt(palace, roomIndex);
        const roomNode = nodeFor(palace.id, {
          kind: 'room',
          roomIndex,
          hallDoor: getHallDoorAddress(roomIndex),
        });
        graph.set(roomNode, graph.get(roomNode) ?? new Set());
        for (const door of roomArt.doors) {
          addEdge(graph, roomNode, nodeFor(palace.id, door.destination.location));
        }
      });

      const start = `${palace.id}:hall:0`;
      const visited = new Set<string>();
      const queue = [start];
      while (queue.length > 0) {
        const current = queue.shift()!;
        if (visited.has(current)) continue;
        visited.add(current);
        for (const neighbor of graph.get(current) ?? []) {
          if (!visited.has(neighbor)) queue.push(neighbor);
        }
      }

      expect(visited, `${palace.id} reachable navigation nodes`).toEqual(new Set(graph.keys()));
      expect(visited.size).toBe(wingCount + palace.rooms.length);
    }
  });

  it('keeps every hallway spawn, approach, trigger, and route unblocked', () => {
    for (const palace of PALACES) {
      const wingCount = getHallWingCount(palace.rooms.length);
      for (let wingIndex = 0; wingIndex < wingCount; wingIndex += 1) {
        const hallway = resolveHallwayArt(palace, wingIndex);
        const obstacles = hallwayObstacles(hallway);
        const targets = getHallwayTargets(hallway);
        const arrivals = inboundHallwaySpawns(palace.rooms.length, hallway);

        for (const point of arrivals) {
          expect(
            canStand(point, PLAYER_RADIUS, hallway.walkable, obstacles),
            `${palace.id} wing ${wingIndex} arrival ${point.x},${point.y}`,
          ).toBe(true);
        }

        targets.forEach((target, index) => {
          expect(
            canStand(target.approach, PLAYER_RADIUS, hallway.walkable, obstacles),
            `${palace.id}/${target.id} approach`,
          ).toBe(true);
          expect(hallwayTargetEntered(target, target.approach), target.id).toBe(true);
          expect(
            obstacles.some((obstacle) => intersects(obstacle, target.trigger)),
            `${palace.id}/${target.id} trigger collision`,
          ).toBe(false);

          for (const other of targets.slice(index + 1)) {
            expect(intersects(target.trigger, other.trigger), `${target.id}/${other.id}`).toBe(
              false,
            );
          }

          for (const arrival of arrivals) {
            const route = findPath(
              arrival,
              target.approach,
              PLAYER_RADIUS,
              hallway.walkable,
              obstacles,
              30,
            );
            expect(
              route.length,
              `${palace.id} wing ${wingIndex} ${arrival.x},${arrival.y} -> ${target.id}`,
            ).toBeGreaterThan(0);
            expect(route.at(-1)).toEqual(target.approach);
          }
        });
      }
    }
  });
});
