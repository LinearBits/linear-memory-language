// @vitest-environment node

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GRAMMAR_ORDER } from '../../rooms/study/studyFocus';

const css = readFileSync(new URL('./transmission.css', import.meta.url), 'utf8');
const bare = css.replace(/\/\*[\s\S]*?\*\//g, '');

/** The body of the first `@media` block whose query matches, braces balanced. */
function mediaBlock(query: RegExp): string {
  const start = bare.search(query);
  if (start < 0) return '';
  const open = bare.indexOf('{', start);
  let depth = 0;
  for (let index = open; index < bare.length; index += 1) {
    if (bare[index] === '{') depth += 1;
    if (bare[index] === '}') depth -= 1;
    if (depth === 0) return bare.slice(open + 1, index);
  }
  return '';
}

/** Everything outside the given `@media` blocks. */
function outside(...queries: RegExp[]): string {
  return queries.reduce((rest, query) => rest.replace(mediaBlock(query), ''), bare);
}

const NO_PREFERENCE = /@media \(prefers-reduced-motion: no-preference\)/;
const FORCED = /@media \(forced-colors: active\)/;

describe('transmission sheet', () => {
  it('builds on the shared Memory House tokens', () => {
    expect(css).toMatch(/@import\s+['"]\.\.\/\.\.\/rooms\/memory-room-tokens\.css['"]/);
  });

  it('never sets a colour property to a bare hex value', () => {
    expect(bare).not.toMatch(
      /^\s*(?:color|background|background-color|border-color|outline-color|fill|stroke|caret-color)\s*:\s*#[0-9a-f]{3,8}\s*;/gim,
    );
  });

  it('sizes type from the density scale, never a literal rem', () => {
    expect(bare).not.toMatch(/font-size:\s*[\d.]+r?em/);
    for (const size of bare.match(/font-size:[^;]+;/g) ?? []) {
      expect(size).toMatch(/var\(--(?:mroom-)?fs/);
    }
  });

  it('stripes the gutter for every slot in the room sentence', () => {
    for (const slot of GRAMMAR_ORDER) {
      expect(bare, slot).toContain(`[data-mroom-cue-slot='${slot}']`);
      expect(bare, slot).toContain(`[data-mroom-slot='${slot}']`);
    }
    expect(bare).toMatch(
      /\.mroom-code-pane__source\s+\[data-mroom-cue-line='true'\]\s*\{\s*box-shadow:\s*inset 3px 0 0/,
    );
    expect(bare).toMatch(/\[data-mroom-hit='true'\]\s*\{[^}]*-soft/);
    expect(bare).toMatch(/--mroom-wire-soft:\s*var\(--mroom-lane-act-soft\)/);
  });

  it('scopes the gutter to the console and its full plate', () => {
    expect(bare).toContain(":is(.mroom-console, .mroom-immersive[data-variant='console'])");
  });

  it('dashes and quiets the beam of a derived dot, over an ink halo', () => {
    // Lane and halo dash together, so the gaps read as gaps on any ground.
    const derived = bare.match(/([^{}]*)\{[^}]*stroke-dasharray:\s*6 5;[^}]*\}/)?.[1] ?? '';
    expect(derived).toContain(".mroom-beam__lane[data-derived='true']");
    expect(derived).toContain(".mroom-beam__halo[data-derived='true']");
    expect(bare).toMatch(/\.mroom-beam__trace\[data-derived='true'\]\s*\{\s*opacity:\s*0\.6;/);
    expect(bare).toMatch(
      /\.mroom-beam__halo\s*\{[^}]*stroke:\s*color-mix\(in srgb, var\(--mroom-ink\)/,
    );
    expect(bare).toMatch(/stroke-width:\s*var\(--mroom-beam-w\)/);
    expect(bare).toMatch(/\.mroom-beam\s*\{[^}]*pointer-events:\s*none/);
  });

  it('animates only when motion is welcome, and the packet runs exactly three times', () => {
    const motion = mediaBlock(NO_PREFERENCE);
    expect(motion).toMatch(/animation/);
    expect(motion).toMatch(/animation-iteration-count:\s*3;/);
    expect(motion).not.toMatch(/infinite/);
    const rest = outside(NO_PREFERENCE).replace(/@keyframes[^{]+\{(?:[^{}]*\{[^}]*\})*\s*\}/g, '');
    expect(rest).not.toMatch(/(?:^|[;{\s])animation(?:-[a-z-]+)?\s*:/);
    expect(rest).not.toMatch(/(?:^|[;{\s])transition\s*:/);
  });

  it('holds up in forced colours', () => {
    const forced = mediaBlock(FORCED);
    expect(forced).toMatch(/\.mroom-beam__lane[\s\S]*stroke:\s*CanvasText/);
    expect(forced).toMatch(/\.mroom-ruler__tick[\s\S]*CanvasText/);
    expect(forced).toMatch(/\[data-mroom-cue-line='true'\][\s\S]*CanvasText/);
  });
});
