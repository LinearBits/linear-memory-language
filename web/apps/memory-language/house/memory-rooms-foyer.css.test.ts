// @vitest-environment node

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('./memory-rooms-foyer.css', import.meta.url), 'utf8');

describe('memory rooms foyer chrome', () => {
  it('uses the shared Memory House tokens, not a second palette', () => {
    expect(css).toMatch(/@import\s+['\"][^'\"]*memory-room-tokens\.css['\"]/);
    expect(css).not.toMatch(/--mroom-ink:\s*#/);
    expect(css).toMatch(/\.mroom-foyer\s*\{/);
    expect(css).toMatch(/\.mroom-tonight__row\s*\{/);
    expect(css).toMatch(/\.mroom-tonight__face\s*\{/);
    expect(css).toMatch(/\.mroom-foyer__scene\s*\{/);
    expect(css).toMatch(/\.mroom-foyer__loop\s*\{/);
    expect(css).toMatch(/\.mroom-index__search\s*\{/);
    expect(css).toMatch(/\.mroom-foyer \.mroom-preview\s*\{[\s\S]*?height:\s*auto;/);
    expect(css).toMatch(/\.mroom-foyer__statement\s*\{[\s\S]*?padding-block:\s*clamp\(0\.85rem/);
    expect(css).toMatch(/\.mroom-tonight__row\s*\{[\s\S]*?padding:\s*0\.42rem/);
  });
});
