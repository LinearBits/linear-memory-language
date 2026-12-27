import { describe, expect, it } from 'vitest';
import { PALACES } from '../palaces';
import { paintedRegion } from './atlasPaintings';
import { resolveRoomArt, type SpriteAtlasDefinition } from './roomArt';
import { drawAtlasSprite } from './renderer/canvasPrimitives';

const sprites = PALACES.flatMap((palace) =>
  palace.rooms.flatMap((_, index) => {
    const art = resolveRoomArt(palace, index);
    return [...art.scenes.map((s) => s.sprite), ...art.props.flatMap((p) => p.sprite ?? [])];
  }),
);
const sceneB = (index: number): SpriteAtlasDefinition => ({
  src: '/erp-apps/palaces/game-art/array-city-scenes-b.webp',
  columns: 5,
  rows: 3,
  index,
});

/** Two boxes may share an edge; this absorbs the rounding of the fractions. */
const EDGE = 1e-9;

describe('atlas paintings', () => {
  it('keeps every measured object inside its atlas and apart from its neighbors', () => {
    const bySrc = new Map<string, Map<number, NonNullable<ReturnType<typeof paintedRegion>>>>();
    for (const sprite of sprites) {
      const box = paintedRegion(sprite);
      if (!box) continue;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(1);
      expect(box.y + box.height).toBeLessThanOrEqual(1);
      const atlas = bySrc.get(sprite.src) ?? new Map();
      atlas.set(sprite.index, box);
      bySrc.set(sprite.src, atlas);
    }
    expect(bySrc.size).toBe(6);
    for (const atlas of bySrc.values()) {
      const boxes = [...atlas.values()];
      boxes.forEach((a, i) =>
        boxes.slice(i + 1).forEach((b) => {
          const apart =
            a.x + a.width <= b.x + EDGE ||
            b.x + b.width <= a.x + EDGE ||
            a.y + a.height <= b.y + EDGE ||
            b.y + b.height <= a.y + EDGE;
          expect(apart).toBe(true);
        }),
      );
    }
  });

  it('gives the last four Array City scenes one whole painting each', () => {
    const lefts = [10, 11, 12, 13].map((index) => paintedRegion(sceneB(index))!.x * 1620);
    expect(lefts.map(Math.round)).toEqual([0, 419, 786, 1136]);
  });

  it('draws an over-wide object whole and inside its target box', () => {
    const calls: number[][] = [];
    const context = {
      drawImage: (_image: unknown, ...rest: number[]) => void calls.push(rest),
    } as unknown as CanvasRenderingContext2D;
    const image = { complete: true, naturalWidth: 1620, naturalHeight: 971 } as HTMLImageElement;
    const sprite = sceneB(13);
    drawAtlasSprite(context, new Map([[sprite.src, image]]), sprite, 500, 600, 220, 220);
    const [sx, , sw, sh, dx, dy, dw, dh] = calls[0]!;
    expect([Math.round(sx!), Math.round(sw!)]).toEqual([1136, 445]);
    expect(dw! / dh!).toBeCloseTo(sw! / sh!);
    expect(dx!).toBeGreaterThanOrEqual(500 - 110 - 1e-6);
    expect(dx! + dw!).toBeLessThanOrEqual(500 + 110 + 1e-6);
    expect(dy! + dh!).toBeLessThanOrEqual(600 + 1e-6);
  });
});
