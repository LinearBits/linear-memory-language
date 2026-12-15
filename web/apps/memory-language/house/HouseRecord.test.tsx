/** @vitest-environment happy-dom */
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import {
  recordDrillScore,
  recordRecallAttempt,
  resetMemoryRoomDrillScoresForTests,
  resetMemoryRoomRecallLogForTests,
} from '../rooms/house';
import { HouseRecord } from './HouseRecord';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';

function door(itemId: string, ordinal: number): MemoryRoomDoor {
  return {
    itemId,
    pluginId: undefined,
    title: itemId,
    difficulty: 'Medium',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'searching',
    topicTitle: 'Searching',
    ordinal,
    roomKey: itemId,
  };
}

function walkOf(open: number, total: number): EntitledMemoryRoomWalk {
  const doors = Array.from({ length: open }, (_, index) => door(`room-${index + 1}`, index + 1));
  return {
    ...buildMemoryRoomWalk(doors),
    total,
    withheld: total - open,
    freeAccountRooms: open,
    freeAccountDoors: doors,
    limit: total > open ? 'plan' : 'none',
  };
}

/** Local noon today, which no timezone can roll into another calendar day. */
function todayAt(hour: number): number {
  const date = new Date();
  date.setHours(hour, 0, 0, 0);
  return date.getTime();
}

afterEach(() => {
  cleanup();
  resetMemoryRoomRecallLogForTests();
  resetMemoryRoomDrillScoresForTests();
  localStorage.clear();
});

describe('HouseRecord', () => {
  it('names open doors separately from the house when the walk is narrowed', () => {
    recordRecallAttempt('room-1', { at: todayAt(9), grades: ['got', 'got', 'got', 'got'] });
    render(<HouseRecord walk={walkOf(24, 381)} />);

    const line = screen.getByText(/walked/).textContent ?? '';
    expect(line).toContain('1 walked');
    expect(line).toContain('24 doors open to you');
    expect(line).toContain('381 in the house');
    // The wrong sentence takes the two numbers as a fraction.
    expect(line).not.toContain('of 24');
  });

  it('drops the "open to you" clause when the whole house is open', () => {
    render(<HouseRecord walk={walkOf(3, 3)} />);

    const line = screen.getByText(/walked/).textContent ?? '';
    expect(line).toContain('0 walked');
    expect(line).toContain('3 in the house');
    expect(line).not.toContain('open to you');
  });

  it('measures the coverage bar against the house, never against a smaller walk', () => {
    recordRecallAttempt('room-1', { at: todayAt(9), grades: ['got', 'got', 'got', 'got'] });
    recordDrillScore('room-2', { at: todayAt(10), kind: 'dots', score: 0.9, rounds: 4 });
    render(<HouseRecord walk={walkOf(24, 381)} />);

    const bar = screen.getByRole('progressbar', { name: /rooms in the house walked/ });
    expect(bar.getAttribute('aria-valuenow')).toBe('2');
    expect(bar.getAttribute('aria-valuemax')).toBe('381');
  });

  it('labels all six boxes with their interval, whether or not they hold rooms', () => {
    render(<HouseRecord walk={walkOf(2, 2)} />);

    for (const [box, days] of [
      [1, 1],
      [2, 2],
      [3, 3],
      [4, 5],
      [5, 8],
      [6, 13],
    ]) {
      expect(
        screen.getByRole('progressbar', {
          name: new RegExp(`^Box ${box}, reviewed every ${days} days?: `),
        }),
      ).toBeTruthy();
    }
  });

  it('puts a twice-cleanly-recalled room in box three and says how many are scheduled', () => {
    recordRecallAttempt('room-1', { at: todayAt(8), grades: ['got', 'got', 'got', 'got'] });
    recordRecallAttempt('room-1', { at: todayAt(9), grades: ['got', 'got', 'got', 'got'] });
    render(<HouseRecord walk={walkOf(2, 2)} />);

    expect(screen.getByRole('progressbar', { name: /^Box 3, .*: 1 room$/ })).toBeTruthy();
    expect(screen.getByText(/1 room is scheduled/)).toBeTruthy();
  });

  it('says nothing is scheduled when a room is only half graded', () => {
    // Walked — the room is in the coverage count — but not schedulable, and
    // the panel must not imply a review it will never queue.
    recordRecallAttempt('room-1', { at: todayAt(9), grades: ['got', null, null, null] });
    render(<HouseRecord walk={walkOf(2, 2)} />);

    expect(screen.getByText(/No room is scheduled yet/)).toBeTruthy();
    expect(screen.getByText(/walked/).textContent).toContain('1 walked');
  });

  it('states the day streak plainly', () => {
    recordDrillScore('room-1', { at: todayAt(9), kind: 'pairs', score: 1, rounds: 6 });
    const { container } = render(<HouseRecord walk={walkOf(2, 2)} />);

    expect(container.querySelector('.mroom-record__streak')?.textContent).toContain(
      '1 day in a row',
    );
  });

  it('gives the heat grid one whole label and no focusable cells', () => {
    recordRecallAttempt('room-1', { at: todayAt(9), grades: ['got', 'got', 'got', 'got'] });
    recordDrillScore('room-1', { at: todayAt(10), kind: 'blitz', score: 0.5, rounds: 3 });
    const { container } = render(<HouseRecord walk={walkOf(2, 2)} />);

    const grid = screen.getByRole('img', { name: '20 weeks, 1 active day, 2 attempts' });
    // 20 columns of 7 — the shape the CSS lays out, and every cell inert.
    expect(grid.querySelectorAll('.mroom-record__cell')).toHaveLength(140);
    expect(container.querySelectorAll('.mroom-record__cell[tabindex]')).toHaveLength(0);
    // The same sentence in text, announced when a log changes underneath.
    expect(screen.getByRole('status').textContent).toBe('20 weeks · 1 active day · 2 attempts');
  });

  it('says the window is empty rather than showing a zero it did not measure', () => {
    render(<HouseRecord walk={walkOf(2, 2)} />);

    expect(screen.getByRole('img', { name: '20 weeks, no active days yet' })).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('20 weeks · nothing recorded yet');
  });
});
