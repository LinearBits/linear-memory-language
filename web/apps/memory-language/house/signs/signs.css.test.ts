// @vitest-environment node

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

function readCss(url: URL): string {
  return readFileSync(url, 'utf8').replace(
    /^@import\s+['"](\.\/[^'"]+)['"];[ \t]*$/gm,
    (_, rel: string) => readCss(new URL(rel, url)).trimEnd(),
  );
}

const css = readCss(new URL('./signs.css', import.meta.url));
const code = css.replace(/\/\*[\s\S]*?\*\//g, '');

/** Every `@media <query> { … }` block whose query matches, by brace depth. */
function mediaBlocks(source: string, query: RegExp): string[] {
  const blocks: string[] = [];
  for (const match of source.matchAll(/@media\s+([^{]+)\{/g)) {
    if (!query.test(match[1]!)) continue;
    let depth = 1;
    let index = match.index! + match[0].length;
    while (depth > 0 && index < source.length) {
      if (source[index] === '{') depth += 1;
      if (source[index] === '}') depth -= 1;
      index += 1;
    }
    blocks.push(source.slice(match.index!, index));
  }
  return blocks;
}

const SLOTS = [
  'setting',
  'anchor',
  'support',
  'witness',
  'data',
  'modifier',
  'prop',
  'oddity',
  'turn',
  'tone',
  'climb',
  'rug',
  'trap',
  'null',
] as const;

const SCOPE = ":is(.mroom-console, .mroom-immersive[data-variant='console'])";

describe('signs.css', () => {
  it('builds on the shared Memory House tokens', () => {
    expect(css).toMatch(/@import\s+['"]\.\.\/\.\.\/rooms\/memory-room-tokens\.css['"]/);
  });

  it('has no bare hex colour on a colour property', () => {
    expect(code).not.toMatch(
      /^\s*(?:color|background-color|border-color|outline-color|fill|stroke|caret-color)\s*:\s*#[0-9a-fA-F]{3,8}\s*;/m,
    );
  });

  it('sizes type from the scale, never a literal', () => {
    const sizes = [...code.matchAll(/font-size:\s*([^;]+);/g)].map((match) => match[1]!.trim());
    expect(sizes.length).toBeGreaterThan(10);
    // The page has no density host, so a bare `--fs-*` step resolves to
    // nothing and the text inherits; only the fallback-safe tokens may stand alone.
    for (const size of sizes) {
      expect(size, size).toMatch(
        /^(?:var\(--mroom-fs[\w-]*\)|calc\(var\(--fs[\w-]*, [\d.]+rem\) \* \d+\))$/,
      );
    }
    expect(code).not.toMatch(/font-size:\s*[\d.]+rem/);
  });

  it('colours every grammar slot from its lane', () => {
    for (const slot of SLOTS) {
      expect(code, slot).toContain(`[data-mroom-slot='${slot}']`);
    }
    expect(code).toMatch(/\[data-mroom-slot='witness'\]\s*\{[^}]*--mroom-lane-witness\)/);
    expect(code).toMatch(/\[data-mroom-slot='turn'\]\s*\{[^}]*--mroom-lane-turn\)/);
  });

  it('restyles the dots as reticles on the console only', () => {
    expect(code).toContain(
      `${SCOPE}\n  .memory-room-photo-stage__hotspot\n  .memory-room-photo-stage__dot`,
    );
    // Never a bare decoder selector: the per-problem dialog keeps its own dots.
    expect(code).not.toMatch(/^\.memory-room-photo-stage__/m);
    expect(code).toMatch(/\[data-placement='derived'\][\s\S]*?border-style:\s*dashed/);
    expect(code).toMatch(/\[data-placement='derived'\][\s\S]*?small::after\s*\{\s*content:\s*'≈'/);
    expect(code).toMatch(/\[data-pinned='true'\][\s\S]*?var\(--mroom-pin-ring\)/);
  });

  it('gives the cue popover a lane edge and leaves its prose to the lens', () => {
    expect(code).toMatch(
      /:is\(\.mroom-console, \.mroom-immersive\[data-variant='console'\]\) \.mroom-cue\[data-mroom-slot\]\s*\{[^}]*border-inline-start/,
    );
    expect(code).toMatch(
      /:is\(\.mroom-console, \.mroom-immersive\[data-variant='console'\]\)\s*:is\(\.mroom-cue__prose, \.mroom-cue__detail\)\s*\{\s*display:\s*none;/,
    );
  });

  it('spotlights each lane by dimming decoration only', () => {
    for (const lane of ['door', 'act', 'data', 'twist', 'room', 'trap']) {
      expect(code, lane).toContain(`.mroom-console[data-lane-focus='${lane}']`);
    }
    expect(code).toMatch(/\.mroom-sigrib__art[^{]*\{\s*opacity:\s*0\.3;/);
  });

  it('moves only when motion is welcome, and never forever', () => {
    const motion = mediaBlocks(code, /prefers-reduced-motion:\s*no-preference/);
    expect(motion.length).toBeGreaterThan(0);
    let rest = code;
    for (const block of motion) rest = rest.replace(block, '');
    expect(rest).not.toMatch(/\btransition\s*:/);
    for (const [, value] of rest.matchAll(/\banimation\s*:\s*([^;]+);/g))
      expect(value).toBe('none');
    expect(code).not.toMatch(/infinite/);
    expect(motion.join('\n')).toMatch(/animation:\s*mroom-reticle-lock 180ms/);
  });

  it('locks on with the ring, never restarting the dot’s own bloom', () => {
    const rules = [...code.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => ({
      selector: selector!.trim(),
      body: body!,
    }));
    const lock = rules.filter((rule) => /animation:\s*mroom-reticle-lock/.test(rule.body));
    expect(lock).toHaveLength(1);
    expect(lock[0]!.selector).toMatch(/\.memory-room-photo-stage__dot::before$/);
    for (const rule of rules) {
      if (!/\.memory-room-photo-stage__dot$/.test(rule.selector)) continue;
      expect(rule.body, rule.selector).not.toMatch(/\banimation(?:-name)?\s*:/);
    }
  });

  it('holds up in forced colours', () => {
    const forced = mediaBlocks(code, /forced-colors:\s*active/);
    expect(forced).toHaveLength(1);
    expect(forced[0]).toMatch(/CanvasText/);
    expect(forced[0]).toMatch(/Highlight/);
    expect(forced[0]).toMatch(/backdrop-filter:\s*none/);
  });
});
