// @vitest-environment node

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('./memory-room-plate-chrome.css', import.meta.url), 'utf8');

/** The first rule whose selector list is exactly `selector`. */
function rule(selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return css.match(new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`))?.[1] ?? '';
}

describe('memory-room-plate-chrome.css', () => {
  it('lets the hidden arrows and dots take no clicks until they show', () => {
    expect(rule('.mroom-plate .mroom-plate__nav')).toMatch(
      /opacity:\s*0;[\s\S]*pointer-events:\s*none;/,
    );
    expect(rule('.mroom-plate .mroom-plate__pager')).toMatch(
      /opacity:\s*0;[\s\S]*pointer-events:\s*none;/,
    );
    // Revealed on hover or keyboard focus, they take clicks again.
    expect(css).toMatch(
      /\.mroom-plate:hover :is\(\.mroom-plate__nav, \.mroom-plate__pager\),[\s\S]*?\{\s*opacity:\s*1;\s*pointer-events:\s*auto;/,
    );
    // Touch has no hover to reveal them with: always on, always live.
    expect(css).toMatch(
      /@media \(hover: none\)[\s\S]*?opacity:\s*0\.92;\s*pointer-events:\s*auto;/,
    );
  });

  it('gives each painting dot a 24px target', () => {
    expect(rule('.mroom-plate .mroom-plate__pager-dot')).toMatch(/width:\s*0\.5rem;/);
    expect(rule('.mroom-plate .mroom-plate__pager-dot::before')).toMatch(/inset:\s*-0\.5rem;/);
  });
});
