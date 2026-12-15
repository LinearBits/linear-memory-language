import { describe, expect, it } from 'vitest';
import { beamPath, isBeside, type BeamRect } from './beamGeometry';

const rect = (left: number, top: number, width: number, height: number): BeamRect => ({
  left,
  top,
  width,
  height,
});

/** The first and last coordinate pairs of a path, as numbers. */
function ends(d: string): [[number, number], [number, number]] {
  const numbers = d.match(/-?\d+(?:\.\d+)?/g)!.map(Number);
  return [
    [numbers[0]!, numbers[1]!],
    [numbers.at(-2)!, numbers.at(-1)!],
  ];
}

const frame = rect(100, 50, 1000, 600);

describe('beamPath', () => {
  it('runs from the centre of the dot to the left-middle of the line, in frame coordinates', () => {
    const dot = rect(300, 250, 20, 20);
    const line = rect(800, 400, 280, 20);
    const path = beamPath(dot, line, frame);

    expect(path.clipped).toBeNull();
    expect(path.d.startsWith('M ')).toBe(true);
    expect(path.d).toContain(' C ');
    expect(ends(path.d)).toEqual([
      [210, 210],
      [700, 360],
    ]);
    expect([path.endX, path.endY]).toEqual([700, 360]);
  });

  it('leaves and lands level, so the beam meets the dot and the line horizontally', () => {
    const numbers = beamPath(rect(300, 250, 20, 20), rect(800, 400, 280, 20), frame)
      .d.match(/-?\d+(?:\.\d+)?/g)!
      .map(Number);
    // M x0 y0 C c1x c1y c2x c2y x1 y1
    expect(numbers[3]).toBe(numbers[1]);
    expect(numbers[5]).toBe(numbers[7]);
    expect(numbers[2]).toBeGreaterThan(numbers[0]!);
    expect(numbers[4]).toBeLessThan(numbers[6]!);
  });

  it('stops on the clip edge, above, when the line is scrolled up out of its pane', () => {
    const pane = rect(800, 150, 280, 300);
    const path = beamPath(rect(300, 250, 20, 20), rect(800, 90, 280, 20), frame, pane);
    expect(path.clipped).toBe('above');
    expect([path.endX, path.endY]).toEqual([700, 100]);
    expect(ends(path.d)[1]).toEqual([700, 100]);
  });

  it('stops on the clip edge, below, when the line is scrolled down out of its pane', () => {
    const pane = rect(800, 150, 280, 300);
    const path = beamPath(rect(300, 250, 20, 20), rect(800, 520, 280, 20), frame, pane);
    expect(path.clipped).toBe('below');
    expect([path.endX, path.endY]).toEqual([700, 400]);
  });

  it('clips to the frame itself when no pane is given', () => {
    const path = beamPath(rect(300, 250, 20, 20), rect(800, 700, 280, 20), frame);
    expect(path.clipped).toBe('below');
    expect(path.endY).toBe(600);
  });
});

describe('isBeside', () => {
  const plate = rect(0, 0, 600, 400);

  it('is true when the target stands clear to the right of the plate', () => {
    expect(isBeside(plate, rect(620, 0, 300, 600))).toBe(true);
  });

  it('is false when the target sits under or overlapping the plate', () => {
    expect(isBeside(plate, rect(0, 420, 600, 400))).toBe(false);
    expect(isBeside(plate, rect(580, 0, 300, 600))).toBe(false);
  });
});
