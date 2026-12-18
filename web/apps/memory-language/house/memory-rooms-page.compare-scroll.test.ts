// @vitest-environment happy-dom

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';

function readCss(filePath: string): string {
  const dir = dirname(filePath);
  return readFileSync(filePath, 'utf8').replace(
    /^@import\s+['"](\.\/[^'"]+)['"];[ \t]*$/gm,
    (_, rel: string) => readCss(join(dir, rel)).trimEnd(),
  );
}

const here = dirname(fileURLToPath(import.meta.url));
const css = ['memory-rooms-page.css', 'console/memory-rooms-console.css']
  .map((file) => readCss(join(here, file)))
  .join('\n');

/**
 * The compare view's real class skeleton: RoomCompare's plates in the stage,
 * the console's glass panel in the rail with the Decode face's lens in it.
 * Pinning a sign scrolls the lens into view, which scrolls EVERY scroll
 * container around it, so none of them may also hold the plate or the pin
 * drags the plate off screen.
 */
function mountCompare(width: number, { pairsOpen = false } = {}) {
  (
    window as unknown as { happyDOM: { setViewport(v: { width: number; height: number }): void } }
  ).happyDOM.setViewport({ width, height: 667 });
  document.head.innerHTML = `<style>${css}</style>`;
  document.body.innerHTML = `
    <div class="memory-rooms-page">
      <div class="mroom-page mroom-page__workspace" data-view="compare">
        <div class="mroom-page__chrome"></div>
        <div class="mroom-page__body">
          <section class="mroom-page__stage">
            <div class="mroom-compare">
              <div class="mroom-compare__plates">
                <figure data-testid="plate"><button type="button">1</button></figure>
                <figure></figure>
              </div>
            </div>
          </section>
          <aside class="mroom-page__rail mroom-compare-rail">
            <div class="mroom-console__panel mroom-compare-rail__panel">
              <div class="mroom-console__tabs" role="tablist"></div>
              <div class="mroom-console__faces">
                <div class="mroom-console__face" role="tabpanel" data-active="true">
                  <section class="mroom-kin"${pairsOpen ? ' data-pairs="open"' : ''}>
                    <article data-testid="clue"></article>
                  </section>
                </div>
              </div>
              <footer class="mroom-compare-rail__pair"></footer>
            </div>
          </aside>
        </div>
      </div>
    </div>`;
  const get = (selector: string) => document.querySelector<HTMLElement>(selector)!;
  return {
    body: get('.mroom-page__body'),
    stage: get('.mroom-page__stage'),
    face: get('.mroom-console__face'),
    plate: get('[data-testid="plate"]'),
    clue: get('[data-testid="clue"]'),
  };
}

/** Programmatic scroll containers: `hidden` scrolls for scrollIntoView too. */
const SCROLLS = new Set(['auto', 'scroll', 'overlay', 'hidden']);

/**
 * happy-dom cascades the `overflow` shorthand and the `overflow-y` longhand as
 * unrelated properties, so when a box gets both nobody can say which won.
 */
function overflowY(node: HTMLElement): string {
  const style = getComputedStyle(node);
  const [x = '', y = x] = style.overflow.split(/\s+/).filter(Boolean);
  if (style.overflowY && x) {
    throw new Error(`${node.className} sets both overflow and overflow-y; resolve by hand`);
  }
  return style.overflowY || y;
}

function scrollContainersAround(el: HTMLElement): HTMLElement[] {
  const out: HTMLElement[] = [];
  for (let node = el.parentElement; node; node = node.parentElement) {
    if (SCROLLS.has(overflowY(node))) out.push(node);
  }
  return out;
}

afterEach(() => {
  document.head.innerHTML = '';
  document.body.innerHTML = '';
});

describe('memory rooms compare view scrolling', () => {
  it.each([375, 640, 900, 1280])(
    'at %ipx, focusing a clue card can only scroll boxes that leave the plate alone',
    (width) => {
      const { plate, clue } = mountCompare(width);
      const around = scrollContainersAround(clue);

      expect(around.length).toBeGreaterThan(0);
      expect(around.filter((scroller) => scroller.contains(plate))).toEqual([]);
    },
  );

  it('keeps that separation while the pairs drill takes the rail on phones', () => {
    const { body, plate, clue } = mountCompare(375, { pairsOpen: true });

    expect(scrollContainersAround(clue).filter((scroller) => scroller.contains(plate))).toEqual([]);
    expect(getComputedStyle(body).gridTemplateRows).toMatch(/^minmax\(0, 1fr\) auto$/);
  });

  it('caps the rail row on phones so the plates are not left a sliver', () => {
    const { body } = mountCompare(375);

    expect(getComputedStyle(body).gridTemplateRows).toMatch(/^minmax\(0, 1fr\) fit-content\(/);
  });

  it.each([375, 1280])('keeps the face as the lens scroller at %ipx', (width) => {
    const { face, clue } = mountCompare(width);

    expect(scrollContainersAround(clue)[0]).toBe(face);
  });

  it('lets the plates scroll in their own stage on phones', () => {
    const { stage, plate } = mountCompare(375);

    expect(scrollContainersAround(plate)[0]).toBe(stage);
  });
});
