/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { JumpPaletteAction } from './hud/paletteActions';
import { JumpPalette } from './JumpPalette';
import { rememberJump, resetJumpRecentsForTests } from './jumpPaletteModel';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';

function door(over: Partial<MemoryRoomDoor> & Pick<MemoryRoomDoor, 'itemId' | 'title'>) {
  return {
    pluginId: undefined,
    difficulty: 'Easy',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'two-pointers',
    topicTitle: 'Two pointers',
    ordinal: 1,
    roomKey: over.itemId,
    ...over,
  } satisfies MemoryRoomDoor;
}

const TWO_SUM = door({ itemId: 'two-sum', title: 'Two sum', ordinal: 1 });
const REVERSE = door({ itemId: 'reverse-string', title: 'Reverse string', ordinal: 2 });
const CLONE = door({
  itemId: 'clone-graph',
  title: 'Clone graph',
  difficulty: 'Medium',
  courseId: 'graphs',
  courseTitle: 'Graphs',
  topicId: 'traversal',
  topicTitle: 'Traversal',
  ordinal: 3,
});

const HOUSE = buildMemoryRoomWalk([TWO_SUM, REVERSE, CLONE]);

/** Clone is withheld: the palette must still show it, marked. */
const WALK: EntitledMemoryRoomWalk = {
  ...buildMemoryRoomWalk([TWO_SUM, REVERSE]),
  total: 3,
  withheld: 1,
  freeAccountRooms: 2,
  freeAccountDoors: [TWO_SUM, REVERSE],
  limit: 'plan',
};

function renderPalette(open = true, actions?: readonly JumpPaletteAction[]) {
  const handlers = {
    onClose: vi.fn(),
    onOpenDoor: vi.fn(),
    onCompareRoom: vi.fn(),
    onCompareCode: vi.fn(),
    onScope: vi.fn(),
  };
  const view = render(
    <JumpPalette
      open={open}
      walk={WALK}
      house={HOUSE}
      {...handlers}
      {...(actions ? { actions } : {})}
    />,
  );
  return { ...handlers, ...view };
}

function actions() {
  return [
    { id: 'blitz', label: 'Blitz sweep', group: 'Practice', run: vi.fn() },
    { id: 'spatial', label: 'Open Spatial', group: 'Room', keys: 'L', run: vi.fn() },
    {
      id: 'due',
      label: 'Walk only rooms due today',
      group: 'House',
      disabled: true,
      run: vi.fn(),
    },
  ] as const satisfies readonly JumpPaletteAction[];
}

const input = () => screen.getByRole('combobox');
const type = (value: string) => fireEvent.change(input(), { target: { value } });

afterEach(() => {
  cleanup();
  resetJumpRecentsForTests();
  localStorage.clear();
});

describe('JumpPalette', () => {
  it('renders nothing until it is summoned', () => {
    const { container } = renderPalette(false);
    expect(container.innerHTML).toBe('');
  });

  it('is a modal dialog that the immersive-view escape hatch does not claim', () => {
    renderPalette();
    const panel = screen.getByRole('dialog');
    expect(panel.getAttribute('aria-modal')).toBe('true');
    expect(panel.classList.contains('mroom-immersive')).toBe(false);
    expect(document.activeElement).toBe(input());
  });

  it('shows every door, including the ones this viewer cannot open', () => {
    renderPalette();
    const locked = screen.getByText('Clone graph').closest('[role="option"]');
    expect(locked?.getAttribute('data-locked')).toBe('true');
    expect(locked?.textContent).toContain('Locked');
  });

  it('ranks on what is typed', () => {
    renderPalette();
    type('reverse');
    const rows = screen.getAllByRole('option');
    expect(rows).toHaveLength(1);
    expect(rows[0]?.textContent).toContain('Reverse string');
  });

  it('limits the walk to accessible doors and compares the selected result by button', () => {
    const { onCompareRoom } = renderPalette();
    fireEvent.click(screen.getByRole('switch', { name: 'Openable only' }));
    expect(screen.queryByText('Clone graph')).toBeNull();
    expect(document.activeElement).toBe(input());
    type('reverse');
    fireEvent.click(screen.getByRole('button', { name: 'Compare rooms' }));
    expect(onCompareRoom).toHaveBeenCalledWith('reverse-string');
  });

  it('moves the active option without moving focus', () => {
    renderPalette();
    const field = input();
    expect(field.getAttribute('aria-activedescendant')).toBe('mroom-jump-option-0');
    fireEvent.keyDown(field, { key: 'ArrowDown' });
    expect(field.getAttribute('aria-activedescendant')).toBe('mroom-jump-option-1');
    expect(document.activeElement).toBe(field);
    expect(screen.getAllByRole('option')[1]?.getAttribute('aria-selected')).toBe('true');
  });

  it('wraps at the ends so the list is a loop like the walk', () => {
    renderPalette();
    const field = input();
    fireEvent.keyDown(field, { key: 'ArrowUp' });
    expect(field.getAttribute('aria-activedescendant')).toBe('mroom-jump-option-2');
  });

  it('opens the active door on Enter and closes', () => {
    const { onOpenDoor, onClose } = renderPalette();
    type('clone');
    fireEvent.keyDown(input(), { key: 'Enter' });
    // A withheld door is still handed over — the page raises the access dialog.
    expect(onOpenDoor).toHaveBeenCalledWith('clone-graph');
    expect(onClose).toHaveBeenCalled();
  });

  it('compares rooms on Cmd/Ctrl+Enter and solutions on Alt+Enter', () => {
    const { onCompareRoom, onCompareCode } = renderPalette();
    type('reverse');
    fireEvent.keyDown(input(), { key: 'Enter', metaKey: true });
    expect(onCompareRoom).toHaveBeenCalledWith('reverse-string');

    cleanup();
    const second = renderPalette();
    type('reverse');
    fireEvent.keyDown(input(), { key: 'Enter', altKey: true });
    expect(second.onCompareCode).toHaveBeenCalledWith('reverse-string');
    expect(onCompareCode).not.toHaveBeenCalled();
  });

  it('offers to scope the walk when a filter names one place', () => {
    const { onScope, onClose } = renderPalette();
    type('wing:graphs');
    const offer = screen.getByText(/Walk only Graphs/);
    expect(offer.textContent).toContain('1 door)');
    fireEvent.click(offer);
    expect(onScope).toHaveBeenCalledWith({ kind: 'course', id: 'graphs' });
    expect(onClose).toHaveBeenCalled();
  });

  it('opens the door on Enter when a filter comes with search words', () => {
    const { onScope, onOpenDoor } = renderPalette();
    type('wing:arrays reverse');
    fireEvent.keyDown(input(), { key: 'Enter' });
    expect(onOpenDoor).toHaveBeenCalledWith('reverse-string');
    expect(onScope).not.toHaveBeenCalled();
    // The walk offer is still on the list, after the doors.
    cleanup();
    const second = renderPalette();
    type('wing:arrays reverse');
    fireEvent.click(screen.getByText(/Walk only Arrays/));
    expect(second.onScope).toHaveBeenCalledWith({ kind: 'course', id: 'arrays' });
  });

  it('says how many doors answer, and what is withheld', () => {
    renderPalette();
    expect(screen.getByRole('status').textContent).toBe('3 doors, 1 locked');
    type('nothing-here');
    expect(screen.getByRole('status').textContent).toBe('No door matches that.');
    expect(screen.getByText(/Try fewer words/)).toBeTruthy();
  });

  it('opens on the doors most recently jumped to', () => {
    rememberJump('clone-graph');
    renderPalette();
    expect(screen.getAllByRole('option')[0]?.textContent).toContain('Clone graph');
  });

  it('remembers a jump only when the door actually opens for this viewer', () => {
    const { onOpenDoor } = renderPalette();
    type('clone');
    fireEvent.click(screen.getByText('Clone graph'));
    expect(onOpenDoor).toHaveBeenCalledWith('clone-graph');

    cleanup();
    renderPalette();
    // The locked door stays where the house put it: last.
    expect(screen.getAllByRole('option')[0]?.textContent).toContain('Two sum');
  });

  it('closes on Escape', () => {
    const { onClose } = renderPalette();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });

  it('closes when the scrim is pressed', () => {
    const { onClose, container } = renderPalette();
    fireEvent.pointerDown(container.querySelector('.mroom-jump')!);
    expect(onClose).toHaveBeenCalled();
  });

  describe('with actions', () => {
    it('keeps an empty query on the doors, and says how to reach the actions', () => {
      renderPalette(true, actions());
      expect(screen.getByRole('listbox').getAttribute('aria-label')).toBe('Rooms');
      expect(screen.getAllByRole('option')).toHaveLength(3);
      expect(screen.getByRole('status').textContent).toBe('3 doors, 1 locked');
      expect(document.querySelector('.mroom-jump__hint-actions')?.textContent).toBe(
        ' Type > for actions.',
      );
    });

    it('does not mention actions when the page offers none', () => {
      renderPalette();
      expect(document.body.textContent).not.toMatch(/for actions/);
      type('>');
      expect(screen.getByRole('listbox').getAttribute('aria-label')).toBe('Rooms');
    });

    it('lists every action, grouped, once the query opens with >', () => {
      renderPalette(true, actions());
      type('>');

      const list = screen.getByRole('listbox');
      expect(list.getAttribute('aria-label')).toBe('Actions');
      const groups = screen.getAllByRole('group').map((group) => group.getAttribute('aria-label'));
      expect(groups).toEqual(['Room', 'House', 'Practice']);
      const options = screen.getAllByRole('option');
      expect(options.map((option) => option.id)).toEqual([
        'mroom-jump-action-spatial',
        'mroom-jump-action-due',
        'mroom-jump-action-blitz',
      ]);
      expect(options[0]?.textContent).toContain('L');
      expect(options[1]?.getAttribute('aria-disabled')).toBe('true');
      expect(input().getAttribute('aria-activedescendant')).toBe('mroom-jump-action-spatial');
      expect(screen.getByRole('status').textContent).toBe('3 actions');
    });

    it('filters the actions on what follows the >', () => {
      renderPalette(true, actions());
      type('> blitz');
      const options = screen.getAllByRole('option');
      expect(options).toHaveLength(1);
      expect(options[0]?.textContent).toContain('Blitz sweep');
      expect(screen.getByRole('status').textContent).toBe('1 action');

      type('>teleport');
      expect(screen.queryAllByRole('option')).toHaveLength(0);
      expect(screen.getByRole('status').textContent).toBe('No action matches that.');
    });

    it('closes, then runs the action on Enter', async () => {
      const list = actions();
      const { onClose, onOpenDoor } = renderPalette(true, list);
      type('>blitz');
      fireEvent.keyDown(input(), { key: 'Enter' });

      expect(onClose).toHaveBeenCalledTimes(1);
      expect(list[0].run).not.toHaveBeenCalled();
      await Promise.resolve();
      expect(list[0].run).toHaveBeenCalledTimes(1);
      expect(onOpenDoor).not.toHaveBeenCalled();
    });

    it('runs a clicked action too', async () => {
      const list = actions();
      const { onClose } = renderPalette(true, list);
      type('>');
      fireEvent.click(screen.getByText('Open Spatial'));
      expect(onClose).toHaveBeenCalledTimes(1);
      await Promise.resolve();
      expect(list[1].run).toHaveBeenCalledTimes(1);
    });

    it('never runs a disabled action, by key or by pointer', async () => {
      const list = actions();
      const { onClose } = renderPalette(true, list);
      type('>walk');
      expect(input().getAttribute('aria-activedescendant')).toBe('mroom-jump-action-due');
      fireEvent.keyDown(input(), { key: 'Enter' });
      fireEvent.click(screen.getByText('Walk only rooms due today'));
      await Promise.resolve();

      expect(list[2].run).not.toHaveBeenCalled();
      expect(onClose).not.toHaveBeenCalled();
    });

    it('moves through the actions like it moves through doors', () => {
      renderPalette(true, actions());
      type('>');
      fireEvent.keyDown(input(), { key: 'ArrowDown' });
      expect(input().getAttribute('aria-activedescendant')).toBe('mroom-jump-action-due');
      fireEvent.keyDown(input(), { key: 'End' });
      expect(input().getAttribute('aria-activedescendant')).toBe('mroom-jump-action-blitz');
      fireEvent.keyDown(input(), { key: 'ArrowDown' });
      expect(input().getAttribute('aria-activedescendant')).toBe('mroom-jump-action-spatial');
    });

    it('goes back to the doors when the > is deleted', () => {
      const { onOpenDoor } = renderPalette(true, actions());
      type('>');
      type('reverse');
      expect(screen.getByRole('listbox').getAttribute('aria-label')).toBe('Rooms');
      fireEvent.keyDown(input(), { key: 'Enter' });
      expect(onOpenDoor).toHaveBeenCalledWith('reverse-string');
    });
  });
});
