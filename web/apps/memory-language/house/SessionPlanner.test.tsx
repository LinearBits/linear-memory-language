/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  recordDrillScore,
  recordRecallAttempt,
  resetMemoryRoomDrillScoresForTests,
  resetMemoryRoomRecallLogForTests,
} from '../rooms/house';
import { SessionPlanner } from './SessionPlanner';
import {
  markSessionRoomDone,
  readSessionPlan,
  resetMemoryRoomSessionPlanForTests,
} from './sessionPlan';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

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

function door(itemId: string, ordinal: number): MemoryRoomDoor {
  return {
    itemId,
    pluginId: undefined,
    title: `Room ${itemId.toUpperCase()}`,
    difficulty: 'Easy',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'scanning',
    topicTitle: 'Scanning',
    ordinal,
    roomKey: itemId,
  };
}

const DOORS = ['a', 'b', 'c', 'd', 'e', 'f'].map((id, index) => door(id, index + 1));

function walkOf(doors: readonly MemoryRoomDoor[] = DOORS): EntitledMemoryRoomWalk {
  return {
    ...buildMemoryRoomWalk(doors),
    total: doors.length,
    withheld: 0,
    freeAccountRooms: doors.length,
    freeAccountDoors: doors,
    limit: 'none',
  };
}

function renderPanel(patch: Partial<Parameters<typeof SessionPlanner>[0]> = {}) {
  const onGo = vi.fn<Parameters<typeof SessionPlanner>[0]['onGo']>();
  const onPlanChange = vi.fn<Parameters<typeof SessionPlanner>[0]['onPlanChange']>();
  render(
    <SessionPlanner
      door={DOORS[0]!}
      walk={walkOf()}
      dueIds={new Set()}
      onGo={onGo}
      onPlanChange={onPlanChange}
      {...patch}
    />,
  );
  return { onGo, onPlanChange };
}

const planButton = () => screen.getByRole('button', { name: /Plan tonight’s walk/ });

afterEach(() => {
  cleanup();
  resetMemoryRoomSessionPlanForTests();
  resetMemoryRoomRecallLogForTests();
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

describe('SessionPlanner', () => {
  it('previews what tonight would hold, honestly and by band', () => {
    recordDrillScore('c', { at: 1_000, kind: 'dots', score: 0.2, rounds: 4 });
    recordRecallAttempt('d', { at: 1_000, grades: ['got', 'got', 'got', 'got'] });
    renderPanel({ dueIds: new Set(['a', 'b']) });

    // 2 due, 1 shaky, then fresh rooms up to the chosen size.
    expect(screen.getByText('5 rooms: 2 due, 1 shaky, 2 new.')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: '5' }));
    expect(screen.getByText('5 rooms: 2 due, 1 shaky, 2 new.')).toBeTruthy();
    expect(screen.getByRole('button', { name: '5' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: '10' }).getAttribute('aria-pressed')).toBe('false');
  });

  it('says why there is nothing to plan, and offers no dead button', () => {
    renderPanel({ walk: walkOf([]) });
    expect(screen.getByText('This walk has no rooms to plan.')).toBeTruthy();
    expect(planButton().hasAttribute('disabled')).toBe(true);
  });

  it('starts a plan, reports it, and stores item ids only', () => {
    const { onPlanChange } = renderPanel({ dueIds: new Set(['b']) });
    fireEvent.click(screen.getByRole('button', { name: '5' }));
    fireEvent.click(planButton());

    // Due first, then the never-opened doors nearest the one being stood in.
    // Distance runs both ways round the loop: from door `a`, the last door `f`
    // is one step back, and `e` is two — nearer than `d`, three doors on.
    const itemIds = ['b', 'a', 'f', 'c', 'e'];
    expect(onPlanChange).toHaveBeenCalledWith(itemIds);
    expect(readSessionPlan()?.itemIds).toEqual(itemIds);

    const list = screen.getByRole('list');
    const rows = within(list).getAllByRole('button');
    expect(rows).toHaveLength(5);
    expect(rows[0]!.textContent).toContain('Room B');
    expect(rows[0]!.textContent).toContain('Due');
    expect(rows[1]!.textContent).toContain('New');
  });

  it('keeps a guest walk in this browser and offers the account with Pro', () => {
    personalization.canMark = false;
    personalization.savesToAccount = false;
    renderPanel({ dueIds: new Set(['b']) });
    fireEvent.click(screen.getByRole('button', { name: '5' }));
    fireEvent.click(planButton());
    expect(readSessionPlan()?.itemIds).toEqual(['b', 'a', 'f', 'c', 'e']);
    fireEvent.click(
      screen.getByRole('button', { name: 'Sign in and get Pro to save your walk to your account' }),
    );
    expect(personalization.requireAccount).toHaveBeenCalledTimes(1);
  });

  it('keeps the walk for this visit only while the viewer cannot save', () => {
    personalization.canMark = false;
    personalization.canSave = false;
    personalization.savesToAccount = false;
    renderPanel({ dueIds: new Set(['b']) });
    fireEvent.click(planButton());
    expect(screen.getByRole('status').textContent).toMatch(/^Room \d of 6 tonight/);
    expect(readSessionPlan()).toBeNull();
    expect(localStorage.length).toBe(0);
  });

  it('walks the queue: current step, progress, jumping and finishing', () => {
    const { onGo, onPlanChange } = renderPanel({ dueIds: new Set(['a', 'b', 'c']) });
    fireEvent.click(screen.getByRole('button', { name: '5' }));
    fireEvent.click(planButton());

    const status = screen.getByRole('status');
    expect(status.textContent).toBe('Room 1 of 5 tonight — 0 done.');

    const step = () => screen.getByRole('button', { current: 'step' });
    expect(step().textContent).toContain('Room A');

    // The page marks a room done once it has been visited AND probed.
    act(() => markSessionRoomDone('a'));
    expect(screen.getByRole('status').textContent).toBe('Room 2 of 5 tonight — 1 done.');
    expect(step().textContent).toContain('Room B');

    fireEvent.click(step());
    expect(onGo).toHaveBeenCalledWith('b');

    fireEvent.click(screen.getByRole('button', { name: 'Finish' }));
    expect(onPlanChange).toHaveBeenLastCalledWith(null);
    expect(readSessionPlan()).toBeNull();
    expect(screen.queryByRole('list')).toBeNull();
  });

  it('names the rooms that went badly in the wrap-up, and only tonight’s', () => {
    // Last week's miss must not be held against tonight.
    recordRecallAttempt('a', { at: 1_000, grades: ['missed', 'got', 'got', 'got'] });
    renderPanel({ dueIds: new Set(['a', 'b']) });
    fireEvent.click(screen.getByRole('button', { name: '5' }));
    fireEvent.click(planButton());

    act(() => {
      recordRecallAttempt('b', { at: Date.now(), grades: ['got', 'missed', 'got', 'got'] });
      markSessionRoomDone('b');
    });
    fireEvent.click(screen.getByRole('button', { name: 'Finish' }));

    const wrap = screen.getByRole('region', { name: 'Session wrap-up' });
    expect(within(wrap).getByText(/1 of 5 rooms finished/)).toBeTruthy();
    expect(within(wrap).getByText('Room B')).toBeTruthy();
    expect(within(wrap).queryByText('Room A')).toBeNull();
  });

  it('stops flagging a room once it is repaired later in the same session', () => {
    renderPanel({ dueIds: new Set(['a', 'b']) });
    fireEvent.click(screen.getByRole('button', { name: '5' }));
    fireEvent.click(planButton());

    act(() => {
      const start = Date.now();
      recordRecallAttempt('a', { at: start, grades: ['missed', 'got', 'got', 'got'] });
      recordRecallAttempt('a', { at: start + 1_000, grades: ['got', 'got', 'got', 'got'] });
      recordDrillScore('b', { at: start, kind: 'dots', score: 0.2, rounds: 3 });
      recordDrillScore('b', { at: start + 1_000, kind: 'dots', score: 0.9, rounds: 3 });
    });
    fireEvent.click(screen.getByRole('button', { name: 'Finish' }));

    const wrap = screen.getByRole('region', { name: 'Session wrap-up' });
    expect(within(wrap).queryByText('Room A')).toBeNull();
    expect(within(wrap).queryByText('Room B')).toBeNull();
    expect(within(wrap).getByText(/Nothing you graded or drilled tonight went badly/)).toBeTruthy();
  });

  it('claims nothing about a session that graded nothing', () => {
    renderPanel({ dueIds: new Set(['a']) });
    fireEvent.click(screen.getByRole('button', { name: '5' }));
    fireEvent.click(planButton());
    fireEvent.click(screen.getByRole('button', { name: 'Finish' }));

    const wrap = screen.getByRole('region', { name: 'Session wrap-up' });
    expect(within(wrap).getByText(/No room was graded or drilled tonight/)).toBeTruthy();
  });

  it('abandons without a wrap-up and without touching the logs', () => {
    const { onPlanChange } = renderPanel({ dueIds: new Set(['a']) });
    fireEvent.click(planButton());
    fireEvent.click(screen.getByRole('button', { name: 'Abandon' }));

    expect(onPlanChange).toHaveBeenLastCalledWith(null);
    expect(readSessionPlan()).toBeNull();
    expect(screen.queryByRole('region', { name: 'Session wrap-up' })).toBeNull();
    expect(localStorage.length).toBe(0);
  });

  it('keeps the keyboard in the planner when a button removes itself', () => {
    renderPanel({ dueIds: new Set(['a']) });
    const press = (button: HTMLElement) => {
      button.focus();
      fireEvent.click(button);
      expect(document.activeElement?.className).toBe('mroom-plan');
    };
    press(planButton());
    press(screen.getByRole('button', { name: 'Abandon' }));
    press(planButton());
    press(screen.getByRole('button', { name: 'Finish' }));
  });

  it('names a planned room the walk no longer carries instead of renumbering', () => {
    const { onGo } = renderPanel({ dueIds: new Set(['a', 'f']) });
    fireEvent.click(screen.getByRole('button', { name: '5' }));
    fireEvent.click(planButton());

    // A narrowed scope (or a lapsed plan) can take a door away mid-session.
    cleanup();
    render(
      <SessionPlanner
        door={DOORS[0]!}
        walk={walkOf(DOORS.slice(0, 3))}
        dueIds={new Set(['a'])}
        onGo={onGo}
        onPlanChange={vi.fn()}
      />,
    );

    const rows = within(screen.getByRole('list')).getAllByRole('button');
    expect(rows).toHaveLength(5);
    const missing = rows.find((row) => row.textContent?.includes('Not on this walk'));
    expect(missing).toBeTruthy();
    expect(missing!.hasAttribute('disabled')).toBe(true);
  });

  it('does not tell a gated viewer they have opened the whole house', () => {
    // Every open room walked and nothing due — but 357 rooms are behind a
    // paywall. "You have opened them all" is read by exactly the viewer who
    // has seen least of the house.
    const gated: EntitledMemoryRoomWalk = {
      ...walkOf(),
      total: 381,
      withheld: 375,
      freeAccountRooms: 6,
      limit: 'plan',
    };
    for (const entry of DOORS) {
      recordDrillScore(entry.itemId, { at: Date.now(), kind: 'dots', score: 1, rounds: 3 });
    }
    renderPanel({ walk: gated });
    const preview = document.querySelector('.mroom-plan__preview')?.textContent ?? '';
    expect(preview).not.toMatch(/opened them all/);
    expect(preview).toContain('375');
  });
});
