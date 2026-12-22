/**
 * @vitest-environment happy-dom
 */
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PalaceWingsAtlas } from './PalaceWingsAtlas';
import { ApplianceShelf } from './ApplianceShelf';
import { CraftedRoomsGallery } from './CraftedRoomsGallery';

describe('PalaceWingsAtlas', () => {
  it('switches wings and gates invariant & code behind explicit reveal', () => {
    const onOpenChapter = vi.fn();
    render(<PalaceWingsAtlas onOpenChapter={onOpenChapter} />);

    expect(screen.getAllByRole('button', { name: /Wing / })).toHaveLength(10);
    expect(screen.queryByText(/3\. Invariant rule/)).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Reveal invariant & code/i }));
    expect(screen.getByText(/3\. Invariant rule/)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Wing 2/ }));
    expect(screen.queryByText(/3\. Invariant rule/)).toBeNull();

    fireEvent.click(screen.getAllByRole('button', { name: /Ch\. \d+:/i })[0]!);
    expect(onOpenChapter).toHaveBeenCalledTimes(1);
  });
});

describe('ApplianceShelf', () => {
  it('renders all 12 canonical appliances and toggles whiteboard code', () => {
    render(<ApplianceShelf />);
    const buttons = screen.getAllByRole('button', { name: /Test & reveal code/i });
    expect(buttons).toHaveLength(12);
    fireEvent.click(buttons[0]!);
    expect(screen.getByRole('button', { name: /Hide whiteboard code/i })).toBeTruthy();
  });
});

describe('CraftedRoomsGallery', () => {
  it('filters between SQL & Relational and Core Missing & Fixed plates', () => {
    render(<CraftedRoomsGallery />);
    expect(screen.getAllByTestId(/^crafted-room-/)).toHaveLength(17);

    fireEvent.click(screen.getByRole('button', { name: 'SQL & Relational' }));
    expect(screen.getAllByTestId(/^crafted-room-/)).toHaveLength(11);

    fireEvent.click(screen.getByRole('button', { name: 'Core Missing & Fixed' }));
    expect(screen.getAllByTestId(/^crafted-room-/)).toHaveLength(6);
  });
});
