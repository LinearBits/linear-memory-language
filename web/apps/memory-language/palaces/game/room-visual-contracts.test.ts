import { describe, expect, it } from 'vitest';
import { ROOM_HEIGHT, ROOM_WIDTH, resolveRoomArt, type Facing } from './roomArt';
import {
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
const FRAMES: readonly AtlasFrame[] = [0, 1, 2, 3];

const expectInside = (inner: VisualRect, outer: VisualRect) => {
  expect(inner.x).toBeGreaterThanOrEqual(outer.x);
  expect(inner.y).toBeGreaterThanOrEqual(outer.y);
  expect(inner.x + inner.width).toBeLessThanOrEqual(outer.x + outer.width);
  expect(inner.y + inner.height).toBeLessThanOrEqual(outer.y + outer.height);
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
        const ada = characterAtlasRegion(facing, frame, 'ada');
        const bit = characterAtlasRegion(facing, frame, 'bit');
        expect(visualRectsOverlap(ada, bit), `${facing} frame ${frame}`).toBe(false);
        for (const region of [ada, bit]) {
          expect(region.x).toBeGreaterThanOrEqual(0);
          expect(region.y).toBeGreaterThanOrEqual(0);
          expect(region.x + region.width).toBeLessThanOrEqual(1);
          expect(region.y + region.height).toBeLessThanOrEqual(1);
        }
      }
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
