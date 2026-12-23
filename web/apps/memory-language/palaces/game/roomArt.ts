import {
  getHallDoorAddress,
  getHallwayReturnDestination,
  getRoomDoorSide,
  getRoomEntryDestination,
} from './palaceNavigation';
import { roomIdentityFor } from './roomIdentity';
import {
  CABIN_SCENE_REGIONS,
  PALACE_VISUALS,
  PRESET_WALL_PROFILES,
  ROOM_PRESETS,
  SCENE_OBJECT_KINDS,
} from './roomArtCatalog';
import { furnitureFor } from './roomArtFurniture';
import {
  FLOOR_HORIZON,
  ROOM_HEIGHT,
  ROOM_WALKABLE,
  ROOM_WIDTH,
  type DoorSpec,
  type DoorStyle,
  type Facing,
  type PalaceDefinition,
  type PalaceRoom,
  type PalaceVisualIdentity,
  type PlacedProp,
  type Point,
  type Rect,
  type RoomArtDirection,
  type RoomComposition,
  type RoomGeometry,
  type RoomLightSpec,
  type RoomPreset,
  type SceneVisual,
  type SpriteAtlasDefinition,
  type WallIdentity,
  type WallMaterial,
  type WallMotifKind,
  type WallProfile,
} from './roomArtTypes';

export {
  FLOOR_HORIZON,
  PALACE_VISUALS,
  PRESET_WALL_PROFILES,
  ROOM_HEIGHT,
  ROOM_PRESETS,
  ROOM_WIDTH,
  SCENE_OBJECT_KINDS,
};
export type {
  DoorSpec,
  DoorStyle,
  Facing,
  PalaceVisualIdentity,
  PlacedProp,
  RoomArtDirection,
  RoomLightSpec,
  RoomPreset,
  SceneVisual,
  SpriteAtlasDefinition,
  WallProfile,
};

const scenePositions = (count: number): Point[] => {
  if (count <= 1) return [{ x: 640, y: 500 }];
  if (count === 2)
    return [
      { x: 424, y: 500 },
      { x: 856, y: 500 },
    ];
  if (count === 3)
    return [
      { x: 300, y: 488 },
      { x: 640, y: 540 },
      { x: 980, y: 488 },
    ];
  if (count === 4) {
    return [
      { x: 360, y: 438 },
      { x: 820, y: 438 },
      { x: 360, y: 578 },
      { x: 820, y: 578 },
    ];
  }
  const columns = 3;
  return Array.from({ length: count }, (_, index) => ({
    x: 300 + (index % columns) * 340,
    y: 425 + Math.floor(index / columns) * 150,
  }));
};

const stableRoomSeed = (roomId: string) => {
  let hash = 2166136261;
  for (const character of roomId) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

const materialForPalace = (
  palaceId: string,
  preset: RoomPreset,
  material: WallMaterial,
): WallMaterial => {
  if (palaceId !== 'data-structures-cabin') return material;
  if (preset === 'lounge' || preset === 'sleeping') return 'stitched-fabric';
  if (['kitchen', 'utility', 'store', 'workshop'].includes(preset)) return 'fieldstone';
  if (preset === 'study' || preset === 'conservatory') return 'limewash';
  return 'hewn-log';
};

const motifForMethod = (methodId: string, fallback: WallMotifKind): WallMotifKind => {
  if (/two-pointer|pointer|read-write|reverse-linked/.test(methodId)) return 'pointer-paths';
  if (/window/.test(methodId)) return 'sliding-frame';
  if (/prefix|suffix/.test(methodId)) return 'prefix-stairs';
  if (/hash|map|set/.test(methodId)) return 'key-value-network';
  if (/binary-search/.test(methodId)) return 'binary-split';
  if (/monotonic/.test(methodId)) return 'monotonic-bars';
  if (/interval/.test(methodId)) return 'interval-ribbons';
  if (/heap|top-k/.test(methodId)) return 'top-k-crown';
  if (/trie|tree/.test(methodId)) return 'branching-tree';
  if (/bit|xor/.test(methodId)) return 'bit-grid';
  if (/topological|dependency/.test(methodId)) return 'dependency-links';
  if (/graph|breadth|depth|dijkstra|union|spanning/.test(methodId)) return 'graph-rings';
  if (/dynamic|memo|tabulation/.test(methodId)) return 'state-table';
  if (/divide|merge-sort|quick-sort/.test(methodId)) return 'divide-quadrants';
  if (/sort|ordered|permutation/.test(methodId)) return 'ordered-bars';
  if (/cycle|fast-slow|duplicate/.test(methodId)) return 'cycle-loop';
  if (/product/.test(methodId)) return 'product-chain';
  if (/water|rain|histogram/.test(methodId)) return 'water-profile';
  return fallback;
};

const wallIdentityFor = (
  palace: PalaceDefinition,
  room: PalaceRoom,
  preset: RoomPreset,
): WallIdentity => {
  const profile = PRESET_WALL_PROFILES[preset];
  const detailSeed = stableRoomSeed(room.id);
  const featureBays = ['left', 'center', 'right'] as const;
  const motifVariant = (detailSeed % 4) as WallIdentity['motifVariant'];
  const featureBay = featureBays[Math.floor(detailSeed / 4) % featureBays.length]!;
  const material = materialForPalace(palace.id, preset, profile.material);
  const motif = motifForMethod(room.scenes[0]?.methodId ?? '', profile.motif);
  const doorStyle: DoorStyle =
    palace.id === 'array-city'
      ? 'city-airlock'
      : palace.id === 'data-structures-cabin'
        ? 'cabin-plank'
        : 'manor-arch';
  return {
    ...profile,
    material,
    motif,
    doorStyle,
    motifVariant,
    featureBay,
    detailSeed,
    signature: [
      material,
      profile.bayStyle,
      motif,
      profile.wainscot,
      doorStyle,
      motifVariant,
      featureBay,
      detailSeed,
    ].join(':'),
  };
};

const roomCompositionFor = (roomId: string): RoomComposition => {
  const detailSeed = stableRoomSeed(roomId);
  const partitionX = detailSeed % 2 === 0 ? 476 : 804;
  const partitionBottom = 438;
  return {
    layout: 'paired-cutaway',
    partitionX,
    partitionBottom,
    passage: {
      x: partitionX - 132,
      y: partitionBottom,
      width: 264,
      height: ROOM_WALKABLE.y + ROOM_WALKABLE.height - partitionBottom,
    },
  };
};

const geometryFor = (palaceId: string, preset: RoomPreset, roomId: string): RoomGeometry => {
  const windowCount: RoomGeometry['windowCount'] =
    preset === 'railcar'
      ? 4
      : preset === 'observatory' || preset === 'forge'
        ? 1
        : preset === 'library' || preset === 'sleeping' || preset === 'workshop'
          ? 2
          : 3;
  const detailSeed = stableRoomSeed(roomId) % 997;
  if (palaceId === 'array-city') {
    return {
      shell: 'riveted-bays',
      windowStyle: 'arched-city',
      windowCount,
      wallBays: 5 + (detailSeed % 2),
      ceilingBeams: 2 + (detailSeed % 2),
      wainscotHeight: 116,
      floorInset: 34,
      detailSeed,
    };
  }
  if (palaceId === 'data-structures-cabin') {
    return {
      shell: 'timber-frame',
      windowStyle: 'diamond-cabin',
      windowCount: preset === 'sleeping' ? 2 : 1,
      wallBays: 4,
      ceilingBeams: 4 + (detailSeed % 2),
      wainscotHeight: 92,
      floorInset: 26,
      detailSeed,
    };
  }
  return {
    shell: 'paneled-manor',
    windowStyle: 'tall-casement',
    windowCount,
    wallBays: 4 + (detailSeed % 2),
    ceilingBeams: 2,
    wainscotHeight: 104,
    floorInset: 30,
    detailSeed,
  };
};

const lightsFor = (
  palace: PalaceDefinition,
  room: PalaceRoom,
  preset: RoomPreset,
): RoomLightSpec[] => {
  const isFire =
    preset === 'forge' ||
    (palace.id === 'data-structures-cabin' && ['stack', 'queue'].includes(room.id));
  const isMachine =
    palace.id === 'array-city' &&
    ['rail-workshop', 'station', 'laboratory', 'observatory'].includes(preset);
  return [
    {
      id: `${room.id}-window-light`,
      kind: 'window',
      point: { x: 640, y: 466 },
      radiusX: palace.id === 'data-structures-cabin' ? 360 : 500,
      radiusY: 190,
      color: palace.palette.glow,
      intensity: palace.id === 'array-city' ? 0.2 : 0.14,
    },
    {
      id: `${room.id}-practical-light`,
      kind: isFire ? 'fire' : isMachine ? 'machine' : 'lamp',
      point: isFire ? { x: 224, y: 430 } : { x: 1048, y: 400 },
      radiusX: isFire ? 270 : 220,
      radiusY: isFire ? 150 : 130,
      color: isFire ? '#ff9b45' : isMachine ? room.accent : '#ffd88a',
      intensity: isFire ? 0.34 : isMachine ? 0.25 : 0.18,
    },
  ];
};

const sceneSprite = (
  palaceId: string,
  sceneIndex: number,
  sceneId: string,
): SpriteAtlasDefinition => {
  if (palaceId === 'array-city') {
    return sceneIndex < 15
      ? {
          src: '/erp-apps/palaces/game-art/array-city-scenes-a.webp',
          columns: 5,
          rows: 3,
          index: sceneIndex,
        }
      : {
          src: '/erp-apps/palaces/game-art/array-city-scenes-b.webp',
          columns: 5,
          rows: 3,
          index: sceneIndex - 15,
        };
  }
  if (palaceId === 'algorithms-house') {
    return sceneIndex < 12
      ? {
          src: '/erp-apps/palaces/game-art/algorithms-house-scenes-a.webp',
          columns: 4,
          rows: 3,
          index: sceneIndex,
        }
      : {
          src: '/erp-apps/palaces/game-art/algorithms-house-scenes-b.webp',
          columns: 4,
          rows: 3,
          index: sceneIndex - 12,
        };
  }
  return {
    src: '/erp-apps/palaces/game-art/data-structures-cabin-kit.webp',
    columns: 1,
    rows: 1,
    index: 0,
    region: CABIN_SCENE_REGIONS[sceneId],
  };
};

export const resolveRoomArt = (palace: PalaceDefinition, roomIndex: number): RoomArtDirection => {
  const room = (palace.rooms[roomIndex] ?? palace.rooms[0])!;
  const identity = (PALACE_VISUALS[palace.id] ?? PALACE_VISUALS['algorithms-house'])!;
  const memoryIdentity = roomIdentityFor(palace.id, room.id);
  const preset = ROOM_PRESETS[room.id] ?? 'hall';
  const wall = wallIdentityFor(palace, room, preset);
  const composition = roomCompositionFor(room.id);
  const positions = scenePositions(room.scenes.length);
  const palaceSceneOffset = palace.rooms
    .slice(0, roomIndex)
    .reduce((total, previousRoom) => total + previousRoom.scenes.length, 0);
  const scenes = room.scenes.map((scene, sceneIndex): SceneVisual => {
    const point = positions[sceneIndex]!;
    return {
      scene,
      kind: SCENE_OBJECT_KINDS[scene.id] ?? scene.title,
      point,
      width: room.scenes.length >= 5 ? 112 : room.scenes.length === 1 ? 280 : 138,
      height: room.scenes.length >= 5 ? 104 : room.scenes.length === 1 ? 228 : 132,
      interactionRadius: room.scenes.length >= 5 ? 104 : room.scenes.length === 1 ? 190 : 118,
      collision: {
        x: point.x - (room.scenes.length >= 5 ? 36 : room.scenes.length === 1 ? 84 : 44),
        y: point.y + 18,
        width: room.scenes.length >= 5 ? 72 : room.scenes.length === 1 ? 168 : 88,
        height: room.scenes.length === 1 ? 52 : 36,
      },
      sprite: sceneSprite(palace.id, palaceSceneOffset + sceneIndex, scene.id),
    };
  });
  const hallDoor = getHallDoorAddress(roomIndex);
  const roomEntry = getRoomEntryDestination(hallDoor);
  const returnSide = getRoomDoorSide(hallDoor);
  const hallwayDestination = getHallwayReturnDestination({
    kind: 'room',
    roomIndex,
    hallDoor,
  });
  const doors: DoorSpec[] = [
    {
      id: `${room.id}-hallway`,
      side: returnSide,
      label: 'Hallway',
      destination: hallwayDestination,
      trigger:
        returnSide === 'left'
          ? { x: 44, y: 424, width: 74, height: 170 }
          : { x: 1162, y: 424, width: 74, height: 170 },
      style: wall.doorStyle,
    },
  ];

  return {
    room,
    roomIndex,
    preset,
    identity,
    memoryIdentity,
    geometry: geometryFor(palace.id, preset, room.id),
    wall,
    composition,
    lights: lightsFor(palace, room, preset),
    walkable: ROOM_WALKABLE,
    spawn: roomEntry.spawn,
    props: furnitureFor(palace, room, preset, roomIndex, composition),
    scenes,
    doors,
  };
};

export const roomObstacles = (roomArt: RoomArtDirection): Rect[] => [
  ...roomArt.props.flatMap((prop) => (prop.collision ? [prop.collision] : [])),
  ...roomArt.scenes.map((scene) => scene.collision),
];

export const getAllArtAssetSources = (palaceId: string) => {
  const shared = ['/erp-apps/palaces/game-art/ada-bit-atlas.webp'];
  if (palaceId === 'array-city') {
    return [
      ...shared,
      '/erp-apps/palaces/game-art/array-city-environment.webp',
      '/erp-apps/palaces/game-art/array-city-scenes-a.webp',
      '/erp-apps/palaces/game-art/array-city-scenes-b.webp',
    ];
  }
  if (palaceId === 'algorithms-house') {
    return [
      ...shared,
      '/erp-apps/palaces/game-art/algorithms-house-environment.webp',
      '/erp-apps/palaces/game-art/algorithms-house-scenes-a.webp',
      '/erp-apps/palaces/game-art/algorithms-house-scenes-b.webp',
    ];
  }
  return [...shared, '/erp-apps/palaces/game-art/data-structures-cabin-kit.webp'];
};

export const validateArtCoverage = (palaces: readonly PalaceDefinition[]) => {
  const issues: string[] = [];
  const roomIds = new Set<string>();
  const sceneIds = new Set<string>();
  for (const palace of palaces) {
    if (!PALACE_VISUALS[palace.id]) issues.push(`Missing palace visual: ${palace.id}`);
    palace.rooms.forEach((room, roomIndex) => {
      if (roomIds.has(room.id)) issues.push(`Duplicate room id: ${room.id}`);
      roomIds.add(room.id);
      if (!ROOM_PRESETS[room.id]) issues.push(`Missing room preset: ${room.id}`);
      const resolved = resolveRoomArt(palace, roomIndex);
      if (resolved.scenes.length !== room.scenes.length) {
        issues.push(`Scene count mismatch: ${room.id}`);
      }
      if (resolved.props.length < 6) issues.push(`Sparse room furniture: ${room.id}`);
      if (!resolved.props.some((prop) => prop.layer === 'front')) {
        issues.push(`Missing foreground geometry: ${room.id}`);
      }
      if (resolved.lights.length < 2) issues.push(`Missing practical lights: ${room.id}`);
      if (resolved.geometry.wallBays < 3 || resolved.geometry.ceilingBeams < 1) {
        issues.push(`Incomplete room shell: ${room.id}`);
      }
      for (const prop of resolved.props) {
        if (prop.width <= 0 || prop.height <= 0) issues.push(`Invalid prop size: ${prop.id}`);
        if (prop.sprite?.index !== undefined) {
          const sprite = prop.sprite;
          if (sprite.index < 0 || sprite.index >= sprite.columns * sprite.rows) {
            issues.push(`Invalid prop atlas cell: ${prop.id}`);
          }
          if (
            sprite.region &&
            (sprite.region.x < 0 ||
              sprite.region.y < 0 ||
              sprite.region.width <= 0 ||
              sprite.region.height <= 0 ||
              sprite.region.x + sprite.region.width > 1 ||
              sprite.region.y + sprite.region.height > 1)
          ) {
            issues.push(`Invalid prop atlas region: ${prop.id}`);
          }
        }
      }
      for (const visual of resolved.scenes) {
        if (sceneIds.has(visual.scene.id)) issues.push(`Duplicate scene id: ${visual.scene.id}`);
        sceneIds.add(visual.scene.id);
        if (!SCENE_OBJECT_KINDS[visual.scene.id]) {
          issues.push(`Missing scene object: ${visual.scene.id}`);
        }
        const lesson = visual.scene.lesson;
        if (
          !lesson?.problem ||
          !lesson.recognition ||
          !lesson.invariant ||
          lesson.steps.length < 3 ||
          lesson.examples.length < 2 ||
          !lesson.time ||
          !lesson.space ||
          !lesson.codeShape ||
          lesson.traps.length < 2
        ) {
          issues.push(`Incomplete lesson dossier: ${visual.scene.id}`);
        }
        if (
          visual.point.x < 0 ||
          visual.point.x > ROOM_WIDTH ||
          visual.point.y < 0 ||
          visual.point.y > ROOM_HEIGHT
        ) {
          issues.push(`Scene outside room: ${visual.scene.id}`);
        }
        if (
          visual.sprite.index < 0 ||
          visual.sprite.index >= visual.sprite.columns * visual.sprite.rows
        ) {
          issues.push(`Invalid scene atlas cell: ${visual.scene.id}`);
        }
      }
    });
  }
  if (palaces.length !== 3) issues.push(`Expected 3 palaces, found ${palaces.length}`);
  if (roomIds.size !== 65) issues.push(`Expected 65 rooms, found ${roomIds.size}`);
  if (sceneIds.size !== 65) issues.push(`Expected 65 scenes, found ${sceneIds.size}`);
  return issues;
};
