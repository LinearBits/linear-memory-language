/** @vitest-environment happy-dom */
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { registerSurfaceSlots } from '@/components/shared/surfaceSlotRegistry';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { MemoryRoomStudyCode } from './MemoryRoomStudyCode';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';

const SOLUTION_TEXT = 'slow := head\nfast := head';

const session = vi.hoisted(() => ({ ensure: vi.fn(), dispose: vi.fn() }));
vi.mock('@/store/typealong/typeAlongSession', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/store/typealong/typeAlongSession')>();
  return { ...actual, ensureSession: session.ensure, disposeSession: session.dispose };
});

// The surface reads its run through the store; a stub keeps this file on what
// it pins — which run the pane owns, and when it lets go. The real surface is
// exercised in MemoryRoomStudyCode.reveal.test.tsx.
registerSurfaceSlots({
  TypeAlongSurface: () => <div data-testid="type-along-surface" />,
});

const flags = vi.hoisted(() => ({ off: new Set<string>() }));
vi.mock('@/platform/config/useSiteConfigFeatures', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/platform/config/useSiteConfigFeatures')>()),
  useFeatureFlag: (key: string) => !flags.off.has(key),
}));

const itemAccess = vi.hoisted(() => ({
  value: { state: 'open' } as { state: 'open' | 'locked'; reason?: 'plan' },
}));
vi.mock('@/surfaces/learning/learn/premium/CatalogItemGate', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@/surfaces/learning/learn/premium/CatalogItemGate')>();
  return { ...actual, useCatalogItemAccess: () => itemAccess.value };
});

vi.mock(
  '@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions',
  async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import('@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions')
      >();
    return {
      ...actual,
      useMemoryRoomSolution: (subject: { itemId: string } | null) => ({
        solution: subject
          ? {
              itemId: subject.itemId,
              variants: [{ lang: 'go', text: SOLUTION_TEXT }],
              unavailable: false,
              unreachable: false,
            }
          : null,
        retry: () => {},
      }),
    };
  },
);

vi.mock('@/components/code/HighlightedCode', () => ({
  HighlightedCode: ({ code }: { code: string }) => <pre>{code}</pre>,
}));
vi.mock('@/styles/ensureThemeCss', () => ({
  ensureThemeShellCssLoaded: () => Promise.resolve(),
}));

const scene = {
  key: 'n-queens:primary',
  assetPath: 'memory-scenes/problems/backtracking/n-queens.webp',
  grammar: 'v2.0',
  verification: 'authored',
  status: 'verified',
  plateAlignment: 'legacy',
  title: 'N-Queens',
  roomName: 'The Pruning Conservatory',
  kindLabel: 'Problem room',
  encoding: 'Ness places queens and cuts unsafe branches.',
  characters: [],
  facts: [
    {
      id: 'anchor',
      slot: 'anchor',
      label: 'Anchor',
      value: 'Ness closes unsafe routes',
      code: 'Advance `slow` one step and `fast` two.',
    },
  ],
  hotspots: [],
} satisfies MemoryRoomSceneSpec;

function Harness({ authoredScene = scene }: { authoredScene?: MemoryRoomSceneSpec } = {}) {
  return (
    <MemoryRoomStudyProvider
      subject={{ itemId: 'n-queens', title: 'N-Queens', difficulty: 'hard' }}
      rooms={[]}
      room={null}
      roomIndex={0}
      scene={authoredScene}
    >
      <MemoryRoomStudyCode />
    </MemoryRoomStudyProvider>
  );
}

beforeEach(() => {
  itemAccess.value = { state: 'open' };
  session.ensure.mockClear();
  session.dispose.mockClear();
});

afterEach(() => {
  cleanup();
  flags.off.clear();
});

describe('MemoryRoomStudyCode', () => {
  it('shows Design room implementation cues in the Code panel', () => {
    render(<Harness authoredScene={{ ...scene, variantLabel: 'Design Depth Preview' }} />);
    expect(screen.getByRole('group', { name: 'Room implementation steps' })).toBeTruthy();
    expect(screen.getByText('Advance `slow` one step and `fast` two.')).toBeTruthy();
  });

  it('owns one type-along run: created for its first render, kept across re-renders, disposed on unmount', async () => {
    const view = render(<Harness />);
    expect(screen.getByRole('region', { name: 'Reference solution for N-Queens' })).toBeTruthy();
    expect(screen.getByText('Reference solution')).toBeTruthy();
    expect(session.ensure).toHaveBeenCalled();
    const [id, inputs] = session.ensure.mock.calls[0]!;
    expect(id).toMatch(/^tal-mroom-/);
    expect(inputs).toMatchObject({ reference: SOLUTION_TEXT, lang: 'go', itemId: 'n-queens' });

    await screen.findByTestId('type-along-surface');
    view.rerender(<Harness />);
    // Re-asserting the run is idempotent in the store; what must hold is that
    // it is always this pane's one run, and never torn down while it owns it.
    expect(new Set(session.ensure.mock.calls.map(([callId]) => callId))).toEqual(new Set([id]));
    expect(session.dispose).not.toHaveBeenCalled();

    view.unmount();
    expect(session.dispose).toHaveBeenCalledWith(id);
  });

  it('shows the solution read-only, with no run, while the typealong flag is off', () => {
    flags.off.add('typealong');
    render(<Harness />);
    expect(screen.getByText(SOLUTION_TEXT, { normalizer: (text) => text })).toBeTruthy();
    expect(screen.queryByTestId('type-along-surface')).toBeNull();
    expect(session.ensure).not.toHaveBeenCalled();
  });

  it('holds no run while the solution is locked', () => {
    itemAccess.value = { state: 'locked', reason: 'plan' };
    render(<Harness />);
    expect(session.ensure).not.toHaveBeenCalled();
    expect(session.dispose).toHaveBeenCalledTimes(1);
  });
});
