/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  EMPTY_MEMORY_ROOM_WALK,
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import type { EntitledMemoryRoomWalk } from '../useEntitledMemoryRoomWalk';
import type { DueMemoryRoomWalk } from '../useDueMemoryRoomWalk';
import { MEMORY_HOUSE_PROMISE } from '@/lib/seo/site';
import {
  markSessionRoomDone,
  readSessionPlan,
  resetMemoryRoomSessionPlanForTests,
  startSessionPlan,
} from '../sessionPlan';
import { MemoryRoomsFoyer } from './MemoryRoomsFoyer';
import { TonightQueue } from './TonightQueue';

// One object per log, as the real stores return until they change.
const logs = vi.hoisted(() => ({ recall: {} as Record<string, unknown>, drill: {} }));
const plates = vi.hoisted(() => ({ resolved: 0 }));
const billingHold = vi.hoisted(() => ({ signedIn: false, unread: false, meError: false }));

vi.mock('@/platform/session/authContext', () => ({
  useAuthOptional: () =>
    billingHold.signedIn ? { profile: { id: 'learner' }, isAnonymous: false } : null,
}));

vi.mock('@linearbits/shared/billing/EntitlementsProvider', () => ({
  useOptionalEntitlements: () => {
    if (!billingHold.signedIn) return null;
    if (billingHold.unread) return { me: null, meError: false };
    if (billingHold.meError) return { me: { plan_id: 'free' }, meError: true };
    return { me: { plan_id: 'free' }, meError: false };
  },
}));

vi.mock('@/surfaces/learning/learn/memory-room/study/recallGrades', async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import('@/surfaces/learning/learn/memory-room/study/recallGrades')
    >();
  return {
    ...actual,
    useRecallLog: () => logs.recall,
  };
});

vi.mock('@/surfaces/learning/learn/memory-room/study/drillScores', async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import('@/surfaces/learning/learn/memory-room/study/drillScores')
    >();
  return {
    ...actual,
    useDrillLog: () => logs.drill,
  };
});

vi.mock(
  '@/surfaces/learning/learn/memory-room/entitledProblemMemoryRooms',
  async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import('@/surfaces/learning/learn/memory-room/entitledProblemMemoryRooms')
      >();
    return {
      ...actual,
      problemMemoryRoomsFromPublicArt: (
        ...args: Parameters<typeof actual.problemMemoryRoomsFromPublicArt>
      ) => {
        plates.resolved += 1;
        return actual.problemMemoryRoomsFromPublicArt(...args);
      },
    };
  },
);

vi.mock('../MemoryRoomsGuestPreview', () => ({
  MemoryRoomsGuestPreview: () => <div data-testid="guest-preview" />,
}));

function door(id: string, title: string, ordinal: number): MemoryRoomDoor {
  return {
    itemId: id,
    pluginId: undefined,
    title,
    difficulty: 'easy',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'two-pointers',
    topicTitle: 'Two pointers',
    ordinal,
    roomKey: id,
  };
}

function entitled(doors: readonly MemoryRoomDoor[], withheld = 0): EntitledMemoryRoomWalk {
  const walk = buildMemoryRoomWalk(doors);
  return {
    ...walk,
    total: doors.length + withheld,
    withheld,
    freeAccountRooms: doors.length,
    freeAccountDoors: doors,
    limit: withheld ? 'plan' : 'none',
  };
}

const emptyDue: DueMemoryRoomWalk = {
  walk: EMPTY_MEMORY_ROOM_WALK,
  dueIds: new Set(),
  scheduled: 0,
  nextDueInDays: null,
  nextDueAfter: () => undefined,
};

const HOUR_MS = 60 * 60 * 1000;

afterEach(() => {
  cleanup();
  resetMemoryRoomSessionPlanForTests();
  vi.useRealTimers();
  logs.recall = {};
  billingHold.signedIn = false;
  billingHold.unread = false;
  billingHold.meError = false;
  vi.unstubAllGlobals();
});

describe('MemoryRoomsFoyer', () => {
  it('starts tonight’s walk by opening the first planned door', () => {
    const doors = [
      door('two-sum-sorted', 'Two sum II (sorted)', 1),
      door('three-sum-core', '3Sum', 2),
    ];
    const onOpenDoor = vi.fn();
    render(
      <MemoryRoomsFoyer
        walk={entitled(doors)}
        dueQueue={emptyDue}
        lastDoor={doors[1]}
        guest={false}
        onOpenDoor={onOpenDoor}
        onOpenPalette={vi.fn()}
      />,
    );

    expect(screen.getByTestId('memory-rooms-foyer')).toBeTruthy();
    expect(screen.getByTestId('memory-rooms-foyer-idea').querySelectorAll('li')).toHaveLength(3);
    expect(screen.getByRole('img', { name: /furniture is the algorithm/ })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Start tonight/ }));
    expect(onOpenDoor).toHaveBeenCalled();
    expect(readSessionPlan()?.itemIds.length).toBeGreaterThan(0);
  });

  it('resumes an unfinished plan at its next room instead of starting a new one', () => {
    const doors = [
      door('two-sum-sorted', 'Two sum II (sorted)', 1),
      door('three-sum-core', '3Sum', 2),
    ];
    startSessionPlan(['two-sum-sorted', 'three-sum-core']);
    markSessionRoomDone('two-sum-sorted');
    const before = readSessionPlan();
    const onOpenDoor = vi.fn();
    render(
      <MemoryRoomsFoyer
        walk={entitled(doors)}
        dueQueue={emptyDue}
        lastDoor={undefined}
        guest={false}
        onOpenDoor={onOpenDoor}
        onOpenPalette={vi.fn()}
      />,
    );

    expect(screen.queryByRole('button', { name: /Start tonight/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Resume tonight's walk · 1 room left/ }));
    expect(onOpenDoor).toHaveBeenCalledWith('three-sum-core');
    expect(readSessionPlan()).toEqual(before);
  });

  it('starts a new walk once every room of the last plan is done', () => {
    const doors = [door('two-sum-sorted', 'Two sum II (sorted)', 1)];
    startSessionPlan(['two-sum-sorted']);
    markSessionRoomDone('two-sum-sorted');
    render(
      <MemoryRoomsFoyer
        walk={entitled(doors)}
        dueQueue={emptyDue}
        lastDoor={undefined}
        guest={false}
        onOpenDoor={vi.fn()}
        onOpenPalette={vi.fn()}
      />,
    );

    expect(screen.queryByRole('button', { name: /Resume tonight/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Start tonight/ }));
    expect(readSessionPlan()?.done).toEqual([]);
  });

  it('does not advertise Continue for a last door this walk cannot open', () => {
    const open = door('two-sum-sorted', 'Two sum II (sorted)', 1);
    const withheld = door('n-queens', 'N-Queens', 9);
    render(
      <MemoryRoomsFoyer
        walk={entitled([open])}
        dueQueue={emptyDue}
        lastDoor={withheld}
        guest={false}
        onOpenDoor={vi.fn()}
        onOpenPalette={vi.fn()}
      />,
    );

    expect(screen.queryByRole('button', { name: /^Continue / })).toBeNull();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/Walk a room/);
    expect(screen.queryByText(/Continue N-Queens/)).toBeNull();
  });

  it('opens the jump palette from the house search field', () => {
    const onOpenPalette = vi.fn();
    render(
      <MemoryRoomsFoyer
        walk={entitled([door('two-sum-sorted', 'Two sum II (sorted)', 1)])}
        dueQueue={emptyDue}
        lastDoor={undefined}
        guest={false}
        onOpenDoor={vi.fn()}
        onOpenPalette={onOpenPalette}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Search the house/ }));
    expect(onOpenPalette).toHaveBeenCalled();
  });

  it('continues the last door when that room is still open', () => {
    const doors = [door('two-sum-sorted', 'Two sum II (sorted)', 1)];
    const onOpenDoor = vi.fn();
    render(
      <MemoryRoomsFoyer
        walk={entitled(doors)}
        dueQueue={emptyDue}
        lastDoor={doors[0]}
        guest={false}
        onOpenDoor={onOpenDoor}
        onOpenPalette={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Continue Two sum II (sorted)' }));
    expect(onOpenDoor).toHaveBeenCalledWith('two-sum-sorted');
  });

  it('uses the guest skeleton without Continue when no door is open', () => {
    render(
      <MemoryRoomsFoyer
        walk={entitled([], 24)}
        dueQueue={emptyDue}
        lastDoor={undefined}
        guest
        onOpenDoor={vi.fn()}
        onOpenPalette={vi.fn()}
      />,
    );

    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/lives in a room/);
    expect(screen.queryByText(MEMORY_HOUSE_PROMISE)).toBeNull();
    expect(screen.getByRole('button', { name: /Sign in free to walk/ })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /^Continue / })).toBeNull();
    expect(screen.getByTestId('guest-preview')).toBeTruthy();
  });

  it('resolves tonight’s plates when the queue changes, not on every foyer render', () => {
    const doors = [
      door('two-sum-sorted', 'Two sum II (sorted)', 1),
      door('three-sum-core', '3Sum', 2),
    ];
    const props = {
      walk: entitled(doors),
      dueQueue: emptyDue,
      lastDoor: undefined,
      guest: false,
      onOpenDoor: vi.fn(),
      onOpenPalette: vi.fn(),
    };
    // Within one clock hour, so the rows cannot relabel between renders.
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 8, 15, 20, 10));
    plates.resolved = 0;
    const view = render(<MemoryRoomsFoyer {...props} />);
    const resolved = plates.resolved;
    expect(resolved).toBe(doors.length);

    view.rerender(<MemoryRoomsFoyer {...props} />);
    vi.setSystemTime(new Date(2026, 8, 15, 20, 50));
    view.rerender(<MemoryRoomsFoyer {...props} />);
    expect(plates.resolved).toBe(resolved);
  });

  it('relabels tonight’s rows on a render after the clock moves on, with the same queue', () => {
    const reviewedAt = new Date(2026, 8, 12, 20, 0).getTime();
    logs.recall = {
      'two-sum-sorted': [{ at: reviewedAt, grades: ['got', 'got', 'got', 'got'] }],
    };
    const props = {
      walk: entitled([door('two-sum-sorted', 'Two sum II (sorted)', 1)]),
      dueQueue: { ...emptyDue, dueIds: new Set(['two-sum-sorted']) },
      lastDoor: undefined,
      guest: false,
      onOpenDoor: vi.fn(),
      onOpenPalette: vi.fn(),
    };
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(reviewedAt + HOUR_MS);
    const view = render(<MemoryRoomsFoyer {...props} />);
    expect(screen.getByText('today')).toBeTruthy();

    // Eleven hours later but past local midnight: the schedule calls it a day.
    vi.setSystemTime(new Date(2026, 8, 13, 7, 0).getTime());
    view.rerender(<MemoryRoomsFoyer {...props} />);
    expect(screen.getByText('1 day ago')).toBeTruthy();

    // A foyer left open for three days: the queue and the log have not changed.
    vi.setSystemTime(reviewedAt + 72 * HOUR_MS);
    view.rerender(<MemoryRoomsFoyer {...props} />);
    expect(screen.getByText('3 days ago')).toBeTruthy();
    expect(screen.queryByText('today')).toBeNull();
  });

  it('reads the local day straight after local midnight, in a half-hour zone too', () => {
    // Discriminating under TZ=Asia/Kolkata: there, flooring to the UTC hour put
    // 00:15 back at 23:30 the evening before.
    const reviewedAt = new Date(2026, 8, 14, 22, 0).getTime();
    logs.recall = {
      'two-sum-sorted': [{ at: reviewedAt, grades: ['got', 'got', 'got', 'got'] }],
    };
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 8, 15, 0, 15));
    render(
      <MemoryRoomsFoyer
        walk={entitled([door('two-sum-sorted', 'Two sum II (sorted)', 1)])}
        dueQueue={{ ...emptyDue, dueIds: new Set(['two-sum-sorted']) }}
        lastDoor={undefined}
        guest={false}
        onOpenDoor={vi.fn()}
        onOpenPalette={vi.fn()}
      />,
    );
    expect(screen.getByText('1 day ago')).toBeTruthy();
    expect(screen.queryByText('today')).toBeNull();
  });

  it('starts a guest walk at the first taste-window door so sign-in keeps the destination', () => {
    const taste = [
      door('two-sum-sorted', 'Two sum II (sorted)', 1),
      door('three-sum-core', '3Sum', 2),
    ];
    const walk: EntitledMemoryRoomWalk = {
      ...buildMemoryRoomWalk([]),
      total: 26,
      withheld: 24,
      freeAccountRooms: 2,
      freeAccountDoors: taste,
      limit: 'sign-in',
    };
    const onOpenDoor = vi.fn();
    render(
      <MemoryRoomsFoyer
        walk={walk}
        dueQueue={emptyDue}
        lastDoor={undefined}
        guest
        onOpenDoor={onOpenDoor}
        onOpenPalette={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Sign in free to walk/ }));
    expect(onOpenDoor).toHaveBeenCalledWith('two-sum-sorted');
    expect(readSessionPlan()?.itemIds).toContain('two-sum-sorted');
  });

  it('sells the wallet to a signed-out visitor who can already walk the taste rooms', () => {
    const doors = [
      door('two-sum-sorted', 'Two sum II (sorted)', 1),
      door('three-sum-core', '3Sum', 2),
    ];
    render(
      <MemoryRoomsFoyer
        walk={entitled(doors, 24)}
        dueQueue={emptyDue}
        lastDoor={undefined}
        guest={false}
        anonymous
        onOpenDoor={vi.fn()}
        onOpenPalette={vi.fn()}
      />,
    );

    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/lives in a room/);
    expect(screen.getByText((text) => text.includes(MEMORY_HOUSE_PROMISE))).toBeTruthy();
    expect(screen.queryByTestId('guest-preview')).toBeNull();
    expect(screen.getByRole('button', { name: /Start tonight/ })).toBeTruthy();
  });

  it('does not sell a token or a sign-in to a signed-in account while the plan has not loaded', () => {
    billingHold.signedIn = true;
    billingHold.unread = true;
    render(
      <MemoryRoomsFoyer
        walk={entitled([], 24)}
        dueQueue={emptyDue}
        lastDoor={undefined}
        guest
        onOpenDoor={vi.fn()}
        onOpenPalette={vi.fn()}
      />,
    );

    expect(
      screen.getByText('Checking your plan…', { selector: '.mroom-foyer__lead' }),
    ).toBeTruthy();
    expect(screen.queryByText(/token opens|Sign in free/i)).toBeNull();
    expect(screen.getByRole('button', { name: 'Checking your plan…' })).toHaveProperty(
      'disabled',
      true,
    );
  });
  it('names Arrays and Dynamic Programming preview collections', () => {
    const arraysDoor: MemoryRoomDoor = {
      ...door('two-sum-sorted', 'Two Sum II', 1),
      previewImageUrl: '/assets/memory-scene-previews/array-test.png',
      previewCollections: ['arrays'],
      previewInferenceLabel: 'Arrays',
      previewDomain: 'Two pointers',
      previewCue: 'Bruno compares two wooden rods at the pantry table.',
    };
    const dpDoor: MemoryRoomDoor = {
      ...door('climbing-stairs', 'Climbing Stairs', 2),
      courseId: 'dynamic-programming',
      courseTitle: 'Dynamic Programming',
      previewImageUrl: '/assets/memory-scene-previews/dp-test.png',
      previewCollections: ['dynamic-programming'],
      previewInferenceLabel: 'Dynamic Programming',
      previewDomain: '1-D DP',
      previewCue: 'Tya chooses a path up the stone steps.',
    };
    const onOpenDoor = vi.fn();
    render(
      <MemoryRoomsFoyer
        walk={entitled([arraysDoor, dpDoor])}
        dueQueue={emptyDue}
        lastDoor={undefined}
        guest={false}
        onOpenDoor={onOpenDoor}
        onOpenPalette={vi.fn()}
      />,
    );

    const arraysSection = screen
      .getByRole('heading', { name: 'Arrays memory rooms' })
      .closest('section');
    const dpSection = screen
      .getByRole('heading', { name: 'Dynamic Programming memory rooms' })
      .closest('section');
    expect(arraysSection?.textContent).toContain('Two Sum II');
    expect(arraysSection?.textContent).toContain('Bruno compares two wooden rods');
    expect(arraysSection?.textContent).toContain('Two pointers');
    expect(dpSection?.textContent).toContain('Climbing Stairs');
    expect(dpSection?.textContent).toContain('Tya chooses a path');
    expect(dpSection?.textContent).toContain('1-D DP');
    fireEvent.click(screen.getByRole('button', { name: /Try a Dynamic Programming room/ }));
    expect(onOpenDoor).toHaveBeenCalledWith('climbing-stairs');
  });
});

describe('TonightQueue', () => {
  it('names a local preview room in the walk queue', () => {
    const previewDoor: MemoryRoomDoor = {
      ...door('climbing-stairs', 'Climbing Stairs', 1),
      previewInferenceLabel: 'Dynamic Programming',
      previewDomain: '1-D DP',
    };
    render(
      <TonightQueue
        rows={[
          {
            itemId: previewDoor.itemId,
            door: previewDoor,
            source: 'fresh',
            state: 'fresh',
            when: null,
            decay: 0,
          },
        ]}
        faces={[null]}
        onOpen={vi.fn()}
      />,
    );
    const row = screen.getByRole('button', { name: /Climbing Stairs/ });
    expect(row.textContent).toContain('1-D DP · Arrays');
  });

  it('waits until a queue plate is near the viewport before requesting it', () => {
    let reveal: (() => void) | undefined;
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: IntersectionObserverCallback) {
          reveal = () =>
            callback(
              [{ isIntersecting: true } as IntersectionObserverEntry],
              this as unknown as IntersectionObserver,
            );
        }
        observe() {}
        disconnect() {}
      },
    );
    render(
      <TonightQueue
        rows={[
          {
            itemId: 'next',
            door: door('next', 'Next door', 1),
            source: 'due',
            state: 'fresh',
            when: null,
            decay: 0,
          },
        ]}
        faces={['https://example.test/visual-cue.webp']}
        onOpen={vi.fn()}
      />,
    );
    expect(document.querySelector('.mroom-tonight__face')).toBeTruthy();
    expect(document.querySelector('.mroom-tonight__face')?.tagName).toBe('SPAN');
    act(() => reveal?.());
    expect(document.querySelector('.mroom-tonight__face')?.tagName).toBe('IMG');
  });

  it('marks the first visible row as next after skipping the foyer hero', () => {
    const rows = [
      {
        itemId: 'hero',
        door: door('hero', 'Hero', 1),
        source: 'due' as const,
        state: 'fresh' as const,
        when: null,
        decay: 0,
      },
      {
        itemId: 'next',
        door: door('next', 'Next door', 2),
        source: 'due' as const,
        state: 'fading' as const,
        when: null,
        decay: 0,
      },
    ];
    render(<TonightQueue rows={rows} faces={[null, null]} onOpen={vi.fn()} skipIndex={0} />);
    const visible = screen.getByRole('button', { name: /Next door/ });
    expect(visible.getAttribute('data-next')).toBe('true');
    expect(visible.textContent).toContain('01');
    expect(screen.queryByRole('button', { name: /Hero/ })).toBeNull();
  });
});
