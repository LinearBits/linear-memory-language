import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const WEB = fileURLToPath(new URL('../../..', import.meta.url));
const ROOTS = ['apps/memory-language', 'memoryPlatform'].map((name) => join(WEB, name));
/** Learn draws the desktop at a 90% root size, so 1rem can be 14.4px. */
const SMALLEST_REM_PX = 14.4;
const FLOOR_PX = 12;

function smallSizes(file: string): string[] {
  const css = readFileSync(file, 'utf8');
  return [...css.matchAll(/(?<![-\w])font(?:-size)?:\s*(?:\d+\s+)?([\d.]+)(px|rem)\b/g)]
    .filter(([, size, unit]) => {
      const px = Number(size) * (unit === 'rem' ? SMALLEST_REM_PX : 1);
      return px > 0 && px < FLOOR_PX - 0.01;
    })
    .map(([match]) => `${relative(WEB, file)}: ${match}`);
}

describe('memory language styles', () => {
  it('keep text at 12px or larger, also at the 90% desktop size', () => {
    const files = ROOTS.flatMap((root) =>
      readdirSync(root, { recursive: true, encoding: 'utf8' })
        .filter((name) => name.endsWith('.css'))
        .map((name) => join(root, name)),
    );
    expect(files.length).toBeGreaterThan(20);
    expect(files.flatMap(smallSizes)).toEqual([]);
  });
});
