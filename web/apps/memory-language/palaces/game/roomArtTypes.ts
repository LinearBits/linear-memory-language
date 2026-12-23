import type { MemoryScene, PalaceDefinition, PalaceRoom } from '../palaces';
import type { Facing, PalaceDestination } from './palaceNavigation';
import type { RoomMemoryIdentity } from './roomIdentity';
import type { Point, Rect } from './roomEngine';

export const ROOM_WIDTH = 1280;
export const ROOM_HEIGHT = 720;
export const FLOOR_HORIZON = 318;
export const ROOM_WALKABLE: Rect = { x: 64, y: FLOOR_HORIZON, width: 1152, height: 352 };

export type { Facing };
export type PropLayer = 'floor' | 'back' | 'front';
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

export type RoomGeometry = {
  shell: 'riveted-bays' | 'paneled-manor' | 'timber-frame';
  windowStyle: 'arched-city' | 'tall-casement' | 'diamond-cabin';
  windowCount: 1 | 2 | 3 | 4;
  wallBays: number;
  ceilingBeams: number;
  wainscotHeight: number;
  floorInset: number;
  detailSeed: number;
};

export type WallMaterial =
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

export type WallBayStyle =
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

export type WallMotifKind =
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

export type WainscotPattern =
  | 'plain'
  | 'inset'
  | 'slatted'
  | 'riveted'
  | 'tiled'
  | 'bookmatched'
  | 'stone-band';

export type DoorStyle = 'city-airlock' | 'manor-arch' | 'cabin-plank';

export type WallProfile = {
  material: WallMaterial;
  bayStyle: WallBayStyle;
  motif: WallMotifKind;
  wainscot: WainscotPattern;
};

export type WallIdentity = WallProfile & {
  doorStyle: DoorStyle;
  motifVariant: 0 | 1 | 2 | 3;
  featureBay: 'left' | 'center' | 'right';
  detailSeed: number;
  signature: string;
};

export type RoomComposition = {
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

export type PropConstruction =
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

export type { PalaceDefinition, PalaceRoom, MemoryScene, Point, Rect };
