// @vitest-environment node

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

function readCss(url: URL): string {
  return readFileSync(url, 'utf8').replace(
    /^@import\s+['"](\.\/[^'"]+)['"];[ \t]*$/gm,
    (_, rel: string) => readCss(new URL(rel, url)).trimEnd(),
  );
}

const css = readCss(new URL('./memoryLanguageQuiz.css', import.meta.url));

it('pairs reader actions with the Studio foreground, hover and focus roles', () => {
  const primary = css.split(/\n\.mlbible-primary \{/)[1]?.split('}')[0];
  expect(primary).toContain('var(--primary-solid)');
  expect(primary).toContain('var(--primary-solid-foreground)');
  expect(primary).toContain('var(--button-shadow-raised)');
  expect(css).toMatch(/\.mlbible-primary:hover\s*\{[^}]*var\(--primary-solid-hover\)/);
  expect(css).toMatch(/\.mlbible-secondary\):focus-visible\s*\{[^}]*var\(--ring\)/);
});

describe('Memory Language quiz colours', () => {
  it.each([
    ['wrong', 'bad'],
    ['correct', 'good'],
    ['mastered', 'good'],
  ])('pairs each %s marker with the matching theme ink', (state, token) => {
    const targets = state === 'mastered' ? ['feedback'] : ['choice', 'feedback'];
    for (const target of targets) {
      const selector = `.mlbible-${target}.is-${state} > span`;
      const rule = css.split(selector)[1]?.split('}')[0];
      expect(rule, selector).toContain(`background: var(--${token});`);
      expect(rule, selector).toContain(`color: var(--${token}-contrast);`);
    }
  });
});
