/**
 * @vitest-environment happy-dom
 */
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { placeCastCard } from './MemoryRoomCastCard';
import {
  MemoryRoomPlateFooter,
  memoryRoomPlatePeople,
  memoryRoomSummaryCharacters,
} from './MemoryRoomPlateFooter';
import type { MemoryRoomSceneCharacter } from '@/surfaces/learning/learn/memory-room/decoder/types';

const character = (
  id: MemoryRoomSceneCharacter['id'],
  role: MemoryRoomSceneCharacter['role'],
  extra: Partial<MemoryRoomSceneCharacter> = {},
): MemoryRoomSceneCharacter => ({ id, role, mode: '', action: '', ...extra });

describe('memory room cast card placement', () => {
  it('sits beside a chip on the lower edge so the painting stays visible', () => {
    const beside = placeCastCard(
      { left: 16, top: 500, bottom: 528, width: 88 },
      { height: 180, width: 300 },
      { width: 800, height: 600 },
    );
    expect(beside).toEqual({ placement: 'end', top: 348, left: 114 });

    const high = placeCastCard(
      { left: 16, top: 20, bottom: 48, width: 320 },
      { height: 180, width: 300 },
      { width: 360, height: 600 },
    );
    expect(high.placement).toBe('below');
    expect(high.top).toBe(58);

    const endEdge = placeCastCard(
      { left: 700, top: 500, bottom: 528, width: 80 },
      { height: 100, width: 300 },
      { width: 800, height: 600 },
    );
    expect(endEdge.placement).toBe('start');
    expect(endEdge.left).toBe(390);
  });
});

describe('MemoryRoomPlateFooter', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('credits each painted character once, in scene order, and drops off-frame light', () => {
    const people = memoryRoomPlatePeople({
      characters: [
        character('ben', 'anchor'),
        character('ness', 'witness'),
        character('ben', 'support'),
        character('lumen', 'off-frame-light'),
      ],
    });
    expect(people.map((person) => [person.name, person.role])).toEqual([
      ['Ben', 'Anchor'],
      ['Ness', 'Witness'],
    ]);
  });

  it('describes an anchor by name and technique, and a witness by the face', () => {
    const [ben, ness] = memoryRoomPlatePeople({
      characters: [character('ben', 'anchor'), character('ness', 'witness')],
    });
    expect(ben).toMatchObject({
      title: 'Greedy choice · custom ordering',
      technique: null,
      action: '',
    });
    expect(ben?.bio).toMatch(/ranking/);
    expect(ness).toMatchObject({
      title: 'The digital engineer',
      technique: null,
      action: 'The face carries the room — a retrieval aid, not a technique.',
    });
    expect(ness?.bio).toMatch(/analytical detective/);
  });

  it('keeps what this person is doing in the painting, and the beacon it means', () => {
    const [ness] = memoryRoomPlatePeople({
      characters: [
        character('ness', 'anchor', {
          action: 'Holds a new bread token.',
          beaconName: 'Hash map',
          beaconMeaning: 'Look up the complement before storing the current value.',
        }),
      ],
    });
    expect(ness).toMatchObject({
      action: 'Holds a new bread token.',
      beacon: 'Hash map',
      meaning: 'Look up the complement before storing the current value.',
      technique: 'Backtracking · pruning',
    });
  });

  it('floats one small face per character, named only for assistive tech', () => {
    const { container } = render(
      <MemoryRoomPlateFooter
        scene={{ characters: [character('ben', 'anchor'), character('ness', 'witness')] }}
      />,
    );
    const list = screen.getByRole('list', { name: 'Characters in this painting' });
    const items = within(list).getAllByRole('listitem');
    expect(items.map((item) => item.textContent)).toEqual(['Ben, Anchor', 'Ness, Witness']);
    expect(container.querySelectorAll('.mroom-plate-footer__avatar')).toHaveLength(2);
    expect(container.querySelector('.mroom-plate-footer__room')).toBeNull();
  });

  it('opens a character card on hover and keeps it when pinned', () => {
    vi.useFakeTimers();
    render(<MemoryRoomPlateFooter scene={{ characters: [character('ness', 'anchor')] }} />);
    const chip = screen.getByRole('button', { name: /Ness, Anchor/ });

    fireEvent.pointerEnter(chip);
    expect(screen.queryByRole('tooltip')).toBeNull();
    act(() => {
      vi.advanceTimersByTime(140);
    });

    const tip = screen.getByRole('tooltip');
    expect(tip.textContent).toMatch(/Ness/);
    expect(tip.textContent).toMatch(/The digital engineer/);
    expect(tip.textContent).toMatch(/analytical detective/);
    expect(tip.textContent).toMatch(/Backtracking/);
    expect(tip.textContent).toMatch(/Tap, click or press Enter to pin/);

    fireEvent.pointerLeave(chip);
    act(() => {
      vi.advanceTimersByTime(140);
    });
    expect(screen.queryByRole('tooltip')).toBeNull();

    fireEvent.click(chip);
    expect(screen.getByRole('tooltip').textContent).toMatch(/Esc to close/);
    fireEvent.pointerLeave(chip);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.getByRole('tooltip')).toBeTruthy();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('leaves Escape to a field or a dialog above the plate while a card is showing', () => {
    render(
      <div role="dialog" aria-modal="true" aria-label="Memory room">
        <MemoryRoomPlateFooter scene={{ characters: [character('ness', 'anchor')] }} />
        <textarea aria-label="Notes" />
      </div>,
    );
    const palette = document.createElement('div');
    palette.setAttribute('role', 'dialog');
    palette.setAttribute('aria-modal', 'true');
    const paletteInput = document.createElement('button');
    palette.append(paletteInput);
    document.body.append(palette);
    const onPaletteKey = vi.fn();
    palette.addEventListener('keydown', onPaletteKey);
    const notes = screen.getByRole('textbox', { name: 'Notes' });
    const onNotesKey = vi.fn();
    notes.addEventListener('keydown', onNotesKey);

    fireEvent.click(screen.getByRole('button', { name: /Ness, Anchor/ }));
    expect(screen.getByRole('tooltip')).toBeTruthy();

    // The notes box reverts on Escape; the jump palette closes on it.
    fireEvent.keyDown(notes, { key: 'Escape' });
    expect(onNotesKey).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(paletteInput, { key: 'Escape' });
    expect(onPaletteKey).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('tooltip')).toBeTruthy();

    // Escape from the room itself still closes the card, and only the card.
    const onRoomKey = vi.fn();
    const room = screen.getByRole('dialog', { name: 'Memory room' });
    room.addEventListener('keydown', onRoomKey);
    fireEvent.keyDown(room, { key: 'Escape' });
    expect(screen.queryByRole('tooltip')).toBeNull();
    expect(onRoomKey).not.toHaveBeenCalled();
    palette.remove();
  });

  it('does not teach a witness their own technique', () => {
    render(<MemoryRoomPlateFooter scene={{ characters: [character('ness', 'witness')] }} />);
    fireEvent.focus(screen.getByRole('button', { name: /Ness, Witness/ }));
    const tip = screen.getByRole('tooltip');
    expect(tip.textContent).toMatch(/retrieval aid/);
    expect(tip.textContent).not.toMatch(/Backtracking/);
  });

  it('closes a pinned card on an outside press and on a second click', () => {
    render(<MemoryRoomPlateFooter scene={{ characters: [character('ben', 'anchor')] }} />);
    const chip = screen.getByRole('button', { name: /Ben, Anchor/ });
    fireEvent.click(chip);
    expect(screen.getByRole('tooltip').textContent).toMatch(/Greedy choice/);

    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole('tooltip')).toBeNull();

    fireEvent.click(chip);
    expect(screen.getByRole('tooltip')).toBeTruthy();
    fireEvent.click(chip);
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('draws nothing when nobody is painted in, or while the plate is covered for recall', () => {
    const { container, rerender } = render(<MemoryRoomPlateFooter scene={{ characters: [] }} />);
    expect(container.firstChild).toBeNull();
    rerender(
      <MemoryRoomPlateFooter scene={{ characters: [character('ben', 'anchor')] }} concealed />,
    );
    expect(container.firstChild).toBeNull();
  });

  it('reads the public cast when the authored scene has none', () => {
    const characters = memoryRoomSummaryCharacters({
      owner: null,
      performers: ['dex'],
      cast: ['dex', 'leo', 'h'],
      witness: 'h',
    });
    expect(
      memoryRoomPlatePeople({ characters }).map((person) => [person.name, person.role]),
    ).toEqual([
      ['Dex Spellman', 'Anchor'],
      ['Leo', 'Support'],
      ['H', 'Witness'],
    ]);
  });

  it('loads public credits for a painting without authored scene data', async () => {
    render(
      <MemoryRoomPlateFooter scene={{ characters: [] }} problemId="binary-search" ownPainting />,
    );
    const list = await screen.findByRole('list', { name: 'Characters in this painting' });
    expect(
      within(list)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toEqual(['Ben, Anchor', 'Ness, Witness']);
  });
});
