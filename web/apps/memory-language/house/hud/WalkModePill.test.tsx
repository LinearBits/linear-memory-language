/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { SessionPlan } from '../sessionPlan';
import { WalkModePill, type WalkModePillProps } from './WalkModePill';

const HOUR = 3_600_000;

function plan(over: Partial<SessionPlan> = {}): SessionPlan {
  return {
    startedAt: Date.now() - HOUR,
    itemIds: Array.from({ length: 10 }, (_, index) => `room-${index}`),
    done: ['room-0', 'room-1', 'room-2'],
    ...over,
  };
}

function renderPill(over: Partial<WalkModePillProps> = {}) {
  const props: WalkModePillProps = {
    scope: { kind: 'none' },
    scopeName: 'The whole house',
    scopeEmpty: false,
    scopeSuspended: false,
    onClearScope: vi.fn(),
    dueScheduled: 0,
    dueCount: 0,
    dueMode: false,
    nextDueInDays: null,
    onToggleDue: vi.fn(),
    plan: null,
    planning: false,
    onEndPlan: vi.fn(),
    ...over,
  };
  return { ...props, ...render(<WalkModePill {...props} />) };
}

afterEach(cleanup);

describe('WalkModePill', () => {
  it('renders nothing while the arrows simply walk the house', () => {
    const { container } = renderPill();
    expect(container.innerHTML).toBe('');
  });

  it("shows tonight's progress and ends the plan on request", () => {
    const { onEndPlan, container } = renderPill({ plan: plan(), planning: true });

    const chip = screen.getByRole('group', { name: "Tonight's walk: 3 of 10 rooms done" });
    expect(chip.classList.contains('mroom-page__plan')).toBe(true);
    expect(chip.querySelector('.mroom-page__plan-count')?.textContent).toBe('Tonight 3/10');
    expect(chip.querySelector('.mroom-page__plan-ring')?.getAttribute('aria-hidden')).toBe('true');
    expect(chip.getAttribute('title')).toBe("Tonight's walk, planned 1 hour ago");
    expect(chip.hasAttribute('data-stale')).toBe(false);
    expect(container.querySelector('.mroom-page__controls')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: "End tonight's walk" }));
    expect(onEndPlan).toHaveBeenCalledTimes(1);
  });

  it('flags a plan left over from another day', () => {
    renderPill({ plan: plan({ startedAt: Date.now() - 2 * 24 * HOUR }), planning: true });

    const chip = screen.getByRole('group', { name: /Tonight's walk/ });
    expect(chip.getAttribute('data-stale')).toBe('true');
    expect(chip.getAttribute('title')).toMatch(/planned 2 days ago/);
  });

  it('keeps a plan fresh up to 18 hours', () => {
    renderPill({ plan: plan({ startedAt: Date.now() - 17 * HOUR }), planning: true });
    expect(screen.getByRole('group', { name: /Tonight's walk/ }).hasAttribute('data-stale')).toBe(
      false,
    );
  });

  it('says when something else is steering the arrows instead of the plan', () => {
    renderPill({ plan: plan(), planning: false });
    expect(screen.getByRole('group', { name: /Tonight's walk/ }).getAttribute('data-paused')).toBe(
      'true',
    );
  });

  it('keeps the scope chip and its honest states', () => {
    const graphs = { kind: 'course', id: 'graphs' } as const;
    const { onClearScope } = renderPill({ scope: graphs, scopeName: 'Graphs', scopeEmpty: true });

    expect(screen.getByText('Graphs').closest('.mroom-page__scope')).toBeTruthy();
    expect(screen.getByText('no rooms open here')).toBeTruthy();
    const clear = screen.getByRole('button', {
      name: 'Walk the whole house again, not just Graphs',
    });
    expect(clear.getAttribute('title')).toMatch(/Walk the whole house again/);
    fireEvent.click(clear);
    expect(onClearScope).toHaveBeenCalledTimes(1);

    cleanup();
    renderPill({ scope: graphs, scopeName: 'Graphs', scopeSuspended: true });
    expect(screen.getByText('paused')).toBeTruthy();
    expect(document.querySelector('.mroom-page__scope')?.getAttribute('data-suspended')).toBe(
      'true',
    );
  });

  it('presses the due chip and disables it when nothing is due', () => {
    const { onToggleDue } = renderPill({ dueScheduled: 4, dueCount: 2, dueMode: true });
    const due = screen.getByRole('button', { name: 'Due today: 2' });
    expect(due.getAttribute('aria-pressed')).toBe('true');
    expect(due.getAttribute('title')).toBe('Walk only the rooms due for review');
    fireEvent.click(due);
    expect(onToggleDue).toHaveBeenCalledTimes(1);

    cleanup();
    renderPill({ dueScheduled: 4, dueCount: 0, nextDueInDays: 1 });
    const idle = screen.getByRole('button', { name: 'Due today: 0' }) as HTMLButtonElement;
    expect(idle.disabled).toBe(true);
    expect(idle.getAttribute('aria-pressed')).toBe('false');
    expect(idle.getAttribute('title')).toBe('Nothing due — next review in 1 day');

    cleanup();
    // Pressed stays pressable, so the learner can always turn the queue off.
    renderPill({ dueScheduled: 4, dueCount: 0, dueMode: true });
    expect(
      (screen.getByRole('button', { name: 'Due today: 0' }) as HTMLButtonElement).disabled,
    ).toBe(false);
  });

  it('names a Practice set walk and lets the learner leave it', () => {
    const onLeavePractice = vi.fn();
    renderPill({ practicing: true, practiceTitle: 'Graphs week', onLeavePractice });
    expect(screen.getByText('Graphs week')).toBeTruthy();
    fireEvent.click(
      screen.getByRole('button', { name: 'Walk the whole house again, not just Graphs week' }),
    );
    expect(onLeavePractice).toHaveBeenCalledTimes(1);
  });
});
