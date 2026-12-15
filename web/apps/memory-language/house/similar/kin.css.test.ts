// @vitest-environment node

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('./kin.css', import.meta.url), 'utf8').replace(
  /\/\*[\s\S]*?\*\//g,
  '',
);

/** The body of the first at-rule whose prelude matches, braces balanced. */
function atRuleBody(source: string, prelude: RegExp): string {
  const match = prelude.exec(source);
  if (!match) return '';
  const open = source.indexOf('{', match.index);
  let depth = 0;
  for (let index = open; index < source.length; index += 1) {
    if (source[index] === '{') depth += 1;
    if (source[index] === '}') depth -= 1;
    if (depth === 0) return source.slice(open + 1, index);
  }
  return '';
}

function ruleBody(selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`).exec(css)?.[1] ?? '';
}

describe('kin.css', () => {
  it('builds on the shared Memory House tokens', () => {
    expect(css).toMatch(/@import\s+'\.\.\/\.\.\/rooms\/memory-room-tokens\.css';/);
  });

  it('carries no hex colour and no literal font size', () => {
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    for (const [, value] of css.matchAll(/font-size:\s*([^;]+);/g)) {
      expect(value, value).toMatch(/^var\(--(?:mroom-)?fs-/);
    }
  });

  it('colours each radar spoke by its axis lane', () => {
    const lanes: Readonly<Record<string, string>> = {
      setting: 'door',
      anchor: 'act',
      kit: 'act',
      starring: 'act',
      register: 'room',
      climb: 'room',
      difficulty: 'room',
      props: 'data',
      modifiers: 'data',
    };
    for (const [axis, lane] of Object.entries(lanes)) {
      const rule = new RegExp(
        `\\.mroom-radar \\[data-axis='${axis}'\\][^{]*\\{\\s*--mroom-radar-lane:\\s*var\\(--mroom-lane-${lane}-ink\\)`,
      );
      expect(css, axis).toMatch(rule);
    }
    expect(ruleBody(".mroom-radar__spoke[data-same='false']")).toMatch(
      /stroke:\s*var\(--mroom-radar-lane\)/,
    );
    expect(ruleBody('.mroom-radar__ring--inner')).toMatch(/stroke:/);
  });

  it('marks a collision in --warn and keeps relations neutral', () => {
    expect(ruleBody(".mroom-kin__verdict[data-pass='false']")).toMatch(/var\(--mroom-warn\)/);
    const relation = ruleBody('.mroom-kin .mroom-similar__chips small');
    expect(relation).toMatch(/color:\s*var\(--mroom-ink-2\)/);
    expect(relation).not.toMatch(/--mroom-lane|--mroom-accent/);
  });

  it('frosts the glass with a fallback where backdrop-filter is missing', () => {
    expect(ruleBody('.mroom-kin .mroom-similar__sheet')).toMatch(
      /backdrop-filter:\s*blur\(var\(--mroom-holo-blur\)\)/,
    );
    expect(atRuleBody(css, /@supports not \(backdrop-filter: blur\(1px\)\)/)).toMatch(
      /--surface-elevated/,
    );
  });

  it('moves only when motion is allowed, and never forever', () => {
    const motion = atRuleBody(css, /@media \(prefers-reduced-motion: no-preference\)/);
    expect(motion).toMatch(/animation:/);
    const still = css.replace(motion, '');
    expect(still).not.toMatch(/\b(?:animation|transition)\s*:/);
    expect(css).not.toMatch(/infinite/);
  });

  it('holds up in forced colours', () => {
    const forced = atRuleBody(css, /@media \(forced-colors: active\)/);
    expect(forced).toMatch(/backdrop-filter:\s*none/);
    expect(forced).toMatch(/CanvasText/);
    expect(forced).toMatch(/Highlight/);
    expect(forced).toMatch(/\.mroom-radar__shape/);
  });
});
