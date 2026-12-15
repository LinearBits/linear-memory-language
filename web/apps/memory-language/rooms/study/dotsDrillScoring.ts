/**
 * How close a placed dot landed to the coordinate the cue was authored at.
 *
 * Pure and DOM-free on purpose: the same guess must score the same whether the
 * plate is 320px wide on a phone or filling a desk monitor, so nothing here
 * takes a rect. The caller hands over percentages and the plate's aspect ratio.
 *
 * The one thing this module exists to get right is that PERCENT SPACE IS
 * ANISOTROPIC. Hotspot coordinates are percentages of the plate's own width and
 * height, and on a 16:9 painting 10% across is nearly twice the physical
 * distance of 10% down. Taking `hypot(dx, dy)` straight off the percentages
 * would mark a wide miss and a tall miss the same, which is not what the eye
 * did. So x is weighted by the aspect ratio into a common unit before the
 * distance is taken, and the result is normalised by the plate's diagonal —
 * which makes `distance` a 0–100 number that means the same thing on a square
 * plate and a cinematic one.
 */

import { clamp } from '@/lib/utils/clamp';

export type MemoryRoomDotsBand = 'exact' | 'close' | 'region' | 'miss';

export type MemoryRoomDotsPoint = Readonly<{ x: number; y: number }>;

export type MemoryRoomDotsVerdict = Readonly<{
  /** The miss, as a percentage of the plate's diagonal. */
  distance: number;
  band: MemoryRoomDotsBand;
  /** 0–1, in the shape the drill log stores. */
  score: number;
}>;

/**
 * Band edges, in percent of the diagonal.
 *
 * They are deliberately generous. A memory palace trains "the shears are on the
 * left-hand workbench", not pixel recall, so `region` — a seventh of the plate
 * away — is still a pass worth telling the learner about.
 */
const EXACT_AT = 3;
const CLOSE_AT = 7;
const REGION_AT = 14;

/**
 * Where the score curve reaches zero.
 *
 * Linear falloff from 1 at the truth to 0 a quarter-diagonal away: past that
 * the guess is in a different part of the room, and grading a wrong wall
 * against a wronger one is precision the drill has not earned. Linear rather
 * than a gaussian because the learner has to be able to predict it — "half a
 * band better is half a band better".
 */
const ZERO_AT = 25;

function bandFor(distance: number): MemoryRoomDotsBand {
  if (distance <= EXACT_AT) return 'exact';
  if (distance <= CLOSE_AT) return 'close';
  if (distance <= REGION_AT) return 'region';
  return 'miss';
}

export function scorePlacement(
  guess: MemoryRoomDotsPoint,
  truth: MemoryRoomDotsPoint,
  aspectRatio: number,
): MemoryRoomDotsVerdict {
  // A missing or nonsense ratio falls back to square rather than to NaN: a
  // slightly mis-weighted score is a worse drill, a NaN score is a corrupt log.
  const ratio = Number.isFinite(aspectRatio) && aspectRatio > 0 ? aspectRatio : 1;
  const dx = (guess.x - truth.x) * ratio;
  const dy = guess.y - truth.y;
  const diagonal = Math.hypot(100 * ratio, 100);
  const distance = clamp((Math.hypot(dx, dy) / diagonal) * 100, 0, 100);
  return {
    distance,
    band: bandFor(distance),
    score: clamp(1 - distance / ZERO_AT, 0, 1),
  };
}

/** The round's result: one number for the drill log, 0 when nothing was placed. */
export function meanPlacementScore(verdicts: readonly Readonly<{ score: number }>[]): number {
  if (!verdicts.length) return 0;
  return verdicts.reduce((total, verdict) => total + verdict.score, 0) / verdicts.length;
}
