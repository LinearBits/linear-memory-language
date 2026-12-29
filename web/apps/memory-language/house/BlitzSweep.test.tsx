/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// The view is the room's own data pipeline — payload fetch, publication
// overlays, scene assembly. None of that is what a sweep does with a room, and
// mocking it keeps this suite about the drill.
const view = vi.hoisted(() => ({
  turn: 'Ledger clerk pockets the complement.',
  loading: false,
  error: null as string | null,
  plate: true,
}));
const personalization = vi.hoisted(() => ({
  canMark: true,
  canSave: true,
  savesToAccount: true,
  needsSignIn: true,
  pending: false,
  planUnresolved: false,
  requireAccount: vi.fn(),
}));
vi.mock('@/hooks/usePersonalizationAccess', () => ({
  usePersonalizationAccess: () => personalization,
}));
vi.mock('./useMemoryRoomView', () => ({
  useMemoryRoomView: (door: { itemId: string; title: string }) => ({
    door,
    rooms: [],
    room: view.plate
      ? {
          id: `${door.itemId}-room`,
          name: `The ${door.title} Room`,
          imageUrl: `https://example.test/${door.itemId}.webp`,
          imageWidth: 1024,
          imageHeight: 768,
        }
      : null,
    roomIndex: 0,
    scene: { hotspots: [] },
    payload: view.turn ? { summary: { turn: view.turn } } : null,
    payloadLoading: view.loading,
    payloadError: view.error,
  }),
}));

import {
  drillScoresFor,
  resetMemoryRoomDrillScoresForTests,
  MEMORY_ROOM_HOUSE_SCORE_ID,
} from '../rooms/house';
import { BlitzSweep } from './BlitzSweep';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';

function door(itemId: string, roomKey = itemId): MemoryRoomDoor {
  return {
    itemId,
    pluginId: undefined,
    title: itemId,
    difficulty: 'Easy',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'searching',
    topicTitle: 'Searching',
    ordinal: 1,
    roomKey,
  };
}

function walkOf(doors: readonly MemoryRoomDoor[]): EntitledMemoryRoomWalk {
  return {
    ...buildMemoryRoomWalk([...doors]),
    total: doors.length,
    withheld: 0,
    freeAccountRooms: doors.length,
    freeAccountDoors: doors,
    limit: 'none',
  };
}

const TWO = walkOf([door('two-sum'), door('three-sum')]);

/**
 * Reduced motion by default: no countdown runs, so the suite never races a
 * real interval — and these suites do not fake timers.
 */
function stubReducedMotion(reduce: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reduce && query.includes('reduce'),
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }));
}

function panel() {
  return screen.getByRole('dialog');
}

function finishPlateLoad() {
  const img = document.querySelector<HTMLImageElement>('.mroom-blitz__plate img');
  if (img) fireEvent.load(img);
}

beforeEach(() => {
  view.turn = 'Ledger clerk pockets the complement.';
  view.loading = false;
  view.error = null;
  view.plate = true;
  stubReducedMotion(true);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  resetMemoryRoomDrillScoresForTests();
  localStorage.clear();
  personalization.canMark = true;
  personalization.canSave = true;
  personalization.savesToAccount = true;
  personalization.needsSignIn = true;
  personalization.pending = false;
  personalization.planUnresolved = false;
  personalization.requireAccount.mockClear();
});

describe('BlitzSweep', () => {
  it('renders nothing until it is opened', () => {
    render(<BlitzSweep open={false} onClose={vi.fn()} walk={TWO} />);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('holds the turn back until the learner reveals it', () => {
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} startAt="two-sum" />);
    finishPlateLoad();
    expect(screen.queryByText(view.turn)).toBeNull();
    expect(screen.getByText(/Room 1 of 2/)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Reveal the turn/ }));
    expect(screen.getByText(view.turn)).toBeTruthy();
  });

  it('never names the problem on the plate before the reveal', () => {
    // The plate is the prompt. Its accessible name is the room's own name — the
    // cue a sighted learner is looking at — and not the problem title, which
    // would hand over half the answer to a screen-reader user.
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} startAt="two-sum" />);
    expect(screen.getByAltText('The two-sum Room')).toBeTruthy();
    expect(screen.queryByText('two-sum')).toBeNull();
  });

  it('records one blitz row per room graded, and one house row at the end', () => {
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} startAt="two-sum" />);
    finishPlateLoad();

    fireEvent.click(screen.getByRole('button', { name: /Reveal the turn/ }));
    fireEvent.click(screen.getByRole('button', { name: /Got it/ }));
    expect(drillScoresFor('two-sum')).toMatchObject([{ kind: 'blitz', score: 1, rounds: 1 }]);
    // Nothing is filed for the house until the sweep is actually over.
    expect(drillScoresFor(MEMORY_ROOM_HOUSE_SCORE_ID)).toEqual([]);

    finishPlateLoad();
    fireEvent.click(screen.getByRole('button', { name: /Reveal the turn/ }));
    fireEvent.click(screen.getByRole('button', { name: /Missed it/ }));
    expect(drillScoresFor('three-sum')).toMatchObject([{ kind: 'blitz', score: 0 }]);
    expect(drillScoresFor(MEMORY_ROOM_HOUSE_SCORE_ID)).toMatchObject([
      { kind: 'blitz', score: 0.5, rounds: 2 },
    ]);
  });

  it('keeps a guest sweep in this browser and offers the account with Pro', () => {
    personalization.canMark = false;
    personalization.savesToAccount = false;
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} startAt="two-sum" />);
    finishPlateLoad();
    fireEvent.click(screen.getByRole('button', { name: /Reveal the turn/ }));
    fireEvent.click(screen.getByRole('button', { name: /Got it/ }));
    finishPlateLoad();
    fireEvent.click(screen.getByRole('button', { name: /Reveal the turn/ }));
    fireEvent.click(screen.getByRole('button', { name: /Missed it/ }));
    expect(drillScoresFor('two-sum')).toMatchObject([{ kind: 'blitz', score: 1 }]);
    expect(drillScoresFor('three-sum')).toMatchObject([{ kind: 'blitz', score: 0 }]);
    expect(screen.getByText('Saved in this browser, not in your account.')).toBeTruthy();
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Sign in and get Pro to save sweep scores to your account',
      }),
    );
    expect(personalization.requireAccount).toHaveBeenCalledTimes(1);
  });

  it('shows no save hint once sweep scores reach the account', () => {
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} startAt="two-sum" />);
    finishPlateLoad();
    fireEvent.click(screen.getByRole('button', { name: /Reveal the turn/ }));
    fireEvent.click(screen.getByRole('button', { name: /Got it/ }));
    finishPlateLoad();
    fireEvent.click(screen.getByRole('button', { name: /Reveal the turn/ }));
    fireEvent.click(screen.getByRole('button', { name: /Missed it/ }));
    expect(screen.queryByRole('note')).toBeNull();
    expect(screen.queryByRole('button', { name: /to your account/ })).toBeNull();
  });

  it('names the missed rooms at the end and hands each one back', () => {
    const onOpenRoom = vi.fn();
    const onClose = vi.fn();
    render(
      <BlitzSweep open onClose={onClose} walk={TWO} startAt="two-sum" onOpenRoom={onOpenRoom} />,
    );
    finishPlateLoad();

    fireEvent.click(screen.getByRole('button', { name: /Reveal the turn/ }));
    fireEvent.click(screen.getByRole('button', { name: /Missed it/ }));
    finishPlateLoad();
    fireEvent.click(screen.getByRole('button', { name: /Reveal the turn/ }));
    fireEvent.click(screen.getByRole('button', { name: /Got it/ }));

    expect(screen.getByText(/1 of 2 named/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /two-sum/ }));
    expect(onOpenRoom).toHaveBeenCalledWith('two-sum');
    expect(onClose).toHaveBeenCalled();
  });

  it('grades a room once however fast the button is pressed twice', () => {
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} startAt="two-sum" />);
    finishPlateLoad();
    fireEvent.click(screen.getByRole('button', { name: /Reveal the turn/ }));
    const got = screen.getByRole('button', { name: /Got it/ });
    fireEvent.click(got);
    // The node is still in hand after the phase turned over; a second click on
    // it must not file a second row for the room that already moved on.
    fireEvent.click(got);
    expect(drillScoresFor('two-sum')).toHaveLength(1);
    expect(screen.getByText(/Room 2 of 2/)).toBeTruthy();
  });

  it('stops on Escape and reports only what was graded', () => {
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} startAt="two-sum" />);
    finishPlateLoad();
    fireEvent.click(screen.getByRole('button', { name: /Reveal the turn/ }));
    fireEvent.click(screen.getByRole('button', { name: /Got it/ }));
    fireEvent.keyDown(panel(), { key: 'Escape' });

    expect(screen.getByText(/1 of 1 named/)).toBeTruthy();
    expect(screen.getByText(/1 of 2 rooms graded/)).toBeTruthy();
  });

  it('closes, filing nothing, when abandoned before its first grade', () => {
    // A 0 for the house would slander every room the sweep never showed, and
    // a report saying there is nothing to report is one press too many.
    const onClose = vi.fn();
    render(<BlitzSweep open onClose={onClose} walk={TWO} />);
    fireEvent.keyDown(panel(), { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(drillScoresFor(MEMORY_ROOM_HOUSE_SCORE_ID)).toEqual([]);
    expect(screen.queryByText(/nothing to report/)).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Stop the sweep and see the results' }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('drives the whole drill from the keyboard', () => {
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} startAt="two-sum" />);
    finishPlateLoad();
    fireEvent.keyDown(panel(), { key: ' ' });
    expect(screen.getByText(view.turn)).toBeTruthy();
    fireEvent.keyDown(panel(), { key: 'm' });
    expect(drillScoresFor('two-sum')).toMatchObject([{ score: 0 }]);
    expect(screen.getByText(/Room 2 of 2/)).toBeTruthy();
  });

  it('ignores a held key, which would grade the rest of the sweep unseen', () => {
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} startAt="two-sum" />);
    finishPlateLoad();
    fireEvent.keyDown(panel(), { key: ' ', repeat: true });
    expect(screen.queryByText(view.turn)).toBeNull();
    fireEvent.keyDown(panel(), { key: ' ' });
    fireEvent.keyDown(panel(), { key: 'm', repeat: true });
    expect(drillScoresFor('two-sum')).toEqual([]);
    const got = screen.getByRole('button', { name: /Got it/ });
    expect(fireEvent.keyDown(got, { key: 'Enter', repeat: true })).toBe(false);
  });

  it('leaves Space and Enter to whichever control has focus', () => {
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} startAt="two-sum" />);
    finishPlateLoad();
    const pause = screen.getByRole('button', { name: /Pause the sweep/ });
    // The event bubbles to the dialog from the button; the dialog must not read
    // it as "reveal" or Space would stop pausing.
    fireEvent.keyDown(pause, { key: ' ' });
    expect(screen.queryByText(view.turn)).toBeNull();
  });

  it('runs no countdown at all under reduced motion', () => {
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} />);
    expect(screen.queryByRole('timer')).toBeNull();
  });

  it('shows a clock, off any live region, when motion is welcome', () => {
    stubReducedMotion(false);
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} />);
    const clock = screen.getByRole('timer');
    // A polite region here would read a number a second for the whole sweep.
    expect(clock.getAttribute('aria-live')).toBe('off');
  });

  it('pauses itself when the tab goes away', () => {
    stubReducedMotion(false);
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} />);
    finishPlateLoad();
    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    fireEvent(document, new Event('visibilitychange'));
    const resume = screen.getByRole('button', { name: /Resume the sweep/ });
    expect(screen.getByText(/Paused/)).toBeTruthy();
    // Reveal is disabled now; focus must not fall out of the dialog with it.
    expect(document.activeElement).toBe(resume);
    // And the keyboard path agrees with the disabled button.
    fireEvent.keyDown(panel(), { key: ' ' });
    expect(screen.queryByText(view.turn)).toBeNull();
    Object.defineProperty(document, 'hidden', { value: false, configurable: true });
  });

  it('still lets a room be graded when its turn could not be loaded', () => {
    view.turn = '';
    view.error = 'offline';
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} startAt="two-sum" />);
    finishPlateLoad();
    fireEvent.click(screen.getByRole('button', { name: /Reveal the turn/ }));
    expect(screen.getByText(/could not be loaded/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Missed it/ }));
    expect(drillScoresFor('two-sum')).toHaveLength(1);
  });

  it('clears the previous plate and holds the timer and reveal until the next plate loads', () => {
    vi.useFakeTimers();
    try {
      stubReducedMotion(false);
      const pair = walkOf([door('graph-traversal'), door('binary-search')]);
      render(<BlitzSweep open onClose={vi.fn()} walk={pair} startAt="graph-traversal" />);

      const firstImg = screen.getByAltText('The graph-traversal Room') as HTMLImageElement;
      const revealBtn = () =>
        screen.getByRole('button', { name: /Reveal the turn/ }) as HTMLButtonElement;

      // Room 1 stays gated until its plate image loads.
      expect(revealBtn().disabled).toBe(true);
      act(() => {
        vi.advanceTimersByTime(3000);
      });
      expect(screen.getByRole('timer').textContent).toBe('8s');

      fireEvent.load(firstImg);
      expect(revealBtn().disabled).toBe(false);
      fireEvent.click(revealBtn());
      fireEvent.click(screen.getByRole('button', { name: /Got it/ }));

      // Room 2 mounts a fresh <img> (previous plate unmounted immediately),
      // keeps Reveal disabled, and freezes the 8s countdown while the image loads.
      expect(screen.getByText(/Room 2 of 2/)).toBeTruthy();
      expect(firstImg.isConnected).toBe(false);
      const secondImg = screen.getByAltText('The binary-search Room') as HTMLImageElement;
      expect(secondImg).not.toBe(firstImg);
      expect(secondImg.classList.contains('is-loading')).toBe(true);
      expect(secondImg.getAttribute('loading')).toBe('eager');
      expect(revealBtn().disabled).toBe(true);
      expect(screen.getByText('Loading the room…')).toBeTruthy();

      // Keyboard Space/Enter must not reveal before the plate arrives, and the clock stays at 8s.
      fireEvent.keyDown(panel(), { key: ' ' });
      expect(screen.queryByText(view.turn)).toBeNull();
      act(() => {
        vi.advanceTimersByTime(2500);
      });
      expect(screen.getByRole('timer').textContent).toBe('8s');

      // Once Room 2's plate finishes loading, the countdown starts and Reveal enables.
      fireEvent.load(secondImg);
      expect(secondImg.classList.contains('is-loaded')).toBe(true);
      expect(screen.queryByText('Loading the room…')).toBeNull();
      expect(revealBtn().disabled).toBe(false);
      expect(document.activeElement).toBe(revealBtn());

      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(screen.getByRole('timer').textContent).toBe('7s');
    } finally {
      vi.useRealTimers();
    }
  });

  it('unlocks reveal when the next plate fails to load so the learner is never stuck', () => {
    render(<BlitzSweep open onClose={vi.fn()} walk={TWO} startAt="two-sum" />);
    const img = screen.getByAltText('The two-sum Room');
    expect(
      (screen.getByRole('button', { name: /Reveal the turn/ }) as HTMLButtonElement).disabled,
    ).toBe(true);
    fireEvent.error(img);
    expect(screen.getByText(/plate could not be loaded/)).toBeTruthy();
    expect(
      (screen.getByRole('button', { name: /Reveal the turn/ }) as HTMLButtonElement).disabled,
    ).toBe(false);
  });

  it('sweeps a room reachable under two ids only once', () => {
    // buildMemoryRoomWalk does not dedupe; a sweep that trusted `doors` would
    // show one plate twice and file two rows for one room.
    const twinned = walkOf([door('two-sum', 'two-sum'), door('two-sum-imported', 'two-sum')]);
    render(<BlitzSweep open onClose={vi.fn()} walk={twinned} />);
    expect(screen.getByText(/Room 1 of 1/)).toBeTruthy();
  });

  it('says so, rather than starting, when the walk has no rooms', () => {
    render(<BlitzSweep open onClose={vi.fn()} walk={walkOf([])} />);
    expect(screen.getByText(/no rooms on this walk to sweep/)).toBeTruthy();
  });
});
