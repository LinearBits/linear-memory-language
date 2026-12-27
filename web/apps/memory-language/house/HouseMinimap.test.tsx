/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  recordDrillScore,
  recordRecallAttempt,
  resetMemoryRoomDrillScoresForTests,
  resetMemoryRoomRecallLogForTests,
} from '../rooms/house';
import { HouseMinimap } from './HouseMinimap';
import { NO_WALK_SCOPE, type WalkScope } from './walkScope';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';

const title = (id: string) => id[0]!.toUpperCase() + id.slice(1);

function door(itemId: string, courseId: string, topicId: string): MemoryRoomDoor {
  return {
    itemId,
    pluginId: undefined,
    title: `Room ${itemId}`,
    difficulty: 'Easy',
    courseId,
    courseTitle: title(courseId),
    topicId,
    topicTitle: title(topicId),
    ordinal: 0,
    roomKey: itemId,
  };
}

const HOUSE = buildMemoryRoomWalk([
  door('a1', 'arrays', 'scanning'),
  door('a2', 'arrays', 'scanning'),
  door('a3', 'arrays', 'searching'),
  door('g1', 'graphs', 'traversal'),
]);

/** This viewer walks two of the four rooms; the other two are withheld. */
function entitled(itemIds: readonly string[]): EntitledMemoryRoomWalk {
  const doors = HOUSE.doors.filter((entry) => itemIds.includes(entry.itemId));
  return {
    ...buildMemoryRoomWalk(doors),
    total: HOUSE.doors.length,
    withheld: HOUSE.doors.length - doors.length,
    freeAccountRooms: doors.length,
    freeAccountDoors: doors,
    limit: doors.length === HOUSE.doors.length ? 'none' : 'plan',
  };
}

function renderMap(
  options: {
    open?: string;
    walkIds?: readonly string[];
    scope?: WalkScope;
    onGo?: (itemId: string) => void;
    onScope?: (scope: WalkScope) => void;
  } = {},
) {
  const walk = entitled(options.walkIds ?? ['a2', 'g1']);
  const open = walk.door(options.open ?? 'a2')!;
  const onGo = options.onGo ?? vi.fn();
  const onScope = options.onScope ?? vi.fn();
  const result = render(
    <HouseMinimap
      door={open}
      walk={walk}
      house={HOUSE}
      scope={options.scope ?? NO_WALK_SCOPE}
      onGo={onGo}
      onScope={onScope}
    />,
  );
  return { ...result, onGo, onScope };
}

afterEach(() => {
  cleanup();
  resetMemoryRoomDrillScoresForTests();
  resetMemoryRoomRecallLogForTests();
  localStorage.clear();
});

describe('HouseMinimap', () => {
  it('draws every room in the house, grouped by wing and floor', () => {
    renderMap();

    expect(screen.getAllByRole('option')).toHaveLength(4);
    expect(screen.getByRole('group', { name: /Arrays wing, 1 of 3 doors/ })).toBeTruthy();
    expect(screen.getByRole('group', { name: /Scanning floor, 1 of 2 doors/ })).toBeTruthy();
  });

  it('marks the open room current and gives it the only tab stop', () => {
    renderMap({ open: 'g1' });

    const current = screen.getByRole('option', { name: /the room you are in/ });
    expect(current.getAttribute('aria-current')).toBe('true');
    expect(current.getAttribute('data-state')).toBe('current');
    expect(
      screen.getAllByRole('option').filter((mark) => mark.getAttribute('tabindex') === '0'),
    ).toEqual([current]);
  });

  it('withholds the number, not the door, for a room outside the walk', () => {
    // An ordinal is an address on THIS viewer's walk. Numbering a withheld
    // room would hand out an address that steps somewhere else.
    const { onGo } = renderMap();
    const locked = screen.getByRole('option', {
      name: 'Room a1, locked — this room is not on your walk',
    });

    expect(locked.getAttribute('aria-disabled')).toBe('true');
    expect(locked.textContent).not.toMatch(/\d/);
    fireEvent.click(locked);
    expect(onGo).not.toHaveBeenCalled();
  });

  it('opens a door on click', () => {
    const { onGo } = renderMap();
    fireEvent.click(screen.getByRole('option', { name: /Room g1/ }));
    expect(onGo).toHaveBeenCalledWith('g1');
  });

  it('scopes the pager from a heading, and clears the scope from the same one', () => {
    const onScope = vi.fn();
    const { rerender } = renderMap({ onScope });

    fireEvent.click(screen.getByRole('button', { name: 'Walk only the Arrays wing' }));
    expect(onScope).toHaveBeenCalledWith({ kind: 'course', id: 'arrays' });

    const walk = entitled(['a2', 'g1']);
    rerender(
      <HouseMinimap
        door={walk.door('a2')!}
        walk={walk}
        house={HOUSE}
        scope={{ kind: 'course', id: 'arrays' }}
        onGo={vi.fn()}
        onScope={onScope}
      />,
    );

    const head = screen.getByRole('button', { name: /only the Arrays wing/ });
    expect(head.getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(head);
    expect(onScope).toHaveBeenLastCalledWith(NO_WALK_SCOPE);
  });

  it('scopes to a floor from the floor heading', () => {
    const onScope = vi.fn();
    renderMap({ onScope });
    fireEvent.click(screen.getByRole('button', { name: 'Walk only the Searching floor' }));
    expect(onScope).toHaveBeenCalledWith({ kind: 'topic', id: 'searching' });
  });

  it('reads walked from either learning log, and says so once', () => {
    recordRecallAttempt('a2', { at: 1, grades: ['got', 'got', 'got', 'got'] });
    recordDrillScore('g1', { at: 2, kind: 'dots', score: 0.5, rounds: 4 });
    renderMap({ open: 'a1', walkIds: ['a1', 'a2', 'g1'] });

    expect(screen.getByRole('option', { name: /Room a2, walked/ })).toBeTruthy();
    expect(screen.getByRole('option', { name: /Room g1, walked/ })).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('2 of 4 doors walked · 1 locked');
  });

  it('moves focus on arrow keys without opening anything', () => {
    // Selection-follows-focus would open a room on every arrow press, which is
    // the opposite of a map you can look around.
    const { onGo } = renderMap();
    const marks = screen.getAllByRole('option');
    const first = marks.find((mark) => mark.getAttribute('tabindex') === '0')!;
    first.focus();

    fireEvent.keyDown(first, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(marks[3]);
    expect(onGo).not.toHaveBeenCalled();

    fireEvent.keyDown(document.activeElement!, { key: 'Home' });
    expect(document.activeElement).toBe(marks[1]);
    expect(onGo).not.toHaveBeenCalled();
  });

  it('claims arrow keys with a role the page’s walk handler stands down for', () => {
    // Without this the map's own arrows would also page the house behind it.
    renderMap();
    const map = screen.getByRole('listbox', { name: 'The house, wing by wing' });
    expect(
      map.closest(
        '[role="slider"], [role="tablist"], [role="radiogroup"], [role="listbox"], [role="menu"], [role="spinbutton"], [data-mroom-scroller]',
      ),
    ).toBe(map);
  });

  it('scrolls the open room’s mark into view when the walk moves', () => {
    const scrolled: HTMLElement[] = [];
    const spy = vi
      .spyOn(HTMLElement.prototype, 'scrollIntoView')
      .mockImplementation(function scrollIntoView(this: HTMLElement) {
        scrolled.push(this);
      });

    const walk = entitled(['a2', 'g1']);
    const { rerender } = render(
      <HouseMinimap
        door={walk.door('a2')!}
        walk={walk}
        house={HOUSE}
        scope={NO_WALK_SCOPE}
        onGo={vi.fn()}
        onScope={vi.fn()}
      />,
    );
    rerender(
      <HouseMinimap
        door={walk.door('g1')!}
        walk={walk}
        house={HOUSE}
        scope={NO_WALK_SCOPE}
        onGo={vi.fn()}
        onScope={vi.fn()}
      />,
    );

    expect(scrolled.at(-1)?.getAttribute('aria-label')).toMatch(/Room g1/);
    spy.mockRestore();
  });
});
