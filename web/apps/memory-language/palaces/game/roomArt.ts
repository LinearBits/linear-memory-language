import type { MemoryScene, PalaceDefinition, PalaceRoom } from '../palaces';
import {
  getHallDoorAddress,
  getHallwayReturnDestination,
  getRoomDoorSide,
  getRoomEntryDestination,
  type Facing,
  type PalaceDestination,
} from './palaceNavigation';
import { roomIdentityFor, type RoomMemoryIdentity } from './roomIdentity';
import type { Point, Rect } from './roomEngine';

export const ROOM_WIDTH = 1280;
export const ROOM_HEIGHT = 720;
export const FLOOR_HORIZON = 318;
const ROOM_WALKABLE: Rect = { x: 64, y: FLOOR_HORIZON, width: 1152, height: 352 };

export type { Facing };
type PropLayer = 'floor' | 'back' | 'front';
export type RoomPreset =
  | 'hall'
  | 'lounge'
  | 'kitchen'
  | 'gallery'
  | 'utility'
  | 'library'
  | 'store'
  | 'dining'
  | 'study'
  | 'sleeping'
  | 'conservatory'
  | 'workshop'
  | 'city-gate'
  | 'rail-workshop'
  | 'railcar'
  | 'station'
  | 'forge'
  | 'canal'
  | 'laboratory'
  | 'observatory';

export type SpriteAtlasDefinition = {
  src: string;
  columns: number;
  rows: number;
  index: number;
  region?: { x: number; y: number; width: number; height: number } | undefined;
};

export type PalaceVisualIdentity = {
  theme: 'celestial-noir' | 'brass-storybook' | 'alpine-handcrafted';
  architecture: string;
  floorPattern: 'star-grid' | 'parquet' | 'plank';
  ambient: 'star-sparks' | 'dust-motes' | 'embers';
  environmentAtlas: string;
  roomLabel: string;
};

type RoomGeometry = {
  shell: 'riveted-bays' | 'paneled-manor' | 'timber-frame';
  windowStyle: 'arched-city' | 'tall-casement' | 'diamond-cabin';
  windowCount: 1 | 2 | 3 | 4;
  wallBays: number;
  ceilingBeams: number;
  wainscotHeight: number;
  floorInset: number;
  detailSeed: number;
};

type WallMaterial =
  | 'cobalt-enamel'
  | 'brushed-steel'
  | 'lacquered-rail-panel'
  | 'glazed-station-tile'
  | 'soot-darkened-brick'
  | 'canal-stone'
  | 'white-lab-enamel'
  | 'midnight-plaster'
  | 'warm-plaster'
  | 'papered-plaster'
  | 'glazed-ceramic'
  | 'gallery-linen'
  | 'painted-brick'
  | 'walnut-bookcase'
  | 'carved-oak-panel'
  | 'glass-and-iron'
  | 'hewn-log'
  | 'fieldstone'
  | 'limewash'
  | 'stitched-fabric';

type WallBayStyle =
  | 'brass-ribs'
  | 'pipe-risers'
  | 'rail-frames'
  | 'timetable-grid'
  | 'forge-channels'
  | 'sluice-piers'
  | 'lab-casings'
  | 'dome-ribs'
  | 'coffered-pilasters'
  | 'soft-arches'
  | 'tile-columns'
  | 'picture-rails'
  | 'service-conduits'
  | 'book-bays'
  | 'warehouse-uprights'
  | 'plate-rails'
  | 'map-pilasters'
  | 'canopy-posts'
  | 'garden-tracery'
  | 'tool-braces'
  | 'timber-x'
  | 'log-posts'
  | 'stone-piers';

type WallMotifKind =
  | 'complement-arcs'
  | 'swap-arrows'
  | 'sliding-frame'
  | 'reachable-frontier'
  | 'product-chain'
  | 'water-profile'
  | 'cycle-loop'
  | 'constellation'
  | 'pointer-paths'
  | 'prefix-stairs'
  | 'key-value-network'
  | 'ordered-bars'
  | 'binary-split'
  | 'monotonic-bars'
  | 'interval-ribbons'
  | 'top-k-crown'
  | 'branching-tree'
  | 'bit-grid'
  | 'graph-rings'
  | 'dependency-links'
  | 'state-table'
  | 'divide-quadrants'
  | 'structure-glyph';

type WainscotPattern =
  'plain' | 'inset' | 'slatted' | 'riveted' | 'tiled' | 'bookmatched' | 'stone-band';

export type DoorStyle = 'city-airlock' | 'manor-arch' | 'cabin-plank';

export type WallProfile = {
  material: WallMaterial;
  bayStyle: WallBayStyle;
  motif: WallMotifKind;
  wainscot: WainscotPattern;
};

type WallIdentity = WallProfile & {
  doorStyle: DoorStyle;
  motifVariant: 0 | 1 | 2 | 3;
  featureBay: 'left' | 'center' | 'right';
  detailSeed: number;
  signature: string;
};

type RoomComposition = {
  layout: 'paired-cutaway';
  partitionX: number;
  partitionBottom: number;
  passage: Rect;
};

export type RoomLightSpec = {
  id: string;
  kind: 'window' | 'lamp' | 'fire' | 'machine';
  point: Point;
  radiusX: number;
  radiusY: number;
  color: string;
  intensity: number;
};

type PropConstruction =
  | 'atlas-cluster'
  | 'crafted-furniture'
  | 'floor-textile'
  | 'wall-detail'
  | 'practical-light'
  | 'interior-partition'
  | 'foreground-frame';

export type DoorSpec = {
  id: string;
  side: 'left' | 'right';
  label: string;
  destination: PalaceDestination;
  trigger: Rect;
  style: DoorStyle;
};

export type PlacedProp = {
  id: string;
  kind: string;
  label: string;
  point: Point;
  width: number;
  height: number;
  layer: PropLayer;
  collision?: Rect | undefined;
  sprite?: SpriteAtlasDefinition | undefined;
  tint: string;
  construction: PropConstruction;
  shadow: { width: number; depth: number; opacity: number };
};

export type SceneVisual = {
  scene: MemoryScene;
  kind: string;
  point: Point;
  width: number;
  height: number;
  interactionRadius: number;
  collision: Rect;
  sprite: SpriteAtlasDefinition;
};

export type RoomArtDirection = {
  room: PalaceRoom;
  roomIndex: number;
  preset: RoomPreset;
  identity: PalaceVisualIdentity;
  memoryIdentity: RoomMemoryIdentity;
  geometry: RoomGeometry;
  wall: WallIdentity;
  composition: RoomComposition;
  lights: readonly RoomLightSpec[];
  walkable: Rect;
  spawn: Point;
  props: readonly PlacedProp[];
  scenes: readonly SceneVisual[];
  doors: readonly DoorSpec[];
};

export const PALACE_VISUALS: Readonly<Record<string, PalaceVisualIdentity>> = {
  'array-city': {
    theme: 'celestial-noir',
    architecture: 'Cobalt walls, brass ribs, and a luminous city horizon',
    floorPattern: 'star-grid',
    ambient: 'star-sparks',
    environmentAtlas: '/erp-apps/palaces/game-art/array-city-environment.webp',
    roomLabel: 'District',
  },
  'algorithms-house': {
    theme: 'brass-storybook',
    architecture: 'Warm plaster, carved oak, and brass memory rails',
    floorPattern: 'parquet',
    ambient: 'dust-motes',
    environmentAtlas: '/erp-apps/palaces/game-art/algorithms-house-environment.webp',
    roomLabel: 'Room',
  },
  'data-structures-cabin': {
    theme: 'alpine-handcrafted',
    architecture: 'Hewn timber, stitched rugs, and firelit mountain windows',
    floorPattern: 'plank',
    ambient: 'embers',
    environmentAtlas: '/erp-apps/palaces/game-art/data-structures-cabin-kit.webp',
    roomLabel: 'Cabin room',
  },
};

export const PRESET_WALL_PROFILES: Readonly<Record<RoomPreset, WallProfile>> = {
  hall: {
    material: 'warm-plaster',
    bayStyle: 'coffered-pilasters',
    motif: 'pointer-paths',
    wainscot: 'inset',
  },
  lounge: {
    material: 'papered-plaster',
    bayStyle: 'soft-arches',
    motif: 'sliding-frame',
    wainscot: 'plain',
  },
  kitchen: {
    material: 'glazed-ceramic',
    bayStyle: 'tile-columns',
    motif: 'prefix-stairs',
    wainscot: 'tiled',
  },
  gallery: {
    material: 'gallery-linen',
    bayStyle: 'picture-rails',
    motif: 'key-value-network',
    wainscot: 'plain',
  },
  utility: {
    material: 'painted-brick',
    bayStyle: 'service-conduits',
    motif: 'bit-grid',
    wainscot: 'riveted',
  },
  library: {
    material: 'walnut-bookcase',
    bayStyle: 'book-bays',
    motif: 'binary-split',
    wainscot: 'bookmatched',
  },
  store: {
    material: 'painted-brick',
    bayStyle: 'warehouse-uprights',
    motif: 'monotonic-bars',
    wainscot: 'slatted',
  },
  dining: {
    material: 'carved-oak-panel',
    bayStyle: 'plate-rails',
    motif: 'interval-ribbons',
    wainscot: 'bookmatched',
  },
  study: {
    material: 'warm-plaster',
    bayStyle: 'map-pilasters',
    motif: 'state-table',
    wainscot: 'inset',
  },
  sleeping: {
    material: 'papered-plaster',
    bayStyle: 'canopy-posts',
    motif: 'cycle-loop',
    wainscot: 'plain',
  },
  conservatory: {
    material: 'glass-and-iron',
    bayStyle: 'garden-tracery',
    motif: 'branching-tree',
    wainscot: 'tiled',
  },
  workshop: {
    material: 'painted-brick',
    bayStyle: 'tool-braces',
    motif: 'dependency-links',
    wainscot: 'slatted',
  },
  'city-gate': {
    material: 'cobalt-enamel',
    bayStyle: 'brass-ribs',
    motif: 'complement-arcs',
    wainscot: 'riveted',
  },
  'rail-workshop': {
    material: 'brushed-steel',
    bayStyle: 'pipe-risers',
    motif: 'swap-arrows',
    wainscot: 'riveted',
  },
  railcar: {
    material: 'lacquered-rail-panel',
    bayStyle: 'rail-frames',
    motif: 'sliding-frame',
    wainscot: 'inset',
  },
  station: {
    material: 'glazed-station-tile',
    bayStyle: 'timetable-grid',
    motif: 'reachable-frontier',
    wainscot: 'tiled',
  },
  forge: {
    material: 'soot-darkened-brick',
    bayStyle: 'forge-channels',
    motif: 'product-chain',
    wainscot: 'riveted',
  },
  canal: {
    material: 'canal-stone',
    bayStyle: 'sluice-piers',
    motif: 'water-profile',
    wainscot: 'stone-band',
  },
  laboratory: {
    material: 'white-lab-enamel',
    bayStyle: 'lab-casings',
    motif: 'cycle-loop',
    wainscot: 'tiled',
  },
  observatory: {
    material: 'midnight-plaster',
    bayStyle: 'dome-ribs',
    motif: 'constellation',
    wainscot: 'inset',
  },
};

export const ROOM_PRESETS: Readonly<Record<string, RoomPreset>> = {
  'lookup-gate': 'city-gate',
  'lookup-gate-two-sum-ii': 'city-gate',
  'lookup-gate-sorted-intersection': 'city-gate',
  'in-place-workshop': 'rail-workshop',
  'in-place-workshop-move-zeroes': 'rail-workshop',
  'in-place-workshop-remove-duplicates': 'rail-workshop',
  'in-place-workshop-reverse-array': 'rail-workshop',
  'in-place-workshop-rotate-array': 'rail-workshop',
  'in-place-workshop-next-permutation': 'rail-workshop',
  'windows-train': 'railcar',
  'windows-train-max-subarray-k-drill': 'railcar',
  'windows-train-longest-unique-substring': 'railcar',
  'greedy-station': 'station',
  'greedy-station-jump-game': 'station',
  'greedy-station-majority-element': 'station',
  'greedy-station-task-scheduler': 'station',
  'product-forge': 'forge',
  'product-forge-maximum-product-subarray': 'forge',
  waterworks: 'canal',
  'waterworks-trapping-rain-water': 'canal',
  'waterworks-largest-histogram-rectangle': 'canal',
  'anomaly-lab': 'laboratory',
  'anomaly-lab-find-duplicate-number': 'laboratory',
  'sorting-observatory': 'observatory',
  'sorting-observatory-selection-sort': 'observatory',
  'sorting-observatory-insertion-sort': 'observatory',
  'sorting-observatory-merge-sort': 'observatory',
  'sorting-observatory-quick-sort': 'observatory',
  'sorting-observatory-heap-sort': 'observatory',
  'two-pointers': 'hall',
  'sliding-window': 'lounge',
  'prefix-sum': 'kitchen',
  'hash-map': 'gallery',
  'sort-then-solve': 'utility',
  'binary-search': 'library',
  'monotonic-stack': 'store',
  'merge-intervals': 'dining',
  'top-k': 'store',
  'fast-slow-pointers': 'study',
  'reverse-linked-list': 'sleeping',
  trie: 'conservatory',
  'bit-manipulation': 'utility',
  'breadth-first-search': 'gallery',
  'depth-first-search': 'hall',
  'graph-coloring': 'lounge',
  'topological-sort': 'workshop',
  'union-find': 'store',
  'minimum-spanning-tree': 'conservatory',
  dijkstra: 'gallery',
  'greedy-choice': 'kitchen',
  backtracking: 'utility',
  'dynamic-programming': 'study',
  'divide-and-conquer': 'dining',
  array: 'hall',
  'dynamic-array': 'store',
  'linked-list': 'gallery',
  stack: 'lounge',
  queue: 'utility',
  'hash-table': 'kitchen',
  set: 'dining',
  'binary-search-tree': 'library',
  heap: 'workshop',
  graph: 'study',
  matrix: 'sleeping',
  string: 'conservatory',
};

const SCENE_RECIPE_PAIRS = [
  ['two-sum', 'ticket cubbies'],
  ['two-sum-ii', 'pointer penguins'],
  ['sorted-intersection', 'twin turnstiles'],
  ['merge-sorted-arrays', 'rear-loading crane'],
  ['move-zeroes', 'crate conveyor'],
  ['remove-duplicates', 'customs stamp desk'],
  ['reverse-array', 'mirror gloves'],
  ['rotate-array', 'railcar turntable'],
  ['next-permutation', 'control staircase'],
  ['maximum-sum-k', 'window train car'],
  ['max-subarray-k-drill', 'conductor baton grid'],
  ['longest-unique-substring', 'accordion car'],
  ['best-stock-profit', 'fare board'],
  ['jump-game', 'glowing platforms'],
  ['majority-element', 'ballot scale'],
  ['task-scheduler', 'cooldown board'],
  ['product-except-self', 'twin product belts'],
  ['maximum-product-subarray', 'twin signal flames'],
  ['container-most-water', 'canal walls'],
  ['trapping-rain-water', 'levee model'],
  ['largest-histogram-rectangle', 'permit skyline'],
  ['duplicate-and-missing', 'XOR workbench'],
  ['find-duplicate-number', 'numbered door loop'],
  ['bubble-sort', 'comet row'],
  ['selection-sort', 'minimum telescope'],
  ['insertion-sort', 'star-card hand'],
  ['merge-sort', 'mirror constellation'],
  ['quick-sort', 'pivot prism'],
  ['heap-sort', 'heap star dome'],
  ['two-pointers', 'brass pointer hands'],
  ['sliding-window', 'glowing picture window'],
  ['prefix-sum', 'numbered jar counter'],
  ['hash-map', 'brass mailbox wall'],
  ['sort-then-solve', 'ordered laundry piles'],
  ['binary-search', 'split bookcase'],
  ['monotonic-stack', 'leaning crate tower'],
  ['merge-intervals', 'overlapping ribbons'],
  ['top-k', 'trophy podium'],
  ['fast-slow-pointers', 'longcase clock'],
  ['reverse-linked-list', 'reversible necklace'],
  ['trie', 'letter branch tree'],
  ['bit-manipulation', 'binary switch bank'],
  ['breadth-first-search', 'ring of gallery doors'],
  ['depth-first-search', 'red thread spool'],
  ['graph-coloring', 'two-color toy blocks'],
  ['topological-sort', 'dependency bicycle'],
  ['union-find', 'colored extension cords'],
  ['minimum-spanning-tree', 'copper garden reel'],
  ['dijkstra', 'lantern path'],
  ['greedy-choice', 'shining fruit basket'],
  ['backtracking', 'hanging string maze'],
  ['dynamic-programming', 'puzzle drawers'],
  ['divide-and-conquer', 'layered cake'],
  ['array', 'numbered boot rail'],
  ['dynamic-array', 'expanding log rack'],
  ['linked-list', 'lantern chain'],
  ['stack', 'hearth log pile'],
  ['queue', 'mitten drying rail'],
  ['hash-table', 'spice drawers'],
  ['set', 'antler hook rack'],
  ['binary-search-tree', 'forking ladder library'],
  ['heap', 'pulley sack hoist'],
  ['graph', 'corded trail map'],
  ['matrix', 'patchwork quilt grid'],
  ['string', 'herb twine'],
] as const;

export const SCENE_OBJECT_KINDS: Readonly<Record<string, string>> =
  Object.fromEntries(SCENE_RECIPE_PAIRS);

const PRESET_FURNITURE: Readonly<Record<RoomPreset, readonly [string, string, string]>> = {
  hall: ['entry bench', 'memory console', 'woven runner'],
  lounge: ['curved sofa', 'reading lamp', 'patterned rug'],
  kitchen: ['oak counter', 'wall shelves', 'tiled runner'],
  gallery: ['display cabinet', 'portrait light', 'gallery runner'],
  utility: ['utility cabinet', 'memory machine', 'canvas runner'],
  library: ['book wall', 'reading chair', 'library lamp'],
  store: ['storage shelves', 'stacked crates', 'warehouse runner'],
  dining: ['long dining table', 'carved sideboard', 'woven rug'],
  study: ['writing desk', 'map cabinet', 'desk rug'],
  sleeping: ['story bed', 'tall dresser', 'bedside rug'],
  conservatory: ['glass planter', 'garden bench', 'garden runner'],
  workshop: ['maker bench', 'tool wall', 'workshop runner'],
  'city-gate': ['café counter', 'arrival turnstiles', 'compass medallion'],
  'rail-workshop': ['repair workbench', 'cargo conveyor', 'rail runner'],
  railcar: ['window bank', 'conductor console', 'carpet runner'],
  station: ['station clock', 'ticket kiosk', 'platform runner'],
  forge: ['product furnace', 'brass anvil', 'forge medallion'],
  canal: ['canal works', 'control valve', 'canal runner'],
  laboratory: ['laboratory bench', 'specimen console', 'laboratory medallion'],
  observatory: ['observatory console', 'brass telescope', 'constellation medallion'],
};

const PRESET_ATLAS_CELLS: Readonly<Record<RoomPreset, readonly [number, number | null, number]>> = {
  hall: [4, null, 3],
  lounge: [5, null, 3],
  kitchen: [6, null, 3],
  gallery: [7, null, 3],
  utility: [8, null, 3],
  library: [9, null, 3],
  store: [10, null, 3],
  dining: [11, null, 3],
  study: [12, null, 3],
  sleeping: [13, null, 3],
  conservatory: [14, null, 3],
  workshop: [15, null, 3],
  'city-gate': [6, 7, 4],
  'rail-workshop': [8, null, 5],
  railcar: [9, null, 5],
  station: [10, 11, 5],
  forge: [12, null, 4],
  canal: [13, null, 5],
  laboratory: [14, null, 4],
  observatory: [15, null, 4],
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

const CABIN_SCENE_REGIONS: Readonly<
  Record<string, { x: number; y: number; width: number; height: number }>
> = {
  array: { x: 0, y: 0.27, width: 0.27, height: 0.23 },
  'dynamic-array': { x: 0.27, y: 0.28, width: 0.2, height: 0.2 },
  'linked-list': { x: 0.87, y: 0, width: 0.13, height: 0.36 },
  stack: { x: 0.47, y: 0.29, width: 0.23, height: 0.23 },
  queue: { x: 0.72, y: 0.3, width: 0.28, height: 0.22 },
  'hash-table': { x: 0, y: 0.48, width: 0.27, height: 0.29 },
  set: { x: 0.25, y: 0.48, width: 0.19, height: 0.27 },
  'binary-search-tree': { x: 0.42, y: 0.48, width: 0.19, height: 0.31 },
  heap: { x: 0.59, y: 0.46, width: 0.18, height: 0.38 },
  graph: { x: 0.75, y: 0.48, width: 0.25, height: 0.25 },
  matrix: { x: 0, y: 0.75, width: 0.27, height: 0.24 },
  string: { x: 0.27, y: 0.75, width: 0.36, height: 0.24 },
};

const CABIN_FURNITURE_REGIONS = {
  leftWalls: [
    { x: 0, y: 0, width: 0.19, height: 0.3 },
    { x: 0.2, y: 0, width: 0.21, height: 0.3 },
  ],
  floorPieces: [
    { x: 0.34, y: 0, width: 0.32, height: 0.3 },
    { x: 0.63, y: 0, width: 0.28, height: 0.3 },
  ],
} as const;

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

const furnitureFor = (
  palace: PalaceDefinition,
  room: PalaceRoom,
  preset: RoomPreset,
  roomIndex: number,
): PlacedProp[] => {
  const labels = PRESET_FURNITURE[preset];
  const atlas = PALACE_VISUALS[palace.id]!.environmentAtlas;
  const cells = PRESET_ATLAS_CELLS[preset];
  const atlasSprite = (index: number): SpriteAtlasDefinition => ({
    src: atlas,
    columns: 4,
    rows: 4,
    index,
  });
  const compactSecondary = /lamp|light|valve|anvil|telescope|console/i.test(labels[1]);
  const secondaryWallMounted = /wall|shelves|gantry|window/i.test(labels[1]);
  const mainSprite = palace.id === 'data-structures-cabin' ? undefined : atlasSprite(cells[0]);
  const secondarySprite =
    palace.id === 'array-city' && cells[1] !== null ? atlasSprite(cells[1]) : undefined;
  const textileSprite: SpriteAtlasDefinition =
    palace.id === 'data-structures-cabin'
      ? {
          src: atlas,
          columns: 1,
          rows: 1,
          index: 0,
          region:
            CABIN_FURNITURE_REGIONS.floorPieces[
              roomIndex % CABIN_FURNITURE_REGIONS.floorPieces.length
            ],
        }
      : atlasSprite(cells[2]);
  const frameOnLeft = roomIndex % 2 === 0;
  const composition = roomCompositionFor(room.id);
  return [
    {
      id: `${room.id}-furniture-left`,
      kind: labels[0],
      label: labels[0],
      point: { x: 252 + (roomIndex % 3) * 14, y: 394 },
      width: palace.id === 'algorithms-house' ? 286 : 264,
      height: palace.id === 'algorithms-house' ? 232 : 216,
      layer: 'back',
      collision: { x: 132 + (roomIndex % 3) * 14, y: 350, width: 240, height: 68 },
      sprite: mainSprite,
      tint: room.accent,
      construction: mainSprite ? 'atlas-cluster' : 'crafted-furniture',
      shadow: { width: 220, depth: 34, opacity: 0.34 },
    },
    {
      id: `${room.id}-furniture-right`,
      kind: labels[1],
      label: labels[1],
      point: { x: 1028 - (roomIndex % 3) * 14, y: 398 },
      width: compactSecondary ? 150 : 224,
      height: compactSecondary ? 178 : 204,
      layer: 'back',
      collision: secondaryWallMounted
        ? undefined
        : {
            x: 1028 - (roomIndex % 3) * 14 - (compactSecondary ? 45 : 96),
            y: compactSecondary ? 366 : 358,
            width: compactSecondary ? 90 : 192,
            height: compactSecondary ? 58 : 74,
          },
      sprite: secondarySprite,
      tint: room.accent,
      construction: secondarySprite ? 'atlas-cluster' : 'crafted-furniture',
      shadow: {
        width: compactSecondary ? 92 : 180,
        depth: compactSecondary ? 26 : 32,
        opacity: 0.3,
      },
    },
    {
      id: `${room.id}-furniture-floor`,
      kind: labels[2],
      label: labels[2],
      point: { x: 640 + ((roomIndex % 3) - 1) * 32, y: 648 },
      width: palace.id === 'data-structures-cabin' ? 430 : 450,
      height: palace.id === 'data-structures-cabin' ? 142 : 132,
      layer: 'floor',
      sprite: textileSprite,
      tint: room.accent,
      construction: 'floor-textile',
      shadow: { width: 340, depth: 18, opacity: 0.12 },
    },
    {
      id: `${room.id}-interior-partition`,
      kind:
        palace.id === 'array-city'
          ? 'riveted cutaway bulkhead'
          : palace.id === 'data-structures-cabin'
            ? 'hewn timber partition wall'
            : 'carved manor partition wall',
      label: 'open room divider',
      point: { x: composition.partitionX, y: composition.partitionBottom },
      width: 58,
      height: composition.partitionBottom - 46,
      layer: 'back',
      collision: {
        x: composition.partitionX - 22,
        y: FLOOR_HORIZON,
        width: 44,
        height: composition.partitionBottom - FLOOR_HORIZON - 8,
      },
      tint: room.accent,
      construction: 'interior-partition',
      shadow: { width: 68, depth: 18, opacity: 0.2 },
    },
    {
      id: `${room.id}-practical-light`,
      kind:
        palace.id === 'data-structures-cabin'
          ? 'hanging lantern'
          : palace.id === 'array-city'
            ? 'cyan conduit lamp'
            : 'brass wall sconce',
      label: 'practical room light',
      point: { x: 850 - (roomIndex % 2) * 40, y: 258 },
      width: 86,
      height: 116,
      layer: 'back',
      tint: room.accent,
      construction: 'practical-light',
      shadow: { width: 60, depth: 12, opacity: 0.14 },
    },
    {
      id: `${room.id}-foreground-frame`,
      kind:
        palace.id === 'array-city'
          ? 'brass pressure pipe'
          : palace.id === 'data-structures-cabin'
            ? 'hewn foreground post'
            : 'carved foreground jamb',
      label: 'foreground room frame',
      point: { x: frameOnLeft ? 26 : 1254, y: 690 },
      width: 58,
      height: 230,
      layer: 'front',
      tint: room.accent,
      construction: 'foreground-frame',
      shadow: { width: 44, depth: 20, opacity: 0.24 },
    },
  ];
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
    props: furnitureFor(palace, room, preset, roomIndex),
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
