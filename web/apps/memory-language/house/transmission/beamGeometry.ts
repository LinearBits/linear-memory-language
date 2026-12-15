/**
 * Where the decode beam runs, in its frame's own coordinates.
 *
 * Pure on purpose: the beam re-measures on every scroll frame, and the shape
 * is the part worth pinning without a layout engine. Rects are client rects
 * (`getBoundingClientRect`); the output is relative to `frame`.
 */
export type BeamRect = Readonly<{ left: number; top: number; width: number; height: number }>;

export type BeamPath = Readonly<{
  d: string;
  endX: number;
  endY: number;
  /** The target sits past this edge of the visible box; the beam stops on it. */
  clipped: 'above' | 'below' | null;
}>;

const round = (value: number) => Math.round(value * 10) / 10;

/**
 * A cubic from the centre of `from` to the left-middle of `to`, level at both
 * ends so it leaves the dot and lands on the line horizontally. When `to` is
 * scrolled out of the frame (or out of `clip`, the scroller it lives in), the
 * beam ends on that edge instead of pointing at something no one can see.
 */
export function beamPath(from: BeamRect, to: BeamRect, frame: BeamRect, clip?: BeamRect): BeamPath {
  const startX = from.left + from.width / 2 - frame.left;
  const startY = from.top + from.height / 2 - frame.top;
  const top = Math.max(frame.top, clip ? clip.top : -Infinity) - frame.top;
  const bottom =
    Math.min(frame.top + frame.height, clip ? clip.top + clip.height : Infinity) - frame.top;
  const targetY = to.top + to.height / 2 - frame.top;
  const clipped = targetY < top ? 'above' : targetY > bottom ? 'below' : null;
  const endX = to.left - frame.left;
  const endY = clipped === 'above' ? top : clipped === 'below' ? bottom : targetY;
  const direction = endX >= startX ? 1 : -1;
  const reach = Math.max(24, Math.abs(endX - startX) / 2) * direction;
  const d = [
    `M ${round(startX)} ${round(startY)}`,
    `C ${round(startX + reach)} ${round(startY)}`,
    `${round(endX - reach)} ${round(endY)}`,
    `${round(endX)} ${round(endY)}`,
  ].join(' ');
  return { d, endX: round(endX), endY: round(endY), clipped };
}

/**
 * The target stands clear of the plate's right edge. Stacked layouts put the
 * console under the plate, where a beam would cut back across the painting.
 */
export function isBeside(plate: BeamRect, target: BeamRect): boolean {
  return target.left > plate.left + plate.width;
}
