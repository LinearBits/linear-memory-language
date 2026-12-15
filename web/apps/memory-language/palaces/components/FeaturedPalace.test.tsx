// @vitest-environment happy-dom
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { PALACES } from '../palaces';
import { FeaturedPalace } from './FeaturedPalace';

afterEach(cleanup);

function renderBanner(worlds: number, scenes: number) {
  return render(
    <MemoryRouter>
      <FeaturedPalace
        palace={PALACES[0]!}
        resuming={false}
        remembered={0}
        totals={{ worlds, rooms: 4, scenes, remembered: 0 }}
      />
    </MemoryRouter>,
  );
}

describe('FeaturedPalace', () => {
  it('words the library stats for the counts it shows', () => {
    renderBanner(3, 65);
    expect(screen.getByText('living worlds')).toBeTruthy();
    expect(screen.getByText('memory scenes')).toBeTruthy();
  });

  it('keeps a single world or scene singular', () => {
    renderBanner(1, 1);
    expect(screen.getByText('living world')).toBeTruthy();
    expect(screen.getByText('memory scene')).toBeTruthy();
  });
});
