/** @vitest-environment happy-dom */
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DifferenceRadar } from './DifferenceRadar';
import type { CompareAxis, CompareRow } from './roomKinship';

const AXES: readonly CompareAxis[] = [
  'anchor',
  'setting',
  'kit',
  'starring',
  'register',
  'climb',
  'difficulty',
  'props',
  'modifiers',
];

function rowsDiffering(...differing: CompareAxis[]): CompareRow[] {
  return AXES.map((axis) => ({
    axis,
    label: axis,
    left: 'a',
    right: differing.includes(axis) ? 'b' : 'a',
    same: !differing.includes(axis),
  }));
}

function reach(svg: SVGSVGElement, axis: CompareAxis): number {
  const hub = svg.querySelector('.mroom-radar__hub')!;
  const node = svg.querySelector(`.mroom-radar__axis[data-axis="${axis}"] .mroom-radar__node`)!;
  const dx = Number(node.getAttribute('cx')) - Number(hub.getAttribute('cx'));
  const dy = Number(node.getAttribute('cy')) - Number(hub.getAttribute('cy'));
  return Math.hypot(dx, dy);
}

afterEach(cleanup);

describe('DifferenceRadar', () => {
  it('draws nine lane-tagged spokes, hidden from assistive tech', () => {
    const { container } = render(<DifferenceRadar rows={rowsDiffering('setting', 'props')} />);
    const svg = container.querySelector('svg.mroom-radar')!;
    expect(svg.getAttribute('aria-hidden')).toBe('true');

    const spokes = [...svg.querySelectorAll('.mroom-radar__spoke')];
    expect(spokes.map((spoke) => spoke.getAttribute('data-axis'))).toEqual(AXES);
    expect(spokes.filter((spoke) => spoke.getAttribute('data-same') === 'false').length).toBe(2);
    expect(svg.querySelectorAll('.mroom-radar__ring--inner')).toHaveLength(1);
  });

  it('keeps shared axes on the inner ring and spikes the differing ones to the rim', () => {
    const { container } = render(<DifferenceRadar rows={rowsDiffering('setting', 'climb')} />);
    const svg = container.querySelector<SVGSVGElement>('svg.mroom-radar')!;
    const rim = Number(svg.querySelector('.mroom-radar__ring')!.getAttribute('r'));
    const inner = Number(svg.querySelector('.mroom-radar__ring--inner')!.getAttribute('r'));

    expect(inner / rim).toBeCloseTo(0.35, 2);
    expect(reach(svg, 'setting')).toBeCloseTo(rim, 0);
    expect(reach(svg, 'climb')).toBeCloseTo(rim, 0);
    expect(reach(svg, 'anchor')).toBeCloseTo(inner, 0);
    expect(
      svg.querySelector('.mroom-radar__shape')?.getAttribute('points')?.split(' '),
    ).toHaveLength(9);
  });

  it('carries the §13 verdict for the shape', () => {
    // Same anchor, only starring differs: a collision.
    const blur = render(<DifferenceRadar rows={rowsDiffering('starring')} />);
    expect(blur.container.querySelector('svg')?.getAttribute('data-verdict')).toBe('fail');
    blur.unmount();

    const apart = render(<DifferenceRadar rows={rowsDiffering('setting', 'kit')} />);
    expect(apart.container.querySelector('svg')?.getAttribute('data-verdict')).toBe('pass');
  });
});
