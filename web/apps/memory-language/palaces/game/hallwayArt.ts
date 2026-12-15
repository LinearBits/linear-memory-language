import type { PalaceDefinition, PalaceRoom } from '../palaces';
import {
  PALACE_VISUALS,
  ROOM_HEIGHT,
  ROOM_WIDTH,
  type DoorStyle,
  type PalaceVisualIdentity,
  type RoomLightSpec,
} from './roomArt';
import {
  getAdjacentHallwayDestination,
  getHallDoorAddress,
  getHallDoorRow,
  getHallDoorX,
  getHallDoorY,
  getHallWingCount,
  getHallWingRoomIndexes,
  getInitialHallwayDestination,
  getRoomEntryDestination,
  type HallDoorAddress,
  type HallSide,
  type HallWingDirection,
  type PalaceDestination,
} from './palaceNavigation';
import { containsPoint, distance, type Point, type Rect } from './roomEngine';

export const HALLWAY_WIDTH = ROOM_WIDTH;
export const HALLWAY_HEIGHT = ROOM_HEIGHT;
export const HALLWAY_HORIZON = 318;
const HALLWAY_WALKABLE: Rect = {
  x: 64,
  y: HALLWAY_HORIZON,
  width: 1152,
  height: 352,
};

type HallwayTheme = {
  wallNear: string;
  wallFar: string;
  floorNear: string;
  floorFar: string;
  trim: string;
  runner: string;
  doorStyle: DoorStyle;
  architecture: 'riveted-transit' | 'storybook-manor' | 'timber-lodge';
};

export type HallwayDoorArt = {
  kind: 'room-door';
  id: string;
  address: HallDoorAddress;
  room: PalaceRoom;
  side: HallSide;
  row: number;
  point: Point;
  approach: Point;
  trigger: Rect;
  hitArea: Rect;
  width: number;
  height: number;
  scale: number;
  destination: PalaceDestination;
  style: DoorStyle;
  accent: string;
};

export type HallwayWingPortalArt = {
  kind: 'wing-portal';
  id: string;
  direction: HallWingDirection;
  targetWingIndex: number;
  point: Point;
  approach: Point;
  trigger: Rect;
  hitArea: Rect;
  destination: PalaceDestination;
  label: string;
};

export type HallwayTarget = HallwayDoorArt | HallwayWingPortalArt;

type HallwayResidentKind =
  | 'signal-heron'
  | 'parcel-bot'
  | 'star-moth'
  | 'clockwork-whale'
  | 'moon-cat'
  | 'owl-librarian'
  | 'mouse-knight'
  | 'tea-witch'
  | 'map-fox'
  | 'goat-carpenter'
  | 'story-bear';

export type HallwayResidentArt = {
  id: string;
  kind: HallwayResidentKind;
  name: string;
  epithet: string;
  keepsake: string;
  greeting: string;
  point: Point;
  footprint: Rect;
  scale: number;
  facing: 'left' | 'right';
  primary: string;
  secondary: string;
  accent: string;
};

export type HallwayArtDirection = {
  palaceId: string;
  wingIndex: number;
  wingCount: number;
  roomIndexes: readonly number[];
  identity: PalaceVisualIdentity;
  theme: HallwayTheme;
  title: string;
  subtitle: string;
  walkable: Rect;
  spawn: Point;
  resident: HallwayResidentArt;
  doors: readonly HallwayDoorArt[];
  portals: readonly HallwayWingPortalArt[];
  obstacles: readonly Rect[];
  lights: readonly RoomLightSpec[];
};

const HALLWAY_THEMES: Readonly<Record<PalaceVisualIdentity['theme'], HallwayTheme>> = {
  'celestial-noir': {
    wallNear: '#07182d',
    wallFar: '#102d4a',
    floorNear: '#07111f',
    floorFar: '#234a68',
    trim: '#b98b3f',
    runner: '#123f61',
    doorStyle: 'city-airlock',
    architecture: 'riveted-transit',
  },
  'brass-storybook': {
    wallNear: '#2b1b19',
    wallFar: '#78573f',
    floorNear: '#211716',
    floorFar: '#755234',
    trim: '#c79b61',
    runner: '#274d59',
    doorStyle: 'manor-arch',
    architecture: 'storybook-manor',
  },
  'alpine-handcrafted': {
    wallNear: '#241711',
    wallFar: '#654125',
    floorNear: '#1c1511',
    floorFar: '#56351f',
    trim: '#9f6d39',
    runner: '#31564b',
    doorStyle: 'cabin-plank',
    architecture: 'timber-lodge',
  },
};

const rowScale = (row: number) => [0.64, 0.82, 1][row] ?? 1;

type ResidentIdentity = Omit<HallwayResidentArt, 'id' | 'point' | 'footprint' | 'scale' | 'facing'>;

const HALLWAY_RESIDENTS: Readonly<Record<string, readonly ResidentIdentity[]>> = {
  'array-city': [
    {
      kind: 'signal-heron',
      name: 'Captain Pin',
      epithet: 'Heron of the First Signal',
      keepsake: 'three-lamp conductor baton',
      greeting: 'Count the lamps before you choose a door.',
      primary: '#2f7899',
      secondary: '#132b49',
      accent: '#ffd368',
    },
    {
      kind: 'parcel-bot',
      name: 'Pip-07',
      epithet: 'Midnight Parcel Porter',
      keepsake: 'tower of numbered parcels',
      greeting: 'Every parcel has exactly one address.',
      primary: '#b56d36',
      secondary: '#24324d',
      accent: '#72edff',
    },
    {
      kind: 'star-moth',
      name: 'Mira Quillwing',
      epithet: 'Cartographer of Lost Indices',
      keepsake: 'constellation map wheel',
      greeting: 'The bright index is never where it first appears.',
      primary: '#7654a6',
      secondary: '#26335f',
      accent: '#ffe188',
    },
    {
      kind: 'clockwork-whale',
      name: 'Tock',
      epithet: 'The Pocket-Sky Whale',
      keepsake: 'copper tide clock',
      greeting: 'Listen for the smallest tick in the largest room.',
      primary: '#397b91',
      secondary: '#18334d',
      accent: '#f2b64d',
    },
    {
      kind: 'moon-cat',
      name: 'Madam Nines',
      epithet: 'Moon-Market Keymonger',
      keepsake: 'nine silver keys and a crescent lantern',
      greeting: 'A repeated key always leaves a silver scratch.',
      primary: '#40537e',
      secondary: '#171c37',
      accent: '#92edff',
    },
  ],
  'algorithms-house': [
    {
      kind: 'owl-librarian',
      name: 'Professor Hush',
      epithet: 'Keeper of the Whispering Index',
      keepsake: 'book with an eye-shaped clasp',
      greeting: 'Open only the page the invariant permits.',
      primary: '#8b5f43',
      secondary: '#3b2930',
      accent: '#e9c878',
    },
    {
      kind: 'mouse-knight',
      name: 'Sir Crumbwell',
      epithet: 'Knight of the Split Stair',
      keepsake: 'cheese shield divided in half',
      greeting: 'Choose one half, then defend it.',
      primary: '#8d8077',
      secondary: '#354458',
      accent: '#f0c866',
    },
    {
      kind: 'tea-witch',
      name: 'Auntie Loop',
      epithet: 'Witch of the Bottomless Teapot',
      keepsake: 'teapot that pours upward',
      greeting: 'Stop stirring when the state repeats.',
      primary: '#684d78',
      secondary: '#2f2438',
      accent: '#92d8bd',
    },
    {
      kind: 'map-fox',
      name: 'Atlas Ember',
      epithet: 'Fox of the Folded Maze',
      keepsake: 'living map wrapped around his tail',
      greeting: 'Mark the path before the maze folds again.',
      primary: '#b65f32',
      secondary: '#433047',
      accent: '#f4cf74',
    },
  ],
  'data-structures-cabin': [
    {
      kind: 'goat-carpenter',
      name: 'Mossbeard Mae',
      epithet: 'Joiner of Impossible Shelves',
      keepsake: 'golden square and crooked hammer',
      greeting: 'Every shelf remembers what it supports.',
      primary: '#7f684e',
      secondary: '#315346',
      accent: '#e8b95d',
    },
    {
      kind: 'story-bear',
      name: 'Old Cedar',
      epithet: 'Bear of the Nested Tales',
      keepsake: 'tiny cabin book inside a larger book',
      greeting: 'The last tale opened is the first tale closed.',
      primary: '#76513b',
      secondary: '#3f4638',
      accent: '#e5bd74',
    },
  ],
};

const hallwayResidentArt = (palace: PalaceDefinition, wingIndex: number): HallwayResidentArt => {
  const residents = (HALLWAY_RESIDENTS[palace.id] ?? HALLWAY_RESIDENTS['algorithms-house'])!;
  const identity = residents[wingIndex % residents.length]!;
  const onLeft = wingIndex % 2 === 0;
  const point = { x: onLeft ? 520 : 760, y: 526 };
  return {
    ...identity,
    id: `${palace.id}-wing-${wingIndex + 1}-${identity.kind}`,
    point,
    footprint: {
      x: point.x - 27,
      y: point.y - 13,
      width: 54,
      height: 28,
    },
    scale: 0.92,
    facing: onLeft ? 'right' : 'left',
  };
};

const hallwaySideObstacles = (): Rect[] => [
  { x: 64, y: 318, width: 286, height: 110 },
  { x: 930, y: 318, width: 286, height: 110 },
  { x: 64, y: 428, width: 168, height: 116 },
  { x: 1048, y: 428, width: 168, height: 116 },
  { x: 64, y: 544, width: 44, height: 126 },
  { x: 1172, y: 544, width: 44, height: 126 },
];

const hallwayDoorArt = (
  palace: PalaceDefinition,
  roomIndex: number,
  style: DoorStyle,
): HallwayDoorArt => {
  const address = getHallDoorAddress(roomIndex);
  const room = palace.rooms[roomIndex]!;
  const row = getHallDoorRow(address);
  const scale = rowScale(row);
  const approach = { x: getHallDoorX(address), y: getHallDoorY(address) };
  const width = 124 * scale;
  const height = 200 * scale;
  const gap = row === 2 ? 22 : 30;
  const point = {
    x: address.side === 'left' ? approach.x - gap - width / 2 : approach.x + gap + width / 2,
    y: approach.y + 17,
  };
  return {
    kind: 'room-door',
    id: `hall-room-${room.id}`,
    address,
    room,
    side: address.side,
    row,
    point,
    approach,
    trigger: {
      x: approach.x - 34,
      y: approach.y - 42,
      width: 68,
      height: 84,
    },
    hitArea: {
      x: point.x - width / 2 - 14,
      y: point.y - height - 18,
      width: width + 28,
      height: height + 46,
    },
    width,
    height,
    scale,
    destination: getRoomEntryDestination(address),
    style,
    accent: room.accent,
  };
};

const wingPortalArt = (
  palace: PalaceDefinition,
  wingIndex: number,
  direction: HallWingDirection,
): HallwayWingPortalArt | null => {
  const destination = getAdjacentHallwayDestination(wingIndex, direction, palace.rooms.length);
  if (!destination || destination.location.kind !== 'hallway') return null;
  const targetWingIndex = destination.location.wingIndex;
  if (direction === 'next') {
    return {
      kind: 'wing-portal',
      id: `hall-wing-${wingIndex}-next`,
      direction,
      targetWingIndex,
      point: { x: 640, y: 342 },
      approach: { x: 640, y: 346 },
      trigger: { x: 548, y: 318, width: 184, height: 48 },
      hitArea: { x: 510, y: 118, width: 260, height: 254 },
      destination,
      label: `Continue to wing ${targetWingIndex + 1}`,
    };
  }
  return {
    kind: 'wing-portal',
    id: `hall-wing-${wingIndex}-previous`,
    direction,
    targetWingIndex,
    point: { x: 640, y: 648 },
    approach: { x: 640, y: 640 },
    trigger: { x: 514, y: 626, width: 252, height: 44 },
    hitArea: { x: 394, y: 606, width: 492, height: 86 },
    destination,
    label: `Return to wing ${targetWingIndex + 1}`,
  };
};

const hallwayLights = (
  palace: PalaceDefinition,
  doors: readonly HallwayDoorArt[],
): RoomLightSpec[] => [
  {
    id: `hall-wing-end-light`,
    kind: palace.id === 'array-city' ? 'machine' : 'window',
    point: { x: 640, y: 310 },
    radiusX: 420,
    radiusY: 190,
    color: palace.palette.glow,
    intensity: palace.id === 'array-city' ? 0.26 : 0.17,
  },
  ...doors.slice(0, 2).map((door) => ({
    id: `${door.id}-light`,
    kind: 'lamp' as const,
    point: { x: door.approach.x, y: door.approach.y - 82 },
    radiusX: 150,
    radiusY: 105,
    color: door.accent,
    intensity: 0.13,
  })),
];

export const resolveHallwayArt = (
  palace: PalaceDefinition,
  requestedWingIndex: number,
): HallwayArtDirection => {
  const wingCount = getHallWingCount(palace.rooms.length);
  const wingIndex = Math.min(Math.max(0, requestedWingIndex), Math.max(0, wingCount - 1));
  const identity = (PALACE_VISUALS[palace.id] ?? PALACE_VISUALS['algorithms-house'])!;
  const theme = HALLWAY_THEMES[identity.theme];
  const roomIndexes = getHallWingRoomIndexes(palace.rooms.length, wingIndex);
  const doors = roomIndexes.map((roomIndex) => hallwayDoorArt(palace, roomIndex, theme.doorStyle));
  const resident = hallwayResidentArt(palace, wingIndex);
  const portals = (['previous', 'next'] as const)
    .map((direction) => wingPortalArt(palace, wingIndex, direction))
    .filter((portal): portal is HallwayWingPortalArt => portal !== null);
  const initialSpawn = getInitialHallwayDestination().spawn;
  return {
    palaceId: palace.id,
    wingIndex,
    wingCount,
    roomIndexes,
    identity,
    theme,
    title: `${palace.name} Hallway`,
    subtitle: `Wing ${wingIndex + 1} of ${wingCount}`,
    walkable: HALLWAY_WALKABLE,
    spawn: wingIndex === 0 ? initialSpawn : { x: 640, y: 586 },
    resident,
    doors,
    portals,
    obstacles: [...hallwaySideObstacles(), resident.footprint],
    lights: hallwayLights(palace, doors),
  };
};

export const hallwayObstacles = (hallway: HallwayArtDirection): Rect[] => [...hallway.obstacles];

export const getHallwayTargets = (hallway: HallwayArtDirection): readonly HallwayTarget[] => [
  ...hallway.doors,
  ...hallway.portals,
];

export const hitTestHallwayTarget = (
  hallway: HallwayArtDirection,
  point: Point,
): HallwayTarget | null => {
  const hits = getHallwayTargets(hallway).filter((target) => containsPoint(target.hitArea, point));
  return (
    hits.sort(
      (left, right) => distance(left.approach, point) - distance(right.approach, point),
    )[0] ?? null
  );
};

export const nearestHallwayTarget = (
  hallway: HallwayArtDirection,
  point: Point,
  maximumDistance = 88,
): HallwayTarget | null => {
  const targets = getHallwayTargets(hallway)
    .map((target) => ({ target, distance: distance(target.approach, point) }))
    .filter((candidate) => candidate.distance <= maximumDistance)
    .sort((left, right) => left.distance - right.distance);
  return targets[0]?.target ?? null;
};

export const hallwayTargetEntered = (target: HallwayTarget, point: Point) =>
  containsPoint(target.trigger, point);
