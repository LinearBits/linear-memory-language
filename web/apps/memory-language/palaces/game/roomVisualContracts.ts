import type { Facing } from './roomArt';

export type AtlasCharacter = 'ada' | 'bit';
export type AtlasFrame = 0 | 1 | 2 | 3;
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

type CellCrop = Readonly<{
  x: number;
  y: number;
  width: number;
  height: number;
}>;

const crop = (x: number, endX: number, y: number, height: number): CellCrop => ({
  x,
  y,
  width: endX - x,
  height,
});

const ATLAS_CROP_GUTTER = 0.008;

const CHARACTER_CELL_CROPS: Readonly<
  Record<
    Facing,
    Readonly<Record<AtlasCharacter, readonly [CellCrop, CellCrop, CellCrop, CellCrop]>>
  >
> = {
  down: {
    ada: [
      crop(0.32, 0.7, 0.06, 0.94),
      crop(0.29, 0.68, 0.06, 0.94),
      crop(0.28, 0.62, 0.06, 0.94),
      crop(0.18, 0.59, 0.06, 0.94),
    ],
    bit: [
      crop(0.7 + ATLAS_CROP_GUTTER, 0.99, 0.48, 0.51),
      crop(0.68 + ATLAS_CROP_GUTTER, 0.98, 0.48, 0.51),
      crop(0.62 + ATLAS_CROP_GUTTER, 0.93, 0.48, 0.51),
      crop(0.59 + ATLAS_CROP_GUTTER, 0.87, 0.48, 0.51),
    ],
  },
  left: {
    ada: [
      crop(0.34, 0.7, 0.08, 0.88),
      crop(0.28, 0.68, 0.08, 0.88),
      crop(0.2, 0.63, 0.08, 0.88),
      crop(0.17, 0.58, 0.08, 0.88),
    ],
    bit: [
      crop(0.7 + ATLAS_CROP_GUTTER, 0.99, 0.52, 0.46),
      crop(0.68 + ATLAS_CROP_GUTTER, 0.98, 0.52, 0.46),
      crop(0.63 + ATLAS_CROP_GUTTER, 0.94, 0.52, 0.46),
      crop(0.58 + ATLAS_CROP_GUTTER, 0.87, 0.52, 0.46),
    ],
  },
  right: {
    ada: [
      crop(0.3 + ATLAS_CROP_GUTTER, 0.72, 0.06, 0.9),
      crop(0.4 + ATLAS_CROP_GUTTER, 0.72, 0.06, 0.9),
      crop(0.4 + ATLAS_CROP_GUTTER, 0.75, 0.06, 0.9),
      crop(0.36 + ATLAS_CROP_GUTTER, 0.74, 0.06, 0.9),
    ],
    bit: [
      crop(0.02, 0.3, 0.46, 0.52),
      crop(0.12, 0.4, 0.46, 0.52),
      crop(0.12, 0.4, 0.46, 0.52),
      crop(0.07, 0.36, 0.46, 0.52),
    ],
  },
  up: {
    ada: [
      crop(0.32, 0.76, 0.04, 0.91),
      crop(0.3, 0.58, 0.04, 0.91),
      crop(0.25, 0.57, 0.04, 0.91),
      crop(0.22, 0.57, 0.04, 0.91),
    ],
    bit: [
      crop(0.76 + ATLAS_CROP_GUTTER, 0.99, 0.5, 0.48),
      crop(0.58 + ATLAS_CROP_GUTTER, 0.86, 0.5, 0.48),
      crop(0.57 + ATLAS_CROP_GUTTER, 0.87, 0.5, 0.48),
      crop(0.57 + ATLAS_CROP_GUTTER, 0.86, 0.5, 0.48),
    ],
  },
};

const FACING_ROW: Readonly<Record<Facing, number>> = {
  down: 0,
  left: 1,
  right: 2,
  up: 3,
};

export const characterAtlasRegion = (
  facing: Facing,
  frame: AtlasFrame,
  character: AtlasCharacter,
): VisualRect => {
  const cell = CHARACTER_CELL_CROPS[facing][character][frame];
  return {
    x: (frame + cell.x) / 4,
    y: (FACING_ROW[facing] + cell.y) / 4,
    width: cell.width / 4,
    height: cell.height / 4,
  };
};

export const visualRectsOverlap = (left: VisualRect, right: VisualRect) =>
  left.x < right.x + right.width &&
  left.x + left.width > right.x &&
  left.y < right.y + right.height &&
  left.y + left.height > right.y;
