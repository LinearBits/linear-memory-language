import { describe, expect, it } from 'vitest';
import { ROOM_HEIGHT, ROOM_WIDTH, resolveRoomArt, type Facing } from './roomArt';
import {
  characterAtlasOutline,
  characterAtlasRegion,
  getRoomDoorLayout,
  ROOM_COMPANION_RENDER_ORDER,
  ROOM_DOOR_MAX_DEPTH,
  ROOM_SIDE_WALL_DEPTH,
  ROOM_SIDE_WALL_MIN_DEPTH,
  visualRectsOverlap,
  type AtlasFrame,
  type VisualRect,
} from './roomVisualContracts';
import { PALACES } from '../palaces';

const FACING: readonly Facing[] = ['down', 'left', 'right', 'up'];
const FRAMES: readonly AtlasFrame[] = [1, 2, 3];

const expectInside = (inner: VisualRect, outer: VisualRect) => {
  expect(inner.x).toBeGreaterThanOrEqual(outer.x);
  expect(inner.y).toBeGreaterThanOrEqual(outer.y);
  expect(inner.x + inner.width).toBeLessThanOrEqual(outer.x + outer.width + 1e-9);
  expect(inner.y + inner.height).toBeLessThanOrEqual(outer.y + outer.height + 1e-9);
};

/** Where a horizontal line crosses a closed outline, leftmost and rightmost. */
const spanAt = (
  outline: ReturnType<typeof characterAtlasOutline>,
  y: number,
): readonly [number, number] | null => {
  const crossings = outline.flatMap((from, index) => {
    const to = outline[(index + 1) % outline.length]!;
    if (from.y === to.y || y < Math.min(from.y, to.y) || y > Math.max(from.y, to.y)) return [];
    return [from.x + ((to.x - from.x) * (y - from.y)) / (to.y - from.y)];
  });
  return crossings.length ? [Math.min(...crossings), Math.max(...crossings)] : null;
};

describe('room visual regression contracts', () => {
  it('keeps each door below 100 logical pixels and flush with its room edge', () => {
    for (const side of ['left', 'right'] as const) {
      const layout = getRoomDoorLayout(side, ROOM_WIDTH);
      expect(layout.silhouette.width).toBeLessThan(ROOM_DOOR_MAX_DEPTH);
      if (side === 'left') expect(layout.outer.x).toBe(0);
      if (side === 'right') expect(layout.outer.x + layout.outer.width).toBe(ROOM_WIDTH);

      for (const part of [layout.outer, layout.leaf, layout.jamb, layout.label]) {
        expectInside(part, layout.silhouette);
      }
      for (const point of layout.threshold.points) {
        expect(point.x).toBeGreaterThanOrEqual(layout.silhouette.x);
        expect(point.x).toBeLessThanOrEqual(layout.silhouette.x + layout.silhouette.width);
        expect(point.y).toBeGreaterThanOrEqual(layout.silhouette.y);
        expect(point.y).toBeLessThanOrEqual(layout.silhouette.y + layout.silhouette.height);
      }
    }
  });

  it('keeps substantial enclosing walls on both room edges', () => {
    expect(ROOM_SIDE_WALL_DEPTH).toBeGreaterThanOrEqual(ROOM_SIDE_WALL_MIN_DEPTH);
    expect(ROOM_SIDE_WALL_DEPTH).toBeLessThan(ROOM_WIDTH / 4);
    expect(ROOM_SIDE_WALL_DEPTH).toBeLessThan(ROOM_HEIGHT);
  });

  it('never samples Ada and Bit from overlapping atlas pixels', () => {
    for (const facing of FACING) {
      for (const frame of FRAMES) {
        const ada = characterAtlasOutline(facing, frame, 'ada');
        const bit = characterAtlasOutline(facing, frame, 'bit');
        for (let y = 0.5; y < 1254; y += 1) {
          const adaSpan = spanAt(ada, y / 1254);
          const bitSpan = spanAt(bit, y / 1254);
          if (!adaSpan || !bitSpan) continue;
          expect(adaSpan[1], `${facing} frame ${frame} row ${y}`).toBeLessThanOrEqual(
            bitSpan[0] + 1e-9,
          );
        }
        for (const region of (['ada', 'bit'] as const).map((who) =>
          characterAtlasRegion(facing, frame, who),
        )) {
          expect(region.x).toBeGreaterThanOrEqual(0);
          expect(region.y).toBeGreaterThanOrEqual(0);
          expect(region.x + region.width).toBeLessThanOrEqual(1);
          expect(region.y + region.height).toBeLessThanOrEqual(1);
        }
      }
    }
  });

  it('keeps the whole of each character: head, both sides, and feet', () => {
    // Painted bounds in the atlas's own pixels, read from its alpha channel.
    const painted = {
      ada: { down: [415, 52, 528, 311], left: [400, 357, 518, 594], up: [404, 932, 524, 1191] },
      bit: { down: [527, 192, 609, 310], left: [514, 492, 618, 610], up: [499, 1074, 573, 1200] },
    } as const;
    for (const who of ['ada', 'bit'] as const) {
      for (const facing of ['down', 'left', 'up'] as const) {
        const [left, top, right, bottom] = painted[who][facing];
        expectInside(
          {
            x: left / 1254,
            y: top / 1254,
            width: (right - left) / 1254,
            height: (bottom - top) / 1254,
          },
          characterAtlasRegion(facing, 1, who),
        );
      }
      expect(characterAtlasRegion('right', 1, who)).toEqual(characterAtlasRegion('left', 1, who));
    }
  });

  it('renders exactly the two named cat companions once each', () => {
    expect(ROOM_COMPANION_RENDER_ORDER).toEqual(['bit', 'luna']);
    expect(new Set(ROOM_COMPANION_RENDER_ORDER).size).toBe(2);
    for (const companion of ['bit', 'luna'] as const) {
      expect(ROOM_COMPANION_RENDER_ORDER.filter((entry) => entry === companion)).toHaveLength(1);
    }
  });

  it('exposes a different resident and landmark in every room', () => {
    const roomArt = PALACES.flatMap((palace) =>
      palace.rooms.map((_, roomIndex) => resolveRoomArt(palace, roomIndex)),
    );
    expect(roomArt).toHaveLength(65);
    expect(new Set(roomArt.map((art) => art.memoryIdentity.resident.id)).size).toBe(65);
    expect(new Set(roomArt.map((art) => art.memoryIdentity.resident.name)).size).toBe(65);
    expect(new Set(roomArt.map((art) => art.memoryIdentity.landmark.id)).size).toBe(65);
    expect(new Set(roomArt.map((art) => art.memoryIdentity.landmark.name)).size).toBe(65);
  });
});
