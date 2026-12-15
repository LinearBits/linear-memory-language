/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { hideMemoryLanguageQuizToday } from '@/lib/memory/memoryLanguageQuizPrompt';
import { resetMemoryRoomChoicesForTests } from '@/store/persistence/memoryRoomChoices';
import { ProblemMemoryRoomButton } from './MemoryRoomDialog';

// The room toolbar carries the orbit trigger and vote chips, whose first read
// is a network call this harness forbids. These tests are not about voting.
vi.mock('@/surfaces/learning/learn/orbit/OrbitButton', () => ({ OrbitButton: () => null }));
vi.mock('@/surfaces/learning/learn/orbit/OrbitReactionBar', () => ({
  OrbitReactionBar: () => null,
}));

// Exercise the verified catalog plate's presentation without the newer class-room default.
vi.mock('@/content/memoryRooms/sceneBookMemoryRoomVariants', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@/content/memoryRooms/sceneBookMemoryRoomVariants')>();
  return {
    ...actual,
    sceneBookMemoryRoomsFor: (
      itemIds: readonly (string | undefined)[],
      label: string,
      state?: 'test' | 'published',
    ) =>
      itemIds.includes('two-sum-sorted')
        ? []
        : actual.sceneBookMemoryRoomsFor(itemIds, label, state),
  };
});

vi.mock('@/surfaces/learning/learn/premium/premiumFeatures', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@/surfaces/learning/learn/premium/premiumFeatures')>();
  return {
    ...actual,
    usePremiumFeature: () => ({
      allowed: true,
      loading: false,
      resolved: true,
      minPlan: 'pro' as const,
      sessionExpired: false,
    }),
  };
});

vi.mock('./useMemoryRoomPayload', () => ({
  useMemoryRoomPayload: () => ({
    payload: {
      itemId: 'two-sum-sorted',
      spec: { id: 'two-sum-sorted' },
      summary: {
        id: 'two-sum-sorted',
        turn: 'Move inward from both ends.',
        rug: { difficulty: 'Medium' },
      },
      referencedLexicon: {},
    },
    loading: false,
    status: 200,
    error: null,
  }),
}));

vi.mock('./useMemoryRoomSceneSpec', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./useMemoryRoomSceneSpec')>();
  return {
    ...actual,
    useMemoryRoomSceneSpec: ({
      base,
    }: {
      base: { key: string; assetPath: string; assetKey?: string; title: string; roomName: string };
    }) => ({
      ...base,
      kindLabel: 'Problem room',
      encoding: 'Move inward from both ends.',
      grammar: 'v2.0',
      verification: 'authored',
      status: 'verified',
      characters: [
        { id: 'ness', role: 'anchor', mode: 'working', action: 'Moves both ends inward.' },
      ],
      facts: [
        { id: 'setting', slot: 'setting', label: 'Pantry', value: 'Sorted jars' },
        { id: 'turn', slot: 'turn', label: 'The turn', value: 'Move inward from both ends.' },
      ],
      plateAlignment: 'legacy',
      hotspots: [
        {
          id: 'turn',
          label: 'The turn',
          x: 50,
          y: 50,
          detail: 'Move inward from both ends.',
          factId: 'turn',
          placement: 'measured',
        },
      ],
      probe: {
        room: 'the pantry',
        who: 'Ness',
        impossible: 'the balance moves the jars',
        means: 'Move inward from both ends.',
      },
    }),
  };
});

vi.mock('@/hooks/useProblemPager', () => ({
  useProblemPagerNavigation: () => ({ navigate: vi.fn(() => true) }),
}));

// Expanding mounts the code pane, which asks for the solution. Bundled code
// alone is enough for the pane; the API half is a network call a unit test
// must not make.
vi.mock('@/platform/api/contentApi', () => ({
  pullContentProblem: () => Promise.resolve(null),
  pullContentProblemResult: () => Promise.resolve({ ok: true, status: 200, data: null }),
}));

afterEach(() => {
  cleanup();
  localStorage.clear();
  resetMemoryRoomChoicesForTests();
});

beforeEach(() => {
  hideMemoryLanguageQuizToday();
});

describe('MemoryRoomDialog presentation', () => {
  it('keeps the room key out of compact mode and reveals it in full dialog mode', async () => {
    render(
      <ProblemMemoryRoomButton
        itemId="two-sum-sorted"
        label="Two sum II (sorted)"
        difficulty="medium"
        tags={['two-pointers', 'array']}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Open memory room for Two sum II (sorted)' }),
    );

    const dialog = screen.getByRole('dialog', { name: 'Two sum II (sorted)' });
    expect(dialog.getAttribute('data-presentation')).toBe('compact');
    expect(dialog.querySelector('header')?.querySelectorAll('button')).toHaveLength(2);
    expect(screen.getByText('Solution 1 · Two pointers')).toBeTruthy();
    expect(screen.queryByText('Room sentence')).toBeNull();
    // Compact is the triptych: the story rail and the tools rail flank the
    // plate; the study tabs and the solution wait until asked for.
    expect(screen.getByRole('complementary', { name: 'Room story' })).toBeTruthy();
    const tools = screen.getByRole('complementary', { name: 'Study tools' });
    expect(within(tools).getByRole('button', { name: /Annotations/ })).toBeTruthy();
    expect(screen.queryByRole('tab', { name: 'Cast' })).toBeNull();
    expect(screen.queryByRole('region', { name: /^Reference solution for/ })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Expand memory room' }));

    expect(dialog.getAttribute('data-presentation')).toBe('expanded');
    // Expanded is a desk: the solution under the plate, the study tabs in the
    // tools rail.
    expect(
      screen.getByRole('region', { name: 'Reference solution for Two sum II (sorted)' }),
    ).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'Cast' }).getAttribute('aria-selected')).toBe('true');

    fireEvent.click(screen.getByRole('tab', { name: 'Clues' }));
    // Every catalogued problem has an authored room sentence, so the study
    // panel is the expected state — not a branch. This used to be written as
    // `if (authored) … else …`, and the else arm was the one that ran: the
    // decoder's plate pins had gone stale against a republished manifest, so
    // the panel showed "needs photo review" everywhere and the test agreed
    // with it. A conditional assertion cannot fail, which is how a dark
    // feature stayed green.
    // The v2.0 sentence arrives from its lazy shard; the plate opened by
    // default is the extended re-shoot, which the synchronous v1.10 registry
    // does not cover, so the authored state is awaited rather than assumed —
    // and asserted, not branched on: a conditional assertion cannot fail.
    expect(await screen.findByText('Room sentence')).toBeTruthy();
    // Paid semantic content comes from the entitled payload, never a bundled
    // room-index fallback. The dialog description must announce that payload.
    await waitFor(() =>
      expect(
        document.getElementById(dialog.getAttribute('aria-describedby')!)?.textContent,
      ).toContain('Move inward from both ends.'),
    );
    expect(screen.getAllByText('Move inward from both ends.').length).toBeGreaterThan(0);

    // The honesty badge on the plate says the same thing in the caption. This
    // plate's cues were measured against the render, so it makes the stronger
    // of the two unverified claims — dots read off THIS painting, as opposed
    // to dots sitting where the grammar says a cue belongs.
    expect(screen.getByRole('button', { name: /^Mapped to this painting\./ })).toBeTruthy();

    fireEvent.click(screen.getByRole('tab', { name: 'Cast' }));
    expect(screen.getByText('Characters in this scene')).toBeTruthy();

    // The plate passport is its own tab; recall deliberately hides everything
    // about the picture until the learner has attempted it.
    fireEvent.click(screen.getByRole('tab', { name: 'About' }));
    expect(screen.getByText('About this painting')).toBeTruthy();

    fireEvent.click(screen.getByRole('tab', { name: 'Recall' }));
    expect(screen.getByText('Which room did you enter?')).toBeTruthy();
    expect(screen.queryByText('About this painting')).toBeNull();
  });
});
