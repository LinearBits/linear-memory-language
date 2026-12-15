// @vitest-environment node

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('./memoryLanguageQuiz.css', import.meta.url), 'utf8');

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
