import { describe, expect, it } from 'vitest';
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { PALACES } from '../palaces';
import {
  getAllArtAssetSources,
  PALACE_VISUALS,
  PRESET_WALL_PROFILES,
  resolveRoomArt,
  ROOM_HEIGHT,
  ROOM_PRESETS,
  roomObstacles,
  ROOM_WIDTH,
  SCENE_OBJECT_KINDS,
  validateArtCoverage,
} from './roomArt';
import { hallwayObstacles, resolveHallwayArt } from './hallwayArt';
import { getHallDoorAddress } from './palaceNavigation';
import { canStand, findPath } from './roomEngine';

const intersects = (
  left: { x: number; y: number; width: number; height: number },
  right: { x: number; y: number; width: number; height: number },
) =>
  left.x < right.x + right.width &&
  left.x + left.width > right.x &&
  left.y < right.y + right.height &&
  left.y + left.height > right.y;

describe('illustrated palace coverage', () => {
  it('authors every palace, room, and scene exactly once', () => {
    expect(validateArtCoverage(PALACES)).toEqual([]);
    expect(Object.keys(PALACE_VISUALS)).toHaveLength(3);
    expect(Object.keys(ROOM_PRESETS)).toHaveLength(65);
    expect(Object.keys(SCENE_OBJECT_KINDS)).toHaveLength(65);
  });

  it('gives every room a distinct constructed shell, foreground, and practical lights', () => {
    const signatures = new Set<string>();
    for (const palace of PALACES) {
      palace.rooms.forEach((_, roomIndex) => {
        const art = resolveRoomArt(palace, roomIndex);
        expect(art.props.length, `${palace.id}/${art.room.id} props`).toBeGreaterThanOrEqual(6);
        expect(art.props.some((prop) => prop.layer === 'front')).toBe(true);
        for (const prop of art.props.filter((candidate) => candidate.layer === 'front')) {
          expect(prop.width, `${palace.id}/${art.room.id} foreground width`).toBeLessThanOrEqual(
            60,
          );
          expect(prop.height, `${palace.id}/${art.room.id} foreground height`).toBeLessThanOrEqual(
            240,
          );
        }
        expect(art.lights.length).toBeGreaterThanOrEqual(2);
        expect(art.geometry.wallBays).toBeGreaterThanOrEqual(3);
        expect(art.geometry.ceilingBeams).toBeGreaterThanOrEqual(1);
        signatures.add(
          [
            palace.id,
            art.preset,
            art.geometry.detailSeed,
            art.props.map((prop) => `${prop.point.x}:${prop.point.y}`).join('|'),
          ].join('/'),
        );
      });
    }
    expect(signatures.size).toBe(65);
  });

  it('gives every room a unique wall identity backed by its preset profile', () => {
    const activePresets = new Set(Object.values(ROOM_PRESETS));
    for (const preset of activePresets) {
      expect(PRESET_WALL_PROFILES[preset], `${preset} wall profile`).toBeDefined();
    }

    const wallSignatures = new Set<string>();
    for (const palace of PALACES) {
      palace.rooms.forEach((_, roomIndex) => {
        const art = resolveRoomArt(palace, roomIndex);
        expect(art.wall, `${palace.id}/${art.room.id} wall identity`).toBeDefined();
        wallSignatures.add(JSON.stringify(art.wall));
      });
    }
    expect(wallSignatures.size).toBe(65);
  });

  it('keeps split-room partitions clear, passable, and outside every exit', () => {
    const radius = 24;
    let partitionedRooms = 0;

    for (const palace of PALACES) {
      palace.rooms.forEach((_, roomIndex) => {
        const art = resolveRoomArt(palace, roomIndex);
        const partitions = art.props.filter((prop) => prop.construction === 'interior-partition');
        expect(partitions.length, `${palace.id}/${art.room.id} partitions`).toBeLessThanOrEqual(1);

        for (const partition of partitions) {
          partitionedRooms += 1;
          expect(partition.collision, `${partition.id} collision`).toBeDefined();
          const collision = partition.collision!;
          const passageHeight =
            art.walkable.y + art.walkable.height - (collision.y + collision.height);
          expect(passageHeight, `${partition.id} passage height`).toBeGreaterThan(radius * 2 + 20);

          for (const scene of art.scenes) {
            expect(
              intersects(collision, scene.collision),
              `${partition.id}/${scene.scene.id}`,
            ).toBe(false);
          }
          for (const prop of art.props) {
            if (prop.id === partition.id || !prop.collision) continue;
            expect(intersects(collision, prop.collision), `${partition.id}/${prop.id}`).toBe(false);
          }
          for (const door of art.doors) {
            expect(intersects(collision, door.trigger), `${partition.id}/${door.id}`).toBe(false);
          }

          const passageY = art.walkable.y + art.walkable.height - radius;
          const left = { x: art.walkable.x + radius, y: passageY };
          const right = {
            x: art.walkable.x + art.walkable.width - radius,
            y: passageY,
          };
          const obstacles = roomObstacles(art);
          expect(canStand(left, radius, art.walkable, obstacles), `${partition.id} left`).toBe(
            true,
          );
          expect(canStand(right, radius, art.walkable, obstacles), `${partition.id} right`).toBe(
            true,
          );
          const route = findPath(left, right, radius, art.walkable, obstacles, 30);
          expect(route.length, `${partition.id} cross-room route`).toBeGreaterThan(0);
          expect(route.at(-1)).toMatchObject(right);
        }
      });
    }

    expect(partitionedRooms).toBeGreaterThan(0);
  });

  it('gives every Array City problem a focused room and a complete lesson dossier', () => {
    const arrayCity = PALACES.find((palace) => palace.id === 'array-city')!;
    expect(arrayCity.rooms).toHaveLength(29);
    expect(arrayCity.rooms.every((room) => room.scenes.length === 1)).toBe(true);
    expect(arrayCity.rooms.map((room) => room.id)).toEqual([
      'lookup-gate',
      'lookup-gate-two-sum-ii',
      'lookup-gate-sorted-intersection',
      'in-place-workshop',
      'in-place-workshop-move-zeroes',
      'in-place-workshop-remove-duplicates',
      'in-place-workshop-reverse-array',
      'in-place-workshop-rotate-array',
      'in-place-workshop-next-permutation',
      'windows-train',
      'windows-train-max-subarray-k-drill',
      'windows-train-longest-unique-substring',
      'greedy-station',
      'greedy-station-jump-game',
      'greedy-station-majority-element',
      'greedy-station-task-scheduler',
      'product-forge',
      'product-forge-maximum-product-subarray',
      'waterworks',
      'waterworks-trapping-rain-water',
      'waterworks-largest-histogram-rectangle',
      'anomaly-lab',
      'anomaly-lab-find-duplicate-number',
      'sorting-observatory',
      'sorting-observatory-selection-sort',
      'sorting-observatory-insertion-sort',
      'sorting-observatory-merge-sort',
      'sorting-observatory-quick-sort',
      'sorting-observatory-heap-sort',
    ]);

    for (const [roomIndex, room] of arrayCity.rooms.entries()) {
      const scene = room.scenes[0]!;
      const art = resolveRoomArt(arrayCity, roomIndex);
      expect(art.scenes).toHaveLength(1);
      expect(art.scenes[0]!.width).toBeGreaterThanOrEqual(280);
      expect(scene.lesson.problem.length).toBeGreaterThan(30);
      expect(scene.lesson.invariant.length).toBeGreaterThan(30);
      expect(scene.lesson.steps.length).toBeGreaterThanOrEqual(3);
      expect(scene.lesson.examples.length).toBeGreaterThanOrEqual(2);
      expect(scene.lesson.codeShape.length).toBeGreaterThan(30);
      expect(scene.lesson.traps.length).toBeGreaterThanOrEqual(2);
    }

    const fixedWindowIds = arrayCity.rooms
      .map((room) => room.scenes[0]!)
      .filter((scene) => scene.id === 'maximum-sum-k' || scene.id === 'max-subarray-k-drill')
      .map((scene) => scene.methodId);
    expect(fixedWindowIds).toEqual(['fixed-window-running-sum', 'fixed-window-running-sum']);
  });

  it('maps semantic furniture to the correct palace atlas cells', () => {
    const arrayCity = PALACES.find((palace) => palace.id === 'array-city')!;
    const cityGate = resolveRoomArt(arrayCity, 0);
    expect(cityGate.props.find((prop) => prop.kind === 'café counter')?.sprite?.index).toBe(6);
    expect(cityGate.props.find((prop) => prop.kind === 'arrival turnstiles')?.sprite?.index).toBe(
      7,
    );
    expect(
      cityGate.props.find((prop) => prop.construction === 'floor-textile')?.sprite?.index,
    ).toBe(4);

    const algorithmsHouse = PALACES.find((palace) => palace.id === 'algorithms-house')!;
    const hall = resolveRoomArt(algorithmsHouse, 0);
    expect(hall.props.find((prop) => prop.kind === 'entry bench')?.sprite?.index).toBe(4);
    expect(hall.props.find((prop) => prop.kind === 'memory console')?.sprite).toBeUndefined();
    expect(hall.props.find((prop) => prop.construction === 'floor-textile')?.sprite?.index).toBe(3);
  });

  it('keeps every object inside its room and outside its doors', () => {
    for (const palace of PALACES) {
      palace.rooms.forEach((_, roomIndex) => {
        const art = resolveRoomArt(palace, roomIndex);
        for (const scene of art.scenes) {
          expect(scene.point.x).toBeGreaterThanOrEqual(0);
          expect(scene.point.x).toBeLessThanOrEqual(ROOM_WIDTH);
          expect(scene.point.y).toBeGreaterThanOrEqual(0);
          expect(scene.point.y).toBeLessThanOrEqual(ROOM_HEIGHT);
          expect(art.doors.some((door) => intersects(scene.collision, door.trigger))).toBe(false);
        }
      });
    }
  });

  it('keeps spawns walkable and furniture clear of doorway triggers', () => {
    for (const palace of PALACES) {
      palace.rooms.forEach((_, roomIndex) => {
        const art = resolveRoomArt(palace, roomIndex);
        expect(
          canStand(art.spawn, 24, art.walkable, roomObstacles(art)),
          `${palace.id}/${art.room.id} spawn`,
        ).toBe(true);
        for (const prop of art.props) {
          if (!prop.collision) continue;
          expect(art.doors.some((door) => intersects(prop.collision!, door.trigger))).toBe(false);
        }
        for (const door of art.doors) {
          expect(door.destination.location.kind).toBe('hallway');
          if (door.destination.location.kind !== 'hallway') continue;
          const destination = resolveHallwayArt(palace, door.destination.location.wingIndex);
          expect(
            canStand(
              door.destination.spawn,
              24,
              destination.walkable,
              hallwayObstacles(destination),
            ),
          ).toBe(true);
        }
      });
    }
  });

  it('connects every room back to its exact hallway door', () => {
    for (const palace of PALACES) {
      palace.rooms.forEach((_, roomIndex) => {
        const art = resolveRoomArt(palace, roomIndex);
        const address = getHallDoorAddress(roomIndex);
        expect(art.doors).toHaveLength(1);
        expect(art.doors[0]!.destination.location).toEqual({
          kind: 'hallway',
          wingIndex: address.wingIndex,
          arrivalDoor: address,
        });
      });
    }
  });

  it('loads only the shared character sheet and current palace art', () => {
    expect(getAllArtAssetSources('array-city')).toHaveLength(4);
    expect(getAllArtAssetSources('algorithms-house')).toHaveLength(4);
    expect(getAllArtAssetSources('data-structures-cabin')).toHaveLength(2);
  });

  it('ships every referenced atlas as a non-empty optimized WebP', () => {
    const sources = new Set(PALACES.flatMap((palace) => getAllArtAssetSources(palace.id)));
    expect(sources.size).toBe(8);
    for (const source of sources) {
      expect(source.endsWith('.webp')).toBe(true);
      const assetPath = fileURLToPath(
        new URL(`../../../../../../linear-bits-oss/web/public${source}`, import.meta.url),
      );
      expect(existsSync(assetPath), assetPath).toBe(true);
      expect(statSync(assetPath).size).toBeGreaterThan(1_000);
    }
  });
});
