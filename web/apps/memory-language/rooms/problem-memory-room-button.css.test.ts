// @vitest-environment node

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('./problem-memory-room-button.css', import.meta.url), 'utf8');

describe('problem-memory-room-button.css', () => {
  it('sizes the chip itself so Lucide cannot paint a loose 24px brain', () => {
    expect(css).toMatch(
      /\.problem-memory-room-button\s*\{[\s\S]*?width:\s*1\.55rem;[\s\S]*?height:\s*1\.55rem;/,
    );
    expect(css).toMatch(
      /\.problem-memory-room-button__brain,\s*\.problem-memory-room-button__lock\s*\{[\s\S]*?width:\s*1\.05rem;[\s\S]*?height:\s*1\.05rem;/,
    );
  });
});
