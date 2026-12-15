/** @vitest-environment happy-dom */
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRoomsCaption } from './MemoryRoomsCaption';

const door = {
  itemId: 'two-sum-sorted',
  title: 'Two sum II (sorted)',
  courseTitle: 'Arrays',
  topicTitle: 'Searching',
};

describe('MemoryRoomsCaption', () => {
  it('reads as a museum plaque: breadcrumb, studio link, detail', () => {
    render(
      <MemoryRoomsCaption
        door={door}
        detail={<p className="mroom-page__turn">sum too big, right steps in</p>}
      />,
    );

    expect(screen.getByText(/Arrays/).closest('.mroom-page__breadcrumb')?.textContent).toMatch(/›/);
    const problem = screen.getByRole('link', { name: 'Two sum II (sorted)' });
    expect(problem.getAttribute('href')).toContain('item=two-sum-sorted');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Two sum II (sorted)');
    expect(screen.getByText('sum too big, right steps in')).toBeTruthy();
  });

  it('parks launch actions beside the breadcrumb and title, not inside the name', () => {
    render(
      <MemoryRoomsCaption
        door={door}
        launches={<div className="mroom-launches">Open</div>}
        detail={<p className="mroom-page__turn">sum too big, right steps in</p>}
      />,
    );

    const caption = document.querySelector('.mroom-page__caption');
    const name = caption?.querySelector('.mroom-page__name');
    const launches = caption?.querySelector('.mroom-launches');
    expect(launches?.parentElement).toBe(caption);
    expect(name?.contains(launches ?? document.createElement('div'))).toBe(false);
    expect(name?.nextElementSibling).toBe(launches);
  });

  it('puts identity in the chrome density and the turn in the plaque density', () => {
    const { rerender } = render(
      <MemoryRoomsCaption
        density="chrome"
        door={door}
        launches={<div className="mroom-launches">Open</div>}
        detail={<p className="mroom-page__turn">sum too big, right steps in</p>}
      />,
    );

    const chrome = document.querySelector('.mroom-page__caption--chrome');
    expect(chrome?.querySelector('h1')?.textContent).toBe('Two sum II (sorted)');
    expect(chrome?.querySelector('.mroom-page__breadcrumb')?.textContent).toMatch(/›/);
    expect(chrome?.querySelector('.mroom-page__turn')).toBeNull();
    expect(screen.queryByText('sum too big, right steps in')).toBeNull();

    rerender(
      <MemoryRoomsCaption
        density="plaque"
        door={door}
        detail={<p className="mroom-page__turn">sum too big, right steps in</p>}
      />,
    );

    const plaque = document.querySelector('.mroom-page__caption--plaque');
    expect(plaque?.querySelector('h1')).toBeNull();
    expect(plaque?.querySelector('.mroom-page__turn')?.textContent).toBe(
      'sum too big, right steps in',
    );
  });
});
