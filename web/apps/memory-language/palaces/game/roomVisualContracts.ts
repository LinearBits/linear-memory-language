import type { Facing } from './roomArt';

export type AtlasCharacter = 'ada' | 'bit';
/** The three walking frames; the atlas's first column paints Ada without Bit. */
export type AtlasFrame = 1 | 2 | 3;
export type VisualRect = Readonly<{
  x: number;
  y: number;
  width: number;
  height: number;
}>;

export const ROOM_DOOR_MAX_DEPTH = 100;
const ROOM_DOOR_SILHOUETTE_DEPTH = 96;
export const ROOM_SIDE_WALL_MIN_DEPTH = 108;
export const ROOM_SIDE_WALL_DEPTH = 112;

export const ROOM_COMPANION_RENDER_ORDER = ['bit', 'luna'] as const;

const DOOR_OUTER_WIDTH = 88;
const DOOR_LEAF_WIDTH = 64;
const DOOR_LEAF_INSET = 10;
const DOOR_JAMB_WIDTH = 8;

export const getRoomDoorLayout = (side: 'left' | 'right', roomWidth: number) => {
  const left = side === 'left';
  const silhouetteX = left ? 0 : roomWidth - ROOM_DOOR_SILHOUETTE_DEPTH;
  const outerX = left ? 0 : roomWidth - DOOR_OUTER_WIDTH;
  const leafX = left ? DOOR_LEAF_INSET : roomWidth - DOOR_LEAF_INSET - DOOR_LEAF_WIDTH;
  const jambX = left ? DOOR_OUTER_WIDTH : roomWidth - ROOM_DOOR_SILHOUETTE_DEPTH;
  const labelX = left ? 8 : roomWidth - 88;
  return {
    silhouette: {
      x: silhouetteX,
      y: 350,
      width: ROOM_DOOR_SILHOUETTE_DEPTH,
      height: 308,
    },
    outer: { x: outerX, y: 358, width: DOOR_OUTER_WIDTH, height: 270 },
    leaf: { x: leafX, y: 376, width: DOOR_LEAF_WIDTH, height: 238 },
    jamb: { x: jambX, y: 350, width: DOOR_JAMB_WIDTH, height: 298 },
    threshold: {
      points: left
        ? [
            { x: 4, y: 610 },
            { x: 76, y: 610 },
            { x: 96, y: 648 },
            { x: 0, y: 648 },
          ]
        : [
            { x: roomWidth - 76, y: 610 },
            { x: roomWidth - 4, y: 610 },
            { x: roomWidth, y: 648 },
            { x: roomWidth - 96, y: 648 },
          ],
    },
    label: { x: labelX, y: 628, width: 80, height: 30 },
    labelCenterX: left ? 48 : roomWidth - 48,
  } as const;
};

/** Width and height of the Ada and Bit atlas; the frames below are measured in its pixels. */
export const CHARACTER_ATLAS_SIZE = 1254;

type AtlasPoint = readonly [x: number, y: number];
type AtlasBox = readonly [left: number, top: number, right: number, bottom: number];
type FramePair = Readonly<{
  ada: AtlasBox;
  bit: AtlasBox;
  /** Top to bottom between the two: Ada is painted left of this line, Bit right of it. */
  divider: readonly AtlasPoint[];
}>;

/**
 * Ada and Bit are painted as one group per frame, close enough that their
 * boxes overlap, so each frame also carries the line that parts them. The
 * `right` row paints Bit over Ada's coat; `right` mirrors `left` instead.
 */
const CHARACTER_FRAMES: Readonly<
  Record<Exclude<Facing, 'right'>, Readonly<Record<AtlasFrame, FramePair>>>
> = {
  down: {
    1: {
      ada: [415, 52, 528, 311],
      bit: [527, 192, 609, 310],
      divider: [
        [550, 52],
        [511, 311],
      ],
    },
    2: {
      ada: [703, 53, 820, 316],
      bit: [827, 192, 906, 309],
      divider: [
        [839, 53],
        [813, 316],
      ],
    },
    3: {
      ada: [998, 65, 1115, 321],
      bit: [1118, 197, 1200, 311],
      divider: [
        [1131, 65],
        [1105, 321],
      ],
    },
  },
  left: {
    1: {
      ada: [400, 357, 518, 594],
      bit: [513, 492, 618, 610],
      divider: [
        [518, 357],
        [518, 530],
        [512, 550],
        [513, 565],
        [520, 610],
      ],
    },
    2: {
      ada: [697, 361, 816, 594],
      bit: [806, 497, 905, 615],
      divider: [
        [816, 361],
        [816, 528],
        [806, 550],
        [806, 558],
        [812, 566],
        [816, 590],
        [816, 615],
      ],
    },
    3: {
      ada: [990, 370, 1110, 597],
      bit: [1101, 502, 1197, 615],
      divider: [
        [1110, 370],
        [1109, 530],
        [1106, 540],
        [1101, 552],
        [1101, 562],
        [1107, 570],
        [1112, 590],
        [1112, 615],
      ],
    },
  },
  up: {
    1: {
      ada: [404, 932, 524, 1191],
      bit: [499, 1074, 573, 1200],
      divider: [
        [567, 932],
        [487, 1200],
      ],
    },
    2: {
      ada: [705, 937, 828, 1194],
      bit: [815, 1079, 893, 1202],
      divider: [
        [896, 937],
        [790, 1202],
      ],
    },
    3: {
      ada: [1002, 940, 1120, 1192],
      bit: [1099, 1073, 1174, 1197],
      divider: [
        [1172, 940],
        [1082, 1197],
      ],
    },
  },
};

const dividerXAt = (divider: readonly AtlasPoint[], y: number): number => {
  const next = divider.findIndex((point) => point[1] >= y);
  if (next < 0) return divider[divider.length - 1]![0];
  const [endX, endY] = divider[next]!;
  if (next === 0 || endY === y) return endX;
  const [startX, startY] = divider[next - 1]!;
  return startX + ((endX - startX) * (y - startY)) / (endY - startY);
};

const framePair = (facing: Facing, frame: AtlasFrame): FramePair =>
  CHARACTER_FRAMES[facing === 'right' ? 'left' : facing][frame];

/** Whether this facing is drawn from the opposite one, flipped. */
export const characterIsMirrored = (facing: Facing): boolean => facing === 'right';

/** The character's box in the atlas, as fractions of it. */
export const characterAtlasRegion = (
  facing: Facing,
  frame: AtlasFrame,
  character: AtlasCharacter,
): VisualRect => {
  const [left, top, right, bottom] = framePair(facing, frame)[character];
  return {
    x: left / CHARACTER_ATLAS_SIZE,
    y: top / CHARACTER_ATLAS_SIZE,
    width: (right - left) / CHARACTER_ATLAS_SIZE,
    height: (bottom - top) / CHARACTER_ATLAS_SIZE,
  };
};

/** The part of that box that is this character and not its neighbor, as a closed polygon. */
export const characterAtlasOutline = (
  facing: Facing,
  frame: AtlasFrame,
  character: AtlasCharacter,
): readonly Readonly<{ x: number; y: number }>[] => {
  const pair = framePair(facing, frame);
  const [left, top, right, bottom] = pair[character];
  const rows = [
    top,
    ...pair.divider.map((point) => point[1]).filter((y) => y > top && y < bottom),
    bottom,
  ];
  const clamp = (x: number) => Math.max(left, Math.min(right, x));
  const edge = rows.map((y) => [clamp(dividerXAt(pair.divider, y)), y] as const);
  const far = character === 'ada' ? left : right;
  return [[far, top] as const, ...edge, [far, bottom] as const].map(([x, y]) => ({
    x: x / CHARACTER_ATLAS_SIZE,
    y: y / CHARACTER_ATLAS_SIZE,
  }));
};

export const visualRectsOverlap = (left: VisualRect, right: VisualRect) =>
  left.x < right.x + right.width &&
  left.x + left.width > right.x &&
  left.y < right.y + right.height &&
  left.y + left.height > right.y;
