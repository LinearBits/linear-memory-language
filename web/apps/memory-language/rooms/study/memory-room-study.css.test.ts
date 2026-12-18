// @vitest-environment node

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

function readCss(url: URL): string {
  return readFileSync(url, 'utf8').replace(
    /^@import\s+['"](\.\/[^'"]+)['"];[ \t]*$/gm,
    (_, rel: string) => readCss(new URL(rel, url)).trimEnd(),
  );
}

const css = readCss(new URL('./memory-room-study.css', import.meta.url));

describe('memory room study layout', () => {
  it('keeps the plate alignment control operable at compact sizes', () => {
    expect(css).toMatch(/\.mroom-plate__alignment\s*\{[\s\S]*?min-block-size:\s*1\.5rem;/);
  });

  it('bounds the stacked rail and gives the phone drawer the lower half', () => {
    const stackedStart = css.indexOf('@media (max-width: 1100px)');
    const phoneStart = css.indexOf('@media (max-width: 720px)', stackedStart);
    expect(stackedStart).toBeGreaterThan(-1);
    expect(phoneStart).toBeGreaterThan(stackedStart);

    const stackedCss = css.slice(stackedStart, phoneStart);
    expect(stackedCss).toMatch(/\.mroom-rail\s*\{[\s\S]*?max-height:\s*34rem;/);

    const phoneCss = css.slice(phoneStart);
    expect(phoneCss).toMatch(
      /\.mroom-immersive__drawer\s*\{[\s\S]*?height:\s*calc\(52% - 0\.8rem\);/,
    );
  });
});
