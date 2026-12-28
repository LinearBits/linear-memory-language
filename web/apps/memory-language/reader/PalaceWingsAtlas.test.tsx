/**
 * @vitest-environment happy-dom
 */
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PALACE_WINGS } from '@/lib/memory/memoryDioramaCatalog';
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

  it('clears the previous wing scene and shows a loading placeholder while a delayed next wing image loads', () => {
    render(<PalaceWingsAtlas />);
    const wing2 = PALACE_WINGS[1]!;
    const wing3 = PALACE_WINGS[2]!;
    const wing4 = PALACE_WINGS[3]!;
    const plate = () => document.querySelector<HTMLElement>('.mldio-stage__plate')!;

    // Select Wing 2 and let its image load.
    fireEvent.click(screen.getByRole('button', { name: /Wing 2/ }));
    const wing2Img = screen.getByRole('img', { name: `${wing2.title} — ${wing2.setting}` });
    expect(plate().getAttribute('data-loading')).toBe('true');
    expect(plate().getAttribute('aria-busy')).toBe('true');
    expect(screen.getByText('Loading Wing 2 scene…')).toBeTruthy();

    fireEvent.load(wing2Img);
    expect(plate().getAttribute('data-loading')).toBe('false');
    expect(plate().getAttribute('aria-busy')).toBe('false');
    expect(screen.queryByText('Loading Wing 2 scene…')).toBeNull();
    expect(wing2Img.classList.contains('is-loaded')).toBe(true);

    // Switch to Wing 3 while its image is delayed: Wing 2's <img> must unmount
    // immediately so its bitmap cannot pair with Wing 3's paradox/constraint.
    fireEvent.click(screen.getByRole('button', { name: /Wing 3/ }));
    expect(screen.getByText(wing3.paradox)).toBeTruthy();
    expect(screen.getByText(wing3.constraintQuestion)).toBeTruthy();
    expect(wing2Img.isConnected).toBe(false);

    const wing3Img = screen.getByRole('img', { name: `${wing3.title} — ${wing3.setting}` });
    expect(wing3Img).not.toBe(wing2Img);
    expect(wing3Img.getAttribute('src')).toBe(wing3.image);
    expect(wing3Img.classList.contains('is-loading')).toBe(true);
    expect(plate().getAttribute('data-loading')).toBe('true');
    expect(plate().getAttribute('aria-busy')).toBe('true');
    expect(screen.getByText('Loading Wing 3 scene…')).toBeTruthy();

    // Once the delayed Wing 3 image finishes loading, the placeholder clears.
    fireEvent.load(wing3Img);
    expect(plate().getAttribute('data-loading')).toBe('false');
    expect(plate().getAttribute('aria-busy')).toBe('false');
    expect(screen.queryByText('Loading Wing 3 scene…')).toBeNull();
    expect(wing3Img.classList.contains('is-loaded')).toBe(true);

    // Returning to an already-loaded wing displays immediately with no loading flash.
    fireEvent.click(screen.getByRole('button', { name: /Wing 2/ }));
    expect(plate().getAttribute('data-loading')).toBe('false');
    expect(screen.queryByText(/Loading Wing/)).toBeNull();

    // Error state clears the loading shimmer without blocking the inference loop,
    // and selecting the wing again retries cleanly.
    fireEvent.click(screen.getByRole('button', { name: /Wing 4/ }));
    const wing4Img = screen.getByRole('img', { name: `${wing4.title} — ${wing4.setting}` });
    fireEvent.error(wing4Img);
    expect(plate().getAttribute('data-loading')).toBe('false');
    expect(plate().getAttribute('aria-busy')).toBe('false');
    expect(screen.getByText("Wing 4 scene couldn't load.")).toBeTruthy();
    expect(screen.getByText(wing4.paradox)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Wing 2/ }));
    fireEvent.click(screen.getByRole('button', { name: /Wing 4/ }));
    expect(plate().getAttribute('data-loading')).toBe('true');
    expect(screen.getByText('Loading Wing 4 scene…')).toBeTruthy();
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
