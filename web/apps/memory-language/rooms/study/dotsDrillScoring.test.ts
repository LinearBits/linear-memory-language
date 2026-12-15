import { describe, expect, it } from 'vitest';
import { meanPlacementScore, scorePlacement } from './dotsDrillScoring';

const CENTRE = { x: 50, y: 50 };
/** 16:9, the shape most published plates are rendered at. */
const WIDE = 16 / 9;

describe('scorePlacement', () => {
  it('scores a perfect placement 1 and calls it exact', () => {
    const verdict = scorePlacement(CENTRE, CENTRE, WIDE);
    expect(verdict.distance).toBe(0);
    expect(verdict.band).toBe('exact');
    expect(verdict.score).toBe(1);
  });

  it('weights x by the aspect ratio, so a wide miss costs more than a tall one', () => {
    const across = scorePlacement({ x: 60, y: 50 }, CENTRE, WIDE);
    const down = scorePlacement({ x: 50, y: 60 }, CENTRE, WIDE);
    expect(across.distance).toBeGreaterThan(down.distance);
    // The same ten percent is 0.1 of the width against 0.1 of the height, and
    // the width is 16/9 of the height: the ratio of the two misses is exactly
    // that, however the diagonal normalises them.
    expect(across.distance / down.distance).toBeCloseTo(WIDE, 6);
  });

  it('measures the miss as a fraction of the plate diagonal', () => {
    // 10% across a 16:9 plate is 0.1W; the diagonal is W * sqrt(1 + (9/16)^2).
    const expected = (0.1 / Math.sqrt(1 + (9 / 16) ** 2)) * 100;
    expect(scorePlacement({ x: 60, y: 50 }, CENTRE, WIDE).distance).toBeCloseTo(expected, 6);
  });

  it('treats a square plate isotropically', () => {
    const across = scorePlacement({ x: 60, y: 50 }, CENTRE, 1);
    const down = scorePlacement({ x: 50, y: 60 }, CENTRE, 1);
    expect(across.distance).toBeCloseTo(down.distance, 10);
    expect(across.distance).toBeCloseTo((10 / Math.hypot(100, 100)) * 100, 10);
  });

  it('bands on the diagonal distance, at 3, 7 and 14 percent', () => {
    // Placed straight down a square plate, percent down IS percent of the
    // diagonal times sqrt(2) — so drive the bands from the distance directly.
    const at = (distance: number) =>
      scorePlacement({ x: 50, y: 50 + distance * Math.SQRT2 }, CENTRE, 1).band;
    expect(at(0)).toBe('exact');
    expect(at(2.9)).toBe('exact');
    expect(at(3.5)).toBe('close');
    expect(at(6.9)).toBe('close');
    expect(at(8)).toBe('region');
    expect(at(13.9)).toBe('region');
    expect(at(16)).toBe('miss');
  });

  it('falls off linearly and bottoms out a quarter-diagonal away', () => {
    const at = (distance: number) =>
      scorePlacement({ x: 50, y: 50 + distance * Math.SQRT2 }, CENTRE, 1);
    expect(at(12.5).score).toBeCloseTo(0.5, 6);
    expect(at(25).score).toBeCloseTo(0, 6);
    // Never negative: the log stores 0–1 and a corner-to-corner guess is
    // simply worth nothing, not worth less than nothing.
    expect(at(40).score).toBe(0);
    expect(scorePlacement({ x: 0, y: 0 }, { x: 100, y: 100 }, 1).score).toBe(0);
  });

  it('never reports more than a full diagonal of miss', () => {
    expect(scorePlacement({ x: 0, y: 0 }, { x: 100, y: 100 }, 1).distance).toBeCloseTo(100, 6);
  });

  it('falls back to square rather than NaN on a missing or nonsense ratio', () => {
    const square = scorePlacement({ x: 60, y: 50 }, CENTRE, 1);
    for (const ratio of [0, -2, Number.NaN, Number.POSITIVE_INFINITY]) {
      const verdict = scorePlacement({ x: 60, y: 50 }, CENTRE, ratio);
      expect(verdict.distance).toBeCloseTo(square.distance, 10);
      expect(Number.isFinite(verdict.score)).toBe(true);
    }
  });
});

describe('meanPlacementScore', () => {
  it('averages the round', () => {
    expect(meanPlacementScore([{ score: 1 }, { score: 0.5 }, { score: 0 }])).toBeCloseTo(0.5, 10);
  });

  it('reports zero for a round nobody played', () => {
    expect(meanPlacementScore([])).toBe(0);
  });
});
