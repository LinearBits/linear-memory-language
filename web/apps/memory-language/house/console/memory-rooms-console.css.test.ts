// @vitest-environment node

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('./memory-rooms-console.css', import.meta.url), 'utf8');
const bare = css.replace(/\/\*[\s\S]*?\*\//g, '');

/** The body of the first at-rule block whose prelude matches, braces balanced. */
function block(prelude: RegExp, from = bare): string {
  const start = from.search(prelude);
  if (start < 0) return '';
  const open = from.indexOf('{', start);
  let depth = 0;
  for (let index = open; index < from.length; index += 1) {
    if (from[index] === '{') depth += 1;
    if (from[index] === '}') depth -= 1;
    if (depth === 0) return from.slice(open + 1, index);
  }
  return '';
}

/** The declarations of the first rule whose selector list is exactly `selector`. */
function rule(selector: string, from = bare): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return from.match(new RegExp(`(?:^|[}\\s])${escaped}\\s*\\{([^}]*)\\}`))?.[1] ?? '';
}

const NO_PREFERENCE = /@media \(prefers-reduced-motion: no-preference\)/;
const FORCED = /@media \(forced-colors: active\)/;

describe('room console sheet', () => {
  it('builds on the shared Memory House tokens', () => {
    expect(css).toMatch(/^@import\s+['"]\.\.\/\.\.\/rooms\/memory-room-tokens\.css['"];/);
  });

  it('declares the console container on the study section', () => {
    expect(rule('section.mroom-page__study')).toMatch(
      /container:\s*mroom-console\s*\/\s*inline-size/,
    );
  });

  it('splits the console into the stage and a clamped panel', () => {
    const root = rule('.mroom-console');
    expect(root).toMatch(/grid-template-columns:\s*minmax\(0, 1fr\) clamp\(28rem, 36cqi, 40rem\)/);
    expect(root).toMatch(/grid-template-areas:\s*'stage panel'/);
    // The beam (z-index 2) stacks inside the console.
    expect(root).toMatch(/position:\s*relative/);
    expect(root).toMatch(/isolation:\s*isolate/);
    expect(root).toMatch(/block-size:\s*calc\(\s*100dvh - var\(--app-header-height, 3\.25rem\)/);
    expect(root).toMatch(/min-block-size:\s*34rem/);
  });

  it('steps down at the 68rem, 56rem and 40rem container tiers', () => {
    const mid = block(/@container mroom-console \(max-width: 68rem\)/);
    const stacked = block(/@container mroom-console \(max-width: 56rem\)/);
    const phone = block(/@container mroom-console \(max-width: 40rem\)/);
    expect(mid).toMatch(/grid-template-columns:\s*minmax\(0, 1fr\) clamp\(22rem, 34cqi, 26rem\)/);
    expect(mid).toMatch(/--mroom-below-plate:\s*19rem/);
    expect(stacked).toMatch(/grid-template-columns:\s*minmax\(0, 1fr\)/);
    expect(stacked).toMatch(/grid-template-areas:\s*'stage'\s*'panel'/);
    expect(stacked).toMatch(/block-size:\s*min\(80dvh, 46rem\)/);
    // Phone targets are at least 44px.
    expect(phone).toMatch(/min-block-size:\s*2\.75rem/);
    const short = block(/@media \(max-height: 800px\)/);
    expect(short).toMatch(/@container mroom-console \(min-width: 56rem\)/);
    expect(short).toMatch(
      /grid-template-areas:\s*'viewport viewport'\s*'dock dock'\s*'plaque lens'/,
    );
    // Tiers move only what sits under the plate, never the formula.
    expect(short).not.toMatch(/--mroom-plate-reserve/);
    expect(mid).not.toMatch(/--mroom-plate-reserve/);
    expect(stacked).not.toMatch(/--mroom-plate-reserve/);
  });

  it('never outgrows the clipping section above 1100px, and scrolls itself there when stacked', () => {
    expect(bare).toMatch(
      /@media \(min-width: 1101px\)\s*\{\s*\.mroom-console\s*\{\s*min-block-size:\s*min\(34rem, 100%\);\s*\}\s*\}/,
    );
    const stackedWide = block(
      /@media \(min-width: 1101px\)\s*\{\s*@container mroom-console \(max-width: 56rem\)/,
    );
    expect(rule('.mroom-console', stackedWide)).toMatch(/overflow:\s*hidden auto/);
    expect(rule('.mroom-console__stage', stackedWide)).toMatch(/min-block-size:\s*auto/);
  });

  it('gives the dock and the face tabs 44px targets under a finger at any width', () => {
    const coarse = block(/@media \(pointer: coarse\)/);
    expect(coarse).toContain('.mroom-dock__face');
    expect(coarse).toMatch(/\.mroom-console__tab\s*\{\s*min-block-size:\s*2\.75rem/);
  });

  it('lets the Dossier fill its face past the shared rail height cap', () => {
    expect(rule('.mroom-console__dossier')).toMatch(/max-block-size:\s*none/);
  });

  it('leaves the compact decode card its one entrance, in the signs sheet', () => {
    expect(bare).not.toMatch(/\.mroom-holo > \.mroom-lens\s*\{[^}]*animation/);
  });

  it('sizes the plate with one reserve formula, varied only through --mroom-below-plate', () => {
    const reserves = bare.match(/--mroom-plate-reserve:[^;]+;/g) ?? [];
    const page = reserves.filter((reserve) => reserve.includes('--mroom-below-plate'));
    expect(page).toHaveLength(1);
    expect(page[0]).toMatch(/var\(--app-header-height, 3\.25rem\)/);
    expect(page[0]).toMatch(/var\(--mroom-hud-h, 2\.75rem\)/);
    // The full plate's own reserve is the only other one.
    expect(reserves).toHaveLength(2);
  });

  it('fits the plate to what the stage leaves whenever the console sits side by side', () => {
    // The 100dvh reserve guessed the app chrome (52px against a measured 97)
    // and forgot the cast row, so the ribbon sat ~100px under the fold.
    const wide = block(/@container mroom-console \(min-width: 56rem\)/);
    expect(rule('.mroom-console__stage', wide)).toMatch(
      /grid-template-rows:\s*minmax\(12rem, 1fr\)/,
    );
    expect(rule('.mroom-console__viewport', wide)).toMatch(/container-type:\s*size/);
    // The cast floats on the picture, so the plate is exactly as tall as its media.
    expect(rule('.mroom-console .mroom-plate', wide)).toMatch(
      /calc\(100cqb \* var\(--mroom-plate-ar/,
    );
    expect(rule('.mroom-console')).not.toMatch(/--mroom-plate-footer-h:/);
  });

  it('puts the decode line beside the plaque on every wide console', () => {
    const wide = block(/@container mroom-console \(min-width: 68rem\)/);
    expect(rule('.mroom-console__stage', wide)).toMatch(
      /grid-template-areas:\s*'viewport viewport'\s*'dock dock'\s*'plaque lens'/,
    );
    expect(wide).not.toMatch(/:has\(/);
  });

  it('never lets the room tools squeeze the turn to nothing', () => {
    expect(rule('.mroom-console__plaque')).toMatch(/flex-wrap:\s*wrap/);
    expect(rule('.mroom-console__plaque .mroom-page__caption--plaque')).toMatch(
      /flex:\s*1 1 16rem/,
    );
    expect(rule('.mroom-console__tools')).toMatch(/max-inline-size:\s*100%/);
    expect(block(/@container mroom-stage \(max-width: 34rem\)/)).toMatch(
      /\.mroom-console__plaque-title\s*\{\s*display:\s*block/,
    );
  });

  it('keeps every face in one cell, hiding the inactive ones, and Code off the scroller list', () => {
    expect(rule('.mroom-console__face')).toMatch(/grid-area:\s*1 \/ 1/);
    expect(rule('.mroom-console__face')).toMatch(/overflow:\s*auto/);
    expect(rule(".mroom-console__face[data-active='false']")).toMatch(/visibility:\s*hidden/);
    expect(bare).toMatch(
      /\.mroom-console__face:is\(\[data-face='code'\], \[data-face='dossier'\]\)\s*\{[^}]*overflow:\s*clip/,
    );
  });

  it('lays the full plate out as a console: split, slotted and bracketed', () => {
    const wide = block(/@media \(min-width: 1100px\)/);
    expect(wide).toMatch(
      /\.mroom-immersive\[data-variant='console'\]\[data-code-open='true'\] \.mroom-immersive__body\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1\.6fr\) minmax\(24rem, 1fr\)/,
    );
    expect(rule(".mroom-immersive[data-variant='console'] .mroom-immersive__body")).toMatch(
      /position:\s*relative/,
    );
    expect(rule(".mroom-immersive[data-variant='console'] .mroom-immersive__slot")).toMatch(
      /position:\s*absolute/,
    );
    expect(bare).toContain(
      ".mroom-immersive[data-variant='console'] .mroom-immersive__plate::before",
    );
    expect(rule('.mroom-holo > .mroom-lens')).toMatch(/position:\s*absolute/);
    // The strip chip's lead is a picture, not the number badge.
    expect(bare).toMatch(
      /\.mroom-immersive\[data-variant='console'\] \.mroom-strip__chips button \.mroom-strip__lead\s*\{[^}]*background:\s*none/,
    );
  });

  it('styles the help rows the page slots into the cheat sheet', () => {
    expect(bare).toContain('.mroom-help .mroom-help__extras-title');
    expect(bare).toContain('.mroom-help dl.mroom-help__extras');
    expect(bare).toContain('.mroom-help .mroom-help__footer');
  });

  it('never sets a colour property to a bare hex value', () => {
    expect(bare).not.toMatch(
      /^\s*(?:color|background|background-color|border-color|outline-color|fill|stroke|caret-color)\s*:\s*#[0-9a-f]{3,8}\s*;/gim,
    );
    expect(bare).not.toMatch(/#[0-9a-f]{3,8}\b/i);
  });

  it('sizes type from the token scale, never a literal rem', () => {
    for (const size of bare.match(/font-size:[^;]+;/g) ?? []) {
      expect(size).toMatch(/^font-size:\s*var\(--(?:mroom-)?fs/);
    }
  });

  it('moves only when motion is welcome, and never forever', () => {
    const motion = block(NO_PREFERENCE);
    expect(motion).toMatch(/transition:/);
    expect(motion).toMatch(/animation:/);
    let rest = bare.replace(motion, '');
    for (const keyframes of bare.match(/@keyframes [\w-]+\s*\{(?:[^{}]*\{[^}]*\})*[^{}]*\}/g) ??
      []) {
      rest = rest.replace(keyframes, '');
    }
    expect(rest).not.toMatch(/\b(?:transition|animation)(?:-[a-z-]+)?\s*:/);
    expect(bare).not.toMatch(/infinite/);
  });

  it('drops glass and glow for outlines under forced colours', () => {
    const forced = block(FORCED);
    expect(forced).toMatch(/Highlight/);
    expect(forced).toMatch(/CanvasText/);
    expect(forced).toMatch(/backdrop-filter:\s*none/);
  });
});
