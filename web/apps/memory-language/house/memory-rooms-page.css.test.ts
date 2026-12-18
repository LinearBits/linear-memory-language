// @vitest-environment node

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

function readCss(url: URL): string {
  return readFileSync(url, 'utf8').replace(
    /^@import\s+['"](\.\/[^'"]+)['"];[ \t]*$/gm,
    (_, rel: string) => readCss(new URL(rel, url)).trimEnd(),
  );
}

const css = readCss(new URL('./memory-rooms-page.css', import.meta.url));

/** The body of the top-level rule whose selector list is exactly `selector`. */
function rule(selector: string): string {
  const start = css.indexOf(`\n${selector} {`);
  if (start < 0) throw new Error(`no top-level rule for ${selector}`);
  const open = css.indexOf('{', start);
  return css.slice(open + 1, css.indexOf('\n}', open));
}

/** The body of the at-rule block that opens with `prelude`, nested blocks included. */
function block(prelude: string): string {
  const start = css.indexOf(prelude);
  if (start < 0) throw new Error(`no block for ${prelude}`);
  return css.slice(start, css.indexOf('\n}', start));
}

describe('memory rooms page chrome', () => {
  it('imports the shared Memory House token block', () => {
    expect(css).toMatch(/@import\s+['\"][^'\"]*memory-room-tokens\.css['\"]/);
    expect(css).not.toMatch(/\.memory-rooms-page\s*\{[\s\S]*?--mroom-ink:\s*var\(--text/);
  });

  it('keeps a thin house strip and a readable museum caption', () => {
    expect(css).toMatch(/\.mroom-page__house-strip\s*\{[\s\S]*?flex-wrap:\s*nowrap;/);
    expect(css).toMatch(/\.mroom-page__house-strip\s*\{[\s\S]*?overflow:\s*hidden;/);
    expect(css).toMatch(/\.mroom-page__chrome\s*\{[\s\S]*?display:\s*grid;/);
    expect(css).toMatch(/\.mroom-page__caption\s*\{[\s\S]*?display:\s*grid;/);
    expect(rule('.mroom-page__breadcrumb')).toMatch(/font-size:\s*var\(--fs-2xs[,)]/);
    expect(css).not.toMatch(/\.mroom-page__breadcrumb\s*\{[\s\S]*?font-size:\s*0\.42rem;/);
    expect(rule('.mroom-page__turn')).toMatch(/font-size:\s*var\(--fs-sm[,)]/);
    expect(css).toMatch(/\.mroom-page__controls\s*\{[\s\S]*?flex-wrap:\s*nowrap;/);
    expect(css).not.toMatch(
      /@media \(max-width: 1100px\)[\s\S]{0,400}\.mroom-page__controls\s*\{[\s\S]{0,80}grid-area:\s*2/,
    );
  });

  it('collapses the house pager with the strip, not only the viewport', () => {
    expect(css).toMatch(
      /\.mroom-page__house-strip\s*\{[\s\S]*?container-type:\s*inline-size;[\s\S]*?container-name:\s*mroom-bar;/,
    );
    expect(css).toMatch(/\.mroom-page__pager-noun,\s*\.mroom-page__pager-wide\s*\{[\s\S]*?clip:/);
    expect(css).toMatch(/@container mroom-bar \(min-width: 80rem\)/);
    expect(css).toMatch(/@container mroom-bar \(max-width: 36rem\)/);
    expect(css).toMatch(
      /@container mroom-bar \(max-width: 56rem\)[\s\S]*?\.mroom-page__house span[\s\S]*?display:\s*none;/,
    );
    expect(css).toMatch(
      /\.mroom-page__caption--chrome[\s\S]*?min-width:\s*0;[\s\S]*?overflow:\s*hidden;/,
    );
    expect(css).toMatch(
      /\.mroom-page__caption--chrome > \.mroom-launches \.two-sum-steps__anim-btn,[\s\S]*?width:\s*1\.5rem;[\s\S]*?height:\s*1\.5rem;/,
    );
    expect(css).not.toMatch(/@media \(max-width: 1500px\)[\s\S]{0,240}\.mroom-page__house span/);
    expect(css).toMatch(/\.mroom-page__pager-sep::after\s*\{[\s\S]*?content:\s*'\/';/);
    expect(css).toMatch(/\.mroom-page__pager\s*\{[\s\S]*?max-width:\s*min\(100%, 16rem\);/);
  });

  it('paints the strip as HUD glass with the search and House keys at its end', () => {
    const strip = rule('.mroom-page__house-strip');
    expect(strip).toMatch(/var\(--mroom-holo[,)]/);
    expect(strip).toMatch(/backdrop-filter:\s*blur\(var\(--mroom-holo-blur/);
    expect(strip).toMatch(/border-bottom:[^;]*var\(--mroom-hud-line/);
    expect(strip).toMatch(/min-height:\s*var\(--mroom-hud-h/);
    expect(css).toMatch(
      /@supports not \(\(backdrop-filter: blur\(1px\)\)[^{]*\{\s*\.mroom-page__house-strip\s*\{[^}]*--surface-elevated/,
    );

    expect(rule('.mroom-page__hud-actions')).toMatch(/flex:\s*none;/);
    expect(rule('.mroom-page__jump kbd')).toMatch(/font-family:\s*var\(--mroom-mono\)/);
    expect(rule(".mroom-page__house[aria-expanded='true']")).toMatch(
      /inset 0 -2px 0 var\(--mroom-accent\)/,
    );
  });

  it('marks an old plan in warn, and not by colour alone', () => {
    expect(rule('.mroom-page__plan-ring')).toMatch(/conic-gradient\(/);
    const stale = rule(".mroom-page__plan[data-stale='true']");
    expect(stale).toMatch(/var\(--mroom-warn\)/);
    expect(stale).toMatch(/border-style:\s*dashed;/);
    expect(rule(".mroom-page__plan[data-stale='true'] .mroom-page__plan-ring")).toMatch(
      /--mroom-plan-fill:\s*var\(--mroom-warn\)/,
    );
  });

  it('fills the pressed due chip with the theme on-accent pair', () => {
    const pressed = rule(".mroom-page__due[aria-pressed='true']");
    expect(pressed).toMatch(/background:\s*var\(--mroom-accent\);/);
    expect(pressed).toMatch(/color:\s*var\(--mroom-on-accent\);/);
  });

  it('sheds HUD words on a narrow bar after the rules it trims, and never spills chips over the title', () => {
    const base = css.indexOf('\n.mroom-page__jump kbd {');
    const shed = css.search(
      /\.mroom-page__jump kbd,\s*\.mroom-page__sweep span\s*\{\s*display:\s*none;/,
    );
    expect(base).toBeGreaterThan(-1);
    expect(shed).toBeGreaterThan(base);
    const tier = css.lastIndexOf('@container mroom-bar (max-width: 56rem)', shed);
    expect(tier).toBeGreaterThan(base);
    expect(css.slice(tier, shed)).toMatch(
      /\.mroom-page__wordmark-text,\s*\.mroom-page__plan-word\s*\{[^}]*clip: rect\(0, 0, 0, 0\);/,
    );

    expect(rule('.mroom-page__caption--chrome')).toMatch(/width:\s*0;/);
    expect(rule('.mroom-page__controls')).toMatch(/overflow:\s*clip;/);
  });

  it('hands the walk chips to the House and palette on a phone-width bar', () => {
    expect(block('@container mroom-bar (max-width: 36rem)')).toMatch(
      /\.mroom-page__controls\s*\{\s*display:\s*none;/,
    );
  });

  it('layers the House drawer on the app overlay token, below modals', () => {
    expect(rule('.mroom-house')).toMatch(/z-index:\s*var\(--z-overlay\);/);
    expect(css).not.toMatch(/z-index:\s*80;/);
    expect(rule('.mroom-jump')).toMatch(/z-index:\s*var\(--z-modal\);/);
  });

  it('keeps HUD motion opt-in and finite, with a forced-colours fallback', () => {
    const motion = block('@media (prefers-reduced-motion: no-preference)');
    expect(motion).toMatch(/\.mroom-house__panel\s*\{\s*animation:\s*mroom-house-in/);
    expect(motion).not.toMatch(/infinite/);
    expect(rule('.mroom-house__panel')).not.toMatch(/animation|transition/);
    expect(rule('.mroom-page__house,\n.mroom-page__jump,\n.mroom-page__sweep')).not.toMatch(
      /transition/,
    );

    const forced = block('@media (forced-colors: active)');
    expect(forced).toMatch(/\.mroom-page__house-strip,\s*\.mroom-house__panel\s*\{[^}]*CanvasText/);
    expect(forced).toMatch(/\.mroom-page__plan-ring\s*\{[^}]*forced-color-adjust:\s*none;/);
    expect(forced).toMatch(/\[aria-expanded='true'\][\s\S]*?outline:\s*2px solid Highlight;/);
  });

  it('gives portaled jump and blitz overlays a self-contained dark palette', () => {
    expect(css).toMatch(/\.mroom-jump,\s*\.mroom-blitz\s*\{[\s\S]*?--mroom-ink:\s*#e8eaec;/);
    expect(css).not.toMatch(/\.mroom-jump,\s*\.mroom-blitz\s*\{[\s\S]*?--mroom-ink:\s*var\(--text/);
  });

  it('wraps the phone toolbar before its touch controls overflow', () => {
    const phoneCss = block('@media (max-width: 480px)');

    expect(phoneCss).toMatch(/\.mroom-page__house-strip\s*\{[^}]*flex-wrap:\s*wrap;/);
    expect(phoneCss).toMatch(/\.mroom-page__hud-actions\s*\{[^}]*max-inline-size:\s*100%;/);
    expect(phoneCss).toMatch(
      /\.mroom-page__scratch\s*\{[^}]*min-width:\s*var\(--studio-target-h, 2\.75rem\);[^}]*min-height:\s*var\(--studio-target-h, 2\.75rem\);/,
    );
    expect(phoneCss).toMatch(/\.mroom-house__panel\s*\{[^}]*width:\s*100%;/);
  });

  it('keeps compact room launch actions large enough to operate', () => {
    expect(css).toMatch(
      /\.mroom-launches \.two-sum-steps__anim-btn,\s*\.mroom-launches__anim\s*\{[\s\S]*?width:\s*1\.5rem;[\s\S]*?height:\s*1\.5rem;/,
    );
    expect(css).toMatch(
      /\.mroom-launches \.open-dojo-button--icon\s*\{[\s\S]*?width:\s*1\.5rem;[\s\S]*?height:\s*1\.5rem;/,
    );
  });

  it('lets guest and compare plaques keep launchers beside the title', () => {
    expect(css).toMatch(
      /\.mroom-page__caption:has\(> \.mroom-launches:not\(:empty\)\)\s*\{[\s\S]*?grid-template-columns:\s*minmax\(0, 1fr\) auto;/,
    );
    expect(css).toMatch(
      /\.mroom-page__caption > \.mroom-launches\s*\{[\s\S]*?grid-row:\s*2 \/ span 2;/,
    );
    expect(css).toMatch(
      /\.mroom-page__caption > \.mroom-launches \.two-sum-steps__anim-btn,[\s\S]*?aspect-ratio:\s*1;/,
    );
  });
});
