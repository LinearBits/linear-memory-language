/** @vitest-environment happy-dom */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { catalogAssetUrl } from '@linearbits/shared/assets';
import { requestCloseMemoryRoom } from '@/lib/navigation/memoryRoomRequest';
import type { MemoryRoomSceneBase } from './decoder';
import {
  clearMemoryLanguageQuizHide,
  hideMemoryLanguageQuizToday,
} from '@/lib/memory/memoryLanguageQuizPrompt';
import { resetMemoryRoomChoicesForTests } from '@/store/persistence/memoryRoomChoices';
import { PracticeAccessContext } from '@/surfaces/learning/learn/premium/practiceAccess';
import { ProblemMemoryRoomButton } from './MemoryRoomDialog';
import { registerMemoryLanguageQuizDialog } from '@/lib/memory/memoryLanguageQuizHost';

function registerQuizDialog() {
  registerMemoryLanguageQuizDialog(() =>
    import('../reader/MemoryLanguageQuizDialog').then((module) => ({
      default: module.MemoryLanguageQuizDialog,
    })),
  );
}

const LABEL = 'Two sum II (sorted)';
const ROOM_NAME = LABEL;

/**
 * A pattern lesson with no painting of its own — the only kind of item with
 * more than one room, now that a problem shows its own paintings and nothing
 * else. Pinned through a mock: which lessons still fall back to the shared
 * halls changes every time lesson art is published, and these tests are about
 * the dialog's paging, not about that inventory.
 */
const MULTI = 'pattern-two-pointers';
const HINT = /^Show the \d+ annotations? in this painting$/;
const MULTI_LABEL = 'Two pointers';

const roomsFlag = vi.hoisted(() => ({ on: true }));
const sceneAccess = vi.hoisted(() => ({ allowed: true, loading: false, resolved: true }));
// The problem's own paywall verdict — a memory room follows it (migration 306:
// a Pro-library problem keeps its room for premium_content holders, whatever
// problem_scenes says). Open by default: the entitled viewer the suite renders.
const itemAccess = vi.hoisted(() => ({
  state: 'open' as 'open' | 'resolving' | 'locked',
}));
const payloadHook = vi.hoisted(() => vi.fn());
const decoderHook = vi.hoisted(() => vi.fn());
const localDraft = vi.hoisted(() => ({ enabled: false }));
const loadMirrors = vi.hoisted(() => vi.fn());

vi.mock('@/shell/config/loadMemoryRoomOverrides', () => ({
  ensureMemoryRoomMirrorsLoaded: loadMirrors,
}));

vi.mock('@/surfaces/learning/learn/memory-room/localAuthorBeastDepthRooms', () => ({
  localProblemSecondSolutionRoom: () => null,
  localAuthorBeastDepthRoom: (itemId: string) =>
    localDraft.enabled && itemId === 'prep-arrays-two-sum'
      ? {
          id: 'problem-local-depth',
          kind: 'problem',
          sceneId: 'problem-local-depth',
          name: 'Two sum (Arrays Depth)',
          variant: 'Arrays Depth',
          blurb: 'Local draft',
          imageLogicalPath: 'memory-scenes/problems/arrays/two-sum.webp',
          imageAssetKey: 'local-depth',
          imageWidth: null,
          imageHeight: null,
          imageUrl: '/local-depth.webp',
          gifUrl: null,
          videoUrl: null,
        }
      : null,
}));

// The room toolbar carries the orbit trigger and vote chips, whose first read
// is a network call this harness forbids. These tests are not about voting.
vi.mock('@/surfaces/learning/learn/orbit/OrbitButton', () => ({ OrbitButton: () => null }));
vi.mock('@/surfaces/learning/learn/orbit/OrbitReactionBar', () => ({
  OrbitReactionBar: () => null,
}));

vi.mock('@/platform/config/useSiteConfigFeatures', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/platform/config/useSiteConfigFeatures')>();
  return {
    ...actual,
    useFeatureFlag: (key: string) => (key === 'memory_rooms' ? roomsFlag.on : true),
  };
});

vi.mock('@/surfaces/learning/learn/premium/premiumFeatures', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@/surfaces/learning/learn/premium/premiumFeatures')>();
  return {
    ...actual,
    usePremiumFeature: () => ({
      ...sceneAccess,
      minPlan: 'pro' as const,
      sessionExpired: false,
    }),
  };
});

vi.mock('@/surfaces/learning/learn/premium/CatalogItemGate', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/surfaces/learning/learn/premium/CatalogItemGate')>()),
  useCatalogItemAccess: () => itemAccess,
}));

/**
 * The wallet behind the locked chip. Signed out by default — the suite's other
 * locked cases are about the chip appearing at all, not about its price.
 */
const wallet = vi.hoisted(() => ({
  signedIn: false,
  unlimited: false,
  balance: 0,
  cost: null as number | null,
  errored: false,
  refresh: vi.fn(async () => undefined),
}));
const billing = vi.hoisted(() => ({
  mounted: false,
  meError: false,
  me: null as null,
  refresh: vi.fn(async () => undefined),
}));
vi.mock('@linearbits/shared/billing/EntitlementsProvider', () => ({
  useOptionalEntitlements: () => (billing.mounted ? billing : null),
}));
const openAuthDialog = vi.hoisted(() => vi.fn());
vi.mock('@/platform/session/authDialogStore', () => ({ openAuthDialog }));

vi.mock('@/hooks/useTokens', () => ({
  useTokens: () => ({
    identityResolved: true,
    ready: true,
    loading: false,
    errored: wallet.errored,
    signedIn: wallet.signedIn,
    available: wallet.signedIn && !wallet.errored,
    unlimited: wallet.unlimited,
    balance: wallet.balance,
    allowance: 1000,
    cap: 3000,
    periodEnd: null,
    costOf: () => wallet.cost,
    canAfford: () => wallet.cost !== null && wallet.balance >= wallet.cost,
    isUnlocked: () => false,
    spend: async () => ({ ok: true }),
    refresh: wallet.refresh,
    noteCharged: async () => undefined,
  }),
}));

vi.mock('./useMemoryRoomPayload', () => ({
  useMemoryRoomPayload: (...args: unknown[]) => payloadHook(...args),
}));

vi.mock('@/content/memoryRoomSpecIdentities', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/content/memoryRoomSpecIdentities')>();
  return {
    hasMemoryRoomSpecIdentity: (...args: Parameters<typeof actual.hasMemoryRoomSpecIdentity>) =>
      args[0] === MULTI || actual.hasMemoryRoomSpecIdentity(...args),
  };
});

vi.mock('@/surfaces/learning/learn/memory-room/decoder/specDecode', () => ({
  memoryRoomSceneSpecFromRoomSpec: (...args: unknown[]) => decoderHook(...args),
  decodeMemoryRoom: (...args: unknown[]) => decoderHook(...args),
}));

// Every room read in this file goes through the two hooks above, so a real
// room request is always a leak. It did leak under load: the decoder is reached
// through `import()`, and two first imports in flight at once can resolve to
// the REAL module — whose fetch then failed a later test with "Unexpected
// network requests". Answering here keeps a leak from reaching the network.
vi.mock('@/platform/api/memoryRoomsApi', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/platform/api/memoryRoomsApi')>()),
  pullMemoryRoom: async () => ({ ok: false, status: 404, error: 'memory room not found' }),
}));

vi.mock(
  '@/surfaces/learning/learn/memory-room/entitledProblemMemoryRooms',
  async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import('@/surfaces/learning/learn/memory-room/entitledProblemMemoryRooms')
      >();
    const assets = await import('@linearbits/shared/assets');
    const makeRoom = (
      id: string,
      logicalPath: string,
      name: string,
      variant: string | null,
      kind: 'problem' | 'technique' | 'structure',
    ) => {
      const entry = assets.catalogEntry(logicalPath)!;
      return {
        id,
        kind,
        sceneId: id === 'array' ? 'array' : 'two-pointers',
        name,
        variant,
        blurb: 'Move inward from both ends.',
        imageLogicalPath: logicalPath,
        imageAssetKey: entry.key,
        imageWidth: entry.width ?? null,
        imageHeight: entry.height ?? null,
        imageUrl: assets.catalogAssetUrl(logicalPath)!,
        gifUrl: null,
        videoUrl: assets.catalogAssetUrl(logicalPath.replace(/\.webp$/, '.mp4')),
      } as const;
    };
    return {
      ...actual,
      problemMemoryRoomsForPayload: (
        payload: Parameters<typeof actual.problemMemoryRoomsForPayload>[0],
        identity: Parameters<typeof actual.problemMemoryRoomsForPayload>[1],
      ) =>
        identity.itemId === 'pattern-two-pointers'
          ? [
              makeRoom(
                'two-pointers',
                'memory-scenes/algorithms-house/two-pointers.webp',
                'Two Pointers Hall',
                null,
                'technique',
              ),
              makeRoom(
                'two-pointers-alt-01',
                'memory-scenes/alternatives/two-pointers-alt-01.webp',
                'Two Pointers Hall',
                'Alternate 1',
                'technique',
              ),
              makeRoom(
                'array',
                'memory-scenes/data-structures-cabin/array.webp',
                'Array Room',
                null,
                'structure',
              ),
            ]
          : actual.problemMemoryRoomsForPayload(payload, identity),
    };
  },
);

vi.mock('@/content/_generated/problemMemoryRoomIndex', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@/content/_generated/problemMemoryRoomIndex')>();
  return {
    ...actual,
    GENERATED_PROBLEM_MEMORY_ROOMS: {
      ...actual.GENERATED_PROBLEM_MEMORY_ROOMS,
      // Halls, not its own plate: the multi-room case these tests exercise.
      'pattern-two-pointers': { scenes: ['two-pointers', 'array', 'algorithms'] },
    },
  };
});
const ARRAY_ROOM = catalogAssetUrl('memory-scenes/data-structures-cabin/array.webp');
const ARRAY_VIDEO = catalogAssetUrl('memory-scenes/data-structures-cabin/array.mp4');
const pager = vi.hoisted(() => ({ navigate: vi.fn(() => true) }));

vi.mock('@/hooks/useProblemPager', () => ({
  useProblemPagerNavigation: () => ({ navigate: pager.navigate }),
}));

// The study can fetch the problem's solution for its code pane. The compact
// dialog asks for it only on demand, and these tests never do — but a unit
// test must not be one hover away from a network request either.
vi.mock('@/platform/api/contentApi', () => ({
  pullContentProblem: () => Promise.resolve(null),
  pullProblemSolutions: () => Promise.resolve({ ok: true, status: 200, data: null }),
}));

function renderDialog(itemId = 'two-sum-sorted', label = LABEL) {
  const result = render(<ProblemMemoryRoomButton itemId={itemId} label={label} />);
  const btn = screen.queryByRole('button', { name: `Open memory room for ${label}` });
  if (btn) fireEvent.click(btn);
  return result;
}

beforeEach(() => {
  registerQuizDialog();
  loadMirrors.mockClear();
  window.history.replaceState(null, '', '/learn/studio');
  roomsFlag.on = true;
  Object.assign(sceneAccess, { allowed: true, loading: false, resolved: true });
  Object.assign(wallet, {
    signedIn: false,
    unlimited: false,
    balance: 0,
    cost: null,
    errored: false,
  });
  itemAccess.state = 'open';
  billing.mounted = false;
  billing.meError = false;
  billing.me = null;
  billing.refresh.mockClear();
  payloadHook.mockReset();
  localDraft.enabled = false;
  payloadHook.mockImplementation((itemId: string, _pluginId?: string, enabled = true) => ({
    payload:
      enabled && itemId !== 'golang-tiny-hello'
        ? {
            itemId,
            spec: { id: itemId },
            summary: {
              id: itemId,
              turn: 'Move inward from both ends.',
              rug: { difficulty: 'Medium' },
            },
            referencedLexicon: {},
          }
        : null,
    loading: false,
    status: enabled ? 200 : null,
    error: null,
  }));
  decoderHook.mockReset();
  decoderHook.mockReturnValue(null);
  pager.navigate.mockReset();
  pager.navigate.mockReturnValue(true);
  openAuthDialog.mockReset();
  hideMemoryLanguageQuizToday();
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  resetMemoryRoomChoicesForTests();
  document.documentElement.style.overflow = '';
  vi.restoreAllMocks();
});

describe('MemoryRoomDialog', () => {
  it('hides the chip and fetches nothing when the memory_rooms flag is off', () => {
    roomsFlag.on = false;
    render(<ProblemMemoryRoomButton itemId="two-sum-sorted" label="Two sum II (sorted)" />);
    expect(screen.queryByRole('button', { name: /memory room/i })).toBeNull();
    expect(payloadHook).toHaveBeenCalledWith('two-sum-sorted', undefined, false);
    expect(loadMirrors).not.toHaveBeenCalled();
  });

  it('loads publication overrides when a problem room becomes openable', () => {
    vi.stubEnv('MODE', 'production');
    try {
      render(<ProblemMemoryRoomButton itemId="two-sum-sorted" label="Two sum II (sorted)" />);
      expect(loadMirrors).toHaveBeenCalledOnce();
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it.each(['guest', 'free'])(
    'shows a locked chip, and fetches nothing, for a resolved %s viewer on a locked problem',
    (viewer) => {
      Object.assign(sceneAccess, { allowed: false, loading: false, resolved: true });
      itemAccess.state = 'locked';
      render(<ProblemMemoryRoomButton itemId="two-sum-sorted" label="Two sum II (sorted)" />);

      // The chip used to vanish, which meant nothing on the page said the room
      // existed. It stays, marked locked and with no room to open.
      expect(screen.queryByRole('button', { name: /Open memory room/ })).toBeNull();
      expect(
        screen.getByRole('button', { name: /Two sum II \(sorted\) has a memory room/ }),
      ).toBeTruthy();
      // Still a FETCH gate, not just a render gate: browsing past locked
      // problems must not cost a request each, and the chip draws nothing from
      // the room itself.
      expect(payloadHook).toHaveBeenCalledWith('two-sum-sorted', undefined, false);
      expect(viewer).toMatch(/guest|free/);
    },
  );

  it('does not price the locked chip while the plan has not loaded', () => {
    billing.mounted = true;
    billing.me = null;
    Object.assign(sceneAccess, { allowed: false, loading: false, resolved: true });
    Object.assign(wallet, { signedIn: true, balance: 998, cost: 1 });
    itemAccess.state = 'locked';
    render(
      <PracticeAccessContext.Provider
        value={{ state: 'locked', reason: 'plan', tokenTargetId: 'two-sum-sorted' }}
      >
        <ProblemMemoryRoomButton itemId="two-sum-sorted" label="Two sum II (sorted)" />
      </PracticeAccessContext.Provider>,
    );

    const chip = screen.getByRole('button', {
      name: /Two sum II \(sorted\) has a memory room — checking your plan/,
    });
    expect(chip.getAttribute('aria-label')).not.toContain('1 token');
    fireEvent.click(chip);
    expect(openAuthDialog).not.toHaveBeenCalled();
    expect(billing.refresh).not.toHaveBeenCalled();
  });

  it('prices the locked chip as the problem, not as a subscription', () => {
    // A room comes WITH its problem: one `problem_unlock` opens both, so the
    // chip may not tell a learner holding that price to buy a plan.
    Object.assign(sceneAccess, { allowed: false, loading: false, resolved: true });
    Object.assign(wallet, { signedIn: true, balance: 998, cost: 1 });
    itemAccess.state = 'locked';
    render(
      <PracticeAccessContext.Provider
        value={{ state: 'locked', reason: 'plan', tokenTargetId: 'two-sum-sorted' }}
      >
        <ProblemMemoryRoomButton itemId="two-sum-sorted" label="Two sum II (sorted)" />
      </PracticeAccessContext.Provider>,
    );

    const chip = screen.getByRole('button', { name: /Two sum II \(sorted\) has a memory room/ });
    expect(chip.getAttribute('data-ask')).toBe('token');
    const name = chip.getAttribute('aria-label') ?? '';
    expect(name).toContain('1 token opens this problem, its room with it');
    expect(name).toContain('998 left');
    expect(name).not.toMatch(/\bPro\b/);
  });

  it('quotes the server price on a spent memory room when a problem costs more than one token', () => {
    Object.assign(sceneAccess, { allowed: false, loading: false, resolved: true });
    Object.assign(wallet, { signedIn: true, balance: 0, cost: 4 });
    itemAccess.state = 'locked';
    render(
      <PracticeAccessContext.Provider
        value={{ state: 'locked', reason: 'plan', tokenTargetId: 'two-sum-sorted' }}
      >
        <ProblemMemoryRoomButton itemId="two-sum-sorted" label="Two sum II (sorted)" />
      </PracticeAccessContext.Provider>,
    );

    expect(
      screen.getByRole('button', {
        name: 'Two sum II (sorted) has a memory room — 4 tokens open this problem, and Pro opens it',
      }),
    ).toBeTruthy();
  });

  it('names a leftover that cannot cover the room price', () => {
    Object.assign(sceneAccess, { allowed: false, loading: false, resolved: true });
    Object.assign(wallet, { signedIn: true, balance: 1, cost: 4 });
    itemAccess.state = 'locked';
    render(
      <PracticeAccessContext.Provider
        value={{ state: 'locked', reason: 'plan', tokenTargetId: 'two-sum-sorted' }}
      >
        <ProblemMemoryRoomButton itemId="two-sum-sorted" label="Two sum II (sorted)" />
      </PracticeAccessContext.Provider>,
    );

    expect(
      screen.getByRole('button', {
        name: 'Two sum II (sorted) has a memory room — 1 token left cannot cover it. 4 tokens open this problem, and Pro opens it',
      }),
    ).toBeTruthy();
  });

  it('re-reads the wallet instead of pitching Pro when the balance could not be read', () => {
    Object.assign(sceneAccess, { allowed: false, loading: false, resolved: true });
    Object.assign(wallet, { signedIn: true, balance: 0, cost: 1, errored: true });
    wallet.refresh.mockClear();
    itemAccess.state = 'locked';
    render(
      <PracticeAccessContext.Provider
        value={{ state: 'locked', reason: 'plan', tokenTargetId: 'two-sum-sorted' }}
      >
        <ProblemMemoryRoomButton itemId="two-sum-sorted" label="Two sum II (sorted)" />
      </PracticeAccessContext.Provider>,
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: /Two sum II \(sorted\) has a memory room — your token balance could not be read/,
      }),
    );
    expect(wallet.refresh).toHaveBeenCalled();
    expect(openAuthDialog).not.toHaveBeenCalled();
  });

  it('opens the unanchored sign-in dialog from the locked guest chip', () => {
    Object.assign(sceneAccess, { allowed: false, loading: false, resolved: true });
    itemAccess.state = 'locked';
    render(<ProblemMemoryRoomButton itemId="two-sum-sorted" label="Two sum II (sorted)" />);

    fireEvent.click(
      screen.getByRole('button', { name: /Two sum II \(sorted\) has a memory room/ }),
    );

    expect(openAuthDialog).toHaveBeenCalledWith(
      expect.objectContaining({ tab: 'signup', source: 'locked-memory-room' }),
    );
    expect(openAuthDialog.mock.calls[0]?.[0]).not.toHaveProperty('anchorRef');
  });

  it('promises no room on a locked problem that has none', () => {
    // The chip claims a room exists, so it may only appear where one does. The
    // published spec-id set answers that without a fetch.
    Object.assign(sceneAccess, { allowed: false, loading: false, resolved: true });
    itemAccess.state = 'locked';
    render(<ProblemMemoryRoomButton itemId="golang-tiny-hello" label="Hello" />);

    expect(screen.queryByRole('button')).toBeNull();
  });

  it('keeps the chip from published plates when the rooms API returns nothing', () => {
    Object.assign(sceneAccess, { allowed: false, loading: false, resolved: true });
    itemAccess.state = 'open';
    payloadHook.mockImplementation(() => ({
      payload: null,
      loading: false,
      status: 503,
      error: 'unavailable',
    }));

    render(<ProblemMemoryRoomButton itemId="two-sum-sorted" label="Two sum II (sorted)" />);

    expect(screen.getByRole('button', { name: /Open memory room/ })).toBeTruthy();
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('keeps the chip from published plates while the rooms payload is still loading', () => {
    Object.assign(sceneAccess, { allowed: false, loading: false, resolved: true });
    itemAccess.state = 'open';
    payloadHook.mockImplementation(() => ({
      payload: null,
      loading: true,
      status: null,
      error: null,
    }));

    render(<ProblemMemoryRoomButton itemId="two-sum-sorted" label="Two sum II (sorted)" />);

    expect(screen.getByRole('button', { name: /Open memory room/ })).toBeTruthy();
  });

  it('shows the room for a problem the viewer may already open, without problem_scenes', () => {
    // A room is the picture of a problem. Withholding it from the 24 problems a
    // free account may open — and from the guest taste problem — sold a feature
    // to the two audiences who could never sample it.
    Object.assign(sceneAccess, { allowed: false, loading: false, resolved: true });
    itemAccess.state = 'open';
    render(<ProblemMemoryRoomButton itemId="two-sum-sorted" label="Two sum II (sorted)" />);

    expect(payloadHook).toHaveBeenCalledWith('two-sum-sorted', undefined, true);
    expect(screen.getByRole('button', { name: /Open memory room/ })).toBeTruthy();
  });

  it('draws nothing at all while the problem verdict is still resolving', () => {
    // Neither open nor locked yet. Pulling a paid payload on a guess is how a
    // subscriber's room flashes at the wrong viewer — and flashing a LOCK at a
    // subscriber whose billing snapshot has not landed is worse than a chip
    // that arrives a moment late.
    Object.assign(sceneAccess, { allowed: false, loading: false, resolved: true });
    itemAccess.state = 'resolving';
    render(<ProblemMemoryRoomButton itemId="two-sum-sorted" label="Two sum II (sorted)" />);

    expect(screen.queryByRole('button')).toBeNull();
    expect(payloadHook).toHaveBeenCalledWith('two-sum-sorted', undefined, false);
  });

  it('fetches one entitled payload before a Pro viewer can open the room', () => {
    renderDialog();
    expect(payloadHook).toHaveBeenCalledWith('two-sum-sorted', undefined, true);
    expect(screen.getByRole('dialog', { name: ROOM_NAME })).toBeTruthy();
  });

  it('opens the room without stacking the City Decoder over the chip click', async () => {
    clearMemoryLanguageQuizHide();
    renderDialog();

    expect(screen.getByRole('dialog', { name: ROOM_NAME })).toBeTruthy();
    expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Spatial' }));
    await act(() => vi.dynamicImportSettled());
    expect(await screen.findByTestId('memory-language-quiz-dialog')).toBeTruthy();
  });

  it('opens the published class painting for Two sum II', () => {
    renderDialog();

    const dialog = screen.getByRole('dialog');
    const roomId = 'scene-book-memory-two-pointer-class-two-sum-sorted';
    expect(dialog.getAttribute('aria-describedby')).toBeTruthy();
    expect(dialog.getAttribute('data-item-id')).toBe('two-sum-sorted');
    expect(dialog.getAttribute('data-room-id')).toBe(roomId);
    expect(dialog.getAttribute('data-has-video')).toBe('false');
    expect(dialog.getAttribute('data-room-count')).toBe('1');
    expect(screen.queryByRole('navigation', { name: 'Choose memory room solution' })).toBeNull();
    expect(screen.queryByRole('button', { name: `Next memory room for ${LABEL}` })).toBeNull();
    expect(
      screen.getByRole('link', { name: 'Open full memory room' }).getAttribute('href'),
    ).toContain(`/learn/memory/rooms#p/two-sum-sorted/plate/${roomId}`);
    expect(screen.getByRole('link', { name: 'Open room page' }).getAttribute('href')).toContain(
      `/learn/memory/rooms#p/two-sum-sorted/plate/${roomId}`,
    );

    expect(screen.queryByRole('button', { name: /^Play / })).toBeNull();
    expect(dialog.querySelector('video')).toBeNull();
    expect(
      dialog.querySelector('img[src*="/catalog/memory-room-classes/two-pointers/"]'),
    ).toBeTruthy();
  });

  it('closes when an isolated practice dialog claims the same problem', () => {
    renderDialog();
    expect(screen.getByRole('dialog')).toBeTruthy();

    act(() => requestCloseMemoryRoom('two-sum-sorted'));

    expect(screen.queryByRole('dialog', { name: ROOM_NAME })).toBeNull();
  });

  it('keeps the open room and the plate being looked at in the URL', () => {
    renderDialog(MULTI, MULTI_LABEL);
    expect(new URLSearchParams(window.location.search).get('memroom')).toBe(MULTI);

    stepTo('array');
    expect(new URLSearchParams(window.location.search).get('plate')).toBe('array');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(window.location.search).toBe('');
  });

  it('reopens on refresh at the plate the URL names', () => {
    window.history.replaceState(null, '', `/learn/studio?memroom=${MULTI}&plate=array`);
    render(<ProblemMemoryRoomButton itemId={MULTI} label={MULTI_LABEL} />);
    expect(screen.getByRole('dialog').getAttribute('data-room-id')).toBe('array');
  });

  it('carries the open room to the next problem when the studio pages under it', () => {
    const view = renderDialog();
    expect(screen.getByRole('dialog', { name: ROOM_NAME })).toBeTruthy();

    view.rerender(<ProblemMemoryRoomButton itemId="prep-arrays-two-sum" label="Two sum" />);

    expect(screen.getByRole('dialog', { name: 'Two sum' })).toBeTruthy();
    expect(new URLSearchParams(window.location.search).get('memroom')).toBe('prep-arrays-two-sum');
  });

  it('shows only the two published Two Sum paintings', () => {
    renderDialog('prep-arrays-two-sum', 'Two sum');

    const dialog = screen.getByRole('dialog', { name: 'Two sum' });
    expect(dialog.getAttribute('data-room-count')).toBe('2');
    expect(dialog.getAttribute('data-room-id')).toBe(
      'scene-book-memory-two-sum-shared-cabinet-refined-v1',
    );
    expect(dialog.getAttribute('data-has-video')).toBe('false');
    expect(dialog.querySelector('video')).toBeNull();
    const pager = screen.getByRole('navigation', { name: 'Choose memory room solution' });
    expect(within(pager).getAllByRole('button')).toHaveLength(2);
  });

  it('opens the first published painting when a newer local draft is present', async () => {
    localDraft.enabled = true;
    renderDialog('prep-arrays-two-sum', 'Two sum');

    await waitFor(() =>
      expect(screen.getByRole('dialog').getAttribute('data-room-count')).toBe('2'),
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog.getAttribute('data-room-id')).toBe(
      'scene-book-memory-two-sum-shared-cabinet-refined-v1',
    );
    const pager = screen.getByRole('navigation', { name: 'Choose memory room solution' });
    const paintings = within(pager).getAllByRole('button');
    expect(paintings).toHaveLength(2);
    expect(paintings[0]!.getAttribute('aria-current')).toBe('true');
    expect(within(pager).queryByRole('button', { name: /Arrays Depth/ })).toBeNull();
  });

  it('shows the newer N-Queens painting at the end of the problem pager', () => {
    renderDialog('n-queens', 'N-Queens');

    const dialog = screen.getByRole('dialog');
    const pager = screen.getByRole('navigation', { name: 'Choose memory room solution' });
    const paintings = within(pager).getAllByRole('button');
    expect(dialog.getAttribute('data-room-id')).toBe('problem-extended');
    expect(paintings.at(-1)!.getAttribute('aria-current')).toBe('true');

    fireEvent.click(paintings[0]!);
    expect(dialog.getAttribute('data-room-id')).toBe('problem');
    expect(within(pager).getAllByRole('button')[0]!.getAttribute('aria-current')).toBe('true');
  });

  it('pages the paintings from the arrows and dots on the plate', () => {
    renderDialog('n-queens', 'N-Queens');
    const dialog = screen.getByRole('dialog');
    const paintings = within(dialog).getByRole('group', { name: 'Paintings' });
    const dots = within(paintings).getAllByRole('button');
    expect(dots).toHaveLength(Number(dialog.getAttribute('data-room-count')));
    expect(dots.at(-1)!.getAttribute('aria-current')).toBe('true');

    fireEvent.click(dots[0]!);
    expect(dialog.getAttribute('data-room-id')).toBe('problem');

    fireEvent.click(screen.getByRole('button', { name: 'Previous memory room for N-Queens' }));
    expect(dialog.getAttribute('data-room-id')).toBe('problem-extended');
    // Nothing under the plate pages it any more: no select, no pager bar.
    expect(dialog.querySelector('select')).toBeNull();
  });

  it('plays the muted video only once play is pressed', () => {
    renderDialog(MULTI, MULTI_LABEL);
    stepTo('array');

    fireEvent.click(
      screen.getByRole('button', { name: `Play Array Room, memory room for ${MULTI_LABEL}` }),
    );

    const toggle = screen.getByRole('button', {
      name: `Pause Array Room, memory room for ${MULTI_LABEL}`,
    });
    expect(toggle.querySelector('video')).toBeNull();
    const media = toggle.closest('.problem-memory-room__media')!;
    const video = media.querySelector('video')!;
    expect(video.getAttribute('src')).toBe(ARRAY_VIDEO);
    expect(video.getAttribute('poster')).toBe(ARRAY_ROOM);
    expect(video.hasAttribute('muted')).toBe(true);
    expect(video.hasAttribute('autoplay')).toBe(true);
    expect(video.hasAttribute('loop')).toBe(false);
    fireEvent.ended(video);
    expect(media.querySelector('video')).toBeNull();
    expect(media.querySelector('img')?.getAttribute('src')).toBe(ARRAY_ROOM);
  });

  /** Page with the next arrow until the dialog shows the wanted room. */
  function stepTo(roomId: string, label = MULTI_LABEL): HTMLElement {
    const next = screen.getByRole('button', { name: `Next memory room for ${label}` });
    const dialog = screen.getByRole('dialog');
    const count = Number(dialog.getAttribute('data-room-count'));
    for (let i = 0; i < count; i += 1) {
      if (dialog.getAttribute('data-room-id') === roomId) return dialog;
      fireEvent.click(next);
    }
    expect(dialog.getAttribute('data-room-id')).toBe(roomId);
    return dialog;
  }

  it('only looks around with the arrows; the pick moves on "Set as my room"', () => {
    const view = renderDialog(MULTI, MULTI_LABEL);
    const first = screen.getByRole('dialog').getAttribute('data-room-id');
    expect(screen.getByText('Site default')).toBeTruthy();

    const dialog = stepTo('array');
    expect(screen.getByRole('dialog', { name: 'Array Room' })).toBe(dialog);
    expect(dialog.querySelector('.mroom-plate__media img')?.getAttribute('src')).toBe(ARRAY_ROOM);

    // Browsing alone saved nothing: a fresh open is back on the default.
    view.unmount();
    resetMemoryRoomChoicesForTests();
    const second = renderDialog(MULTI, MULTI_LABEL);
    expect(screen.getByRole('dialog').getAttribute('data-room-id')).toBe(first);

    stepTo('array');
    fireEvent.click(
      screen.getByRole('button', {
        name: `Set Array Room as my memory room for ${MULTI_LABEL}`,
      }),
    );
    expect(screen.getByText('Your room')).toBeTruthy();

    second.unmount();
    resetMemoryRoomChoicesForTests();
    const third = renderDialog(MULTI, MULTI_LABEL);
    expect(screen.getByRole('dialog').getAttribute('data-room-id')).toBe('array');

    fireEvent.click(
      screen.getByRole('button', {
        name: `Use the site default memory room for ${MULTI_LABEL}`,
      }),
    );
    third.unmount();
    resetMemoryRoomChoicesForTests();
    renderDialog(MULTI, MULTI_LABEL);
    expect(screen.getByRole('dialog').getAttribute('data-room-id')).toBe(first);
    expect(screen.getByText('Site default')).toBeTruthy();
  });

  it('moves to adjacent problems with arrow keys instead of changing the room painting', () => {
    renderDialog(MULTI, MULTI_LABEL);
    const dialog = screen.getByRole('dialog');
    const first = dialog.getAttribute('data-room-id');

    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(pager.navigate).toHaveBeenLastCalledWith('next');
    expect(dialog.getAttribute('data-room-id')).toBe(first);

    fireEvent.keyDown(document, { key: 'ArrowLeft' });
    expect(pager.navigate).toHaveBeenLastCalledWith('prev');
    expect(dialog.getAttribute('data-room-id')).toBe(first);

    pager.navigate.mockClear();
    fireEvent.keyDown(document, { key: 'ArrowRight', altKey: true });
    expect(pager.navigate).not.toHaveBeenCalled();
    // Alt+→ is the browser's Forward: it must not fall through to the plate.
    expect(dialog.getAttribute('data-room-id')).toBe(first);
  });

  it('steps the painting only when the problem pager has nowhere to go', () => {
    pager.navigate.mockReturnValue(false);
    renderDialog(MULTI, MULTI_LABEL);
    const dialog = screen.getByRole('dialog');
    const first = dialog.getAttribute('data-room-id');

    fireEvent.keyDown(document, { key: 'ArrowRight', metaKey: true });
    expect(dialog.getAttribute('data-room-id')).toBe(first);

    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(dialog.getAttribute('data-room-id')).not.toBe(first);
  });

  it('yields arrow keys the study layer already consumed', () => {
    renderDialog(MULTI, MULTI_LABEL);
    pager.navigate.mockClear();
    const event = new KeyboardEvent('keydown', {
      key: 'ArrowRight',
      bubbles: true,
      cancelable: true,
    });
    event.preventDefault();
    document.dispatchEvent(event);
    expect(pager.navigate).not.toHaveBeenCalled();
  });

  it('keeps each problem’s pick to itself', () => {
    const view = renderDialog(MULTI, MULTI_LABEL);
    fireEvent.click(screen.getByRole('button', { name: `Next memory room for ${MULTI_LABEL}` }));
    fireEvent.click(screen.getByRole('button', { name: /^Set .* as my memory room for / }));
    view.unmount();

    renderDialog('n-queens', 'N-Queens');
    expect(screen.getByRole('dialog').getAttribute('data-room-id')).toBe('problem-extended');
  });

  it('labels a re-shoot of a room by which painting it is', () => {
    renderDialog(MULTI, MULTI_LABEL);
    const dialog = stepTo('two-pointers-alt-01');
    expect(screen.getByRole('dialog', { name: 'Two Pointers Hall' })).toBe(dialog);
    expect(dialog.querySelector('.problem-memory-room__variant')?.textContent).toBe('Alternate 1');
  });

  it('returns to the still on pause, and to the name when the still fails', () => {
    renderDialog(MULTI, MULTI_LABEL);
    stepTo('array');

    fireEvent.click(
      screen.getByRole('button', { name: `Play Array Room, memory room for ${MULTI_LABEL}` }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: `Pause Array Room, memory room for ${MULTI_LABEL}` }),
    );

    const play = screen.getByRole('button', {
      name: `Play Array Room, memory room for ${MULTI_LABEL}`,
    });
    const media = play.closest('.problem-memory-room__media')!;
    expect(media.querySelector('video')).toBeNull();
    expect(media.querySelector('img')?.getAttribute('src')).toBe(ARRAY_ROOM);

    fireEvent.error(media.querySelector('img')!);
    expect(media.querySelector('.mroom-plate__fallback strong')?.textContent).toBe('Array Room');
  });

  it('isolates focus while open, closes with Escape, and restores focus', () => {
    const behind = document.createElement('button');
    document.body.appendChild(behind);
    behind.focus();
    renderDialog();

    const dialog = screen.getByRole('dialog');
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: `Close the ${LABEL} memory room` }),
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(behind);
    behind.remove();
  });

  it('lifts the full plate over the dialog and comes back to it', async () => {
    const behind = document.createElement('button');
    document.body.appendChild(behind);
    behind.focus();
    renderDialog();
    const dialog = screen.getByRole('dialog');

    fireEvent.click(screen.getByRole('button', { name: 'Full plate' }));
    const layer = document.body.querySelector('.mroom-immersive')!;
    expect(layer).toBeTruthy();
    expect(layer.getAttribute('aria-modal')).toBe('true');
    // A nested modal: the dialog behind it (its scrim is a body child) is
    // hidden from assistive tech too.
    expect(dialog.closest('[inert]')).toBeTruthy();
    expect(document.activeElement?.getAttribute('aria-label')).toBe('Leave the full plate');

    // One Escape leaves the layer only; the dialog stands, with focus back on
    // the control that opened it.
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(document.body.querySelector('.mroom-immersive')).toBeNull();
    expect(screen.getByRole('dialog')).toBe(dialog);
    expect(dialog.closest('[inert]')).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Full plate' }));

    // The second closes the dialog.
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(behind);
    behind.remove();
  });

  it('takes the full plate down with the dialog when the dialog closes under it', () => {
    renderDialog();
    fireEvent.click(screen.getByRole('button', { name: 'Full plate' }));
    expect(document.body.querySelector('.mroom-immersive')).toBeTruthy();

    act(() => requestCloseMemoryRoom('two-sum-sorted'));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.body.querySelector('.mroom-immersive')).toBeNull();
    expect(document.getElementById('root')?.hasAttribute('inert') ?? false).toBe(false);
  });

  it('lets Escape unpin a cue before it closes anything', async () => {
    decoderHook.mockImplementation((_spec: unknown, base: MemoryRoomSceneBase) => ({
      ...base,
      grammar: 'v2.0' as const,
      verification: 'authored' as const,
      status: 'verified' as const,
      plateAlignment: 'aligned' as const,
      turn: 'Move inward from both ends.',
      characters: [],
      facts: [
        {
          id: 'pointers',
          slot: 'anchor' as const,
          label: 'Pointers',
          value: 'The pointers move inward.',
        },
      ],
      hotspots: [
        {
          id: 'pointers-converge',
          label: 'Pointers converge',
          x: 52,
          y: 48,
          detail: 'Both pointers move toward the target pair.',
          factId: 'pointers',
          placement: 'authored' as const,
        },
      ],
    }));
    renderDialog('frequency-counts-core', 'Build a Frequency Table');
    // The painting opens clean; the hint turns its annotations on.
    fireEvent.click(await screen.findByRole('button', { name: HINT }));
    // The authored sentence arrives from its lazy shard; pinning needs dots.
    // Found by the layer they live in, not by an "approximate" tail on their
    // label: that tail belongs to dots still sitting on a grammar zone, and
    // this plate's cues were measured against the render itself.
    const clues = await screen.findByLabelText('Scene clues');
    const dot = within(clues).getAllByRole('button');
    fireEvent.click(dot[0]!);
    expect(dot[0]!.getAttribute('aria-pressed')).toBe('true');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.getByRole('dialog')).toBeTruthy();
    expect(dot[0]!.getAttribute('aria-pressed')).toBe('false');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens the painting clean and signals the annotations it holds', async () => {
    decoderHook.mockImplementation((_spec: unknown, base: MemoryRoomSceneBase) => ({
      ...base,
      grammar: 'v2.0' as const,
      verification: 'authored' as const,
      status: 'verified' as const,
      plateAlignment: 'aligned' as const,
      turn: 'Move inward from both ends.',
      characters: [],
      facts: [
        { id: 'left', slot: 'anchor' as const, label: 'Left', value: 'The left pointer.' },
        { id: 'right', slot: 'data' as const, label: 'Right', value: 'The right pointer.' },
      ],
      hotspots: [
        {
          id: 'left-dot',
          label: 'Left',
          x: 20,
          y: 40,
          factId: 'left',
          placement: 'authored' as const,
        },
        {
          id: 'right-dot',
          label: 'Right',
          x: 70,
          y: 40,
          factId: 'right',
          placement: 'authored' as const,
        },
      ],
    }));
    window.localStorage.removeItem('linear-pad:memory-room:annotations');
    renderDialog('frequency-counts-core', 'Build a Frequency Table');

    const hint = await screen.findByRole('button', { name: HINT });
    // No dots on open, but the plate says where to look and the control says it too.
    expect(screen.queryByLabelText('Scene clues')).toBeNull();
    // One ripple per mark, where each mark sits — the labels stay hidden.
    expect(document.querySelectorAll('.mroom-hint__ripple').length).toBeGreaterThan(0);
    const toggle = screen.getByRole('button', { name: 'Annotations' });
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    expect(toggle.getAttribute('data-hint')).toBe('true');

    // A pointer press: the chip leaves, focus lands on the toggle that hides
    // the marks again rather than falling to <body> inside the modal.
    fireEvent.click(hint, { detail: 1 });
    expect(document.activeElement).toBe(toggle);
    expect(screen.getByLabelText('Scene clues')).toBeTruthy();
    expect(screen.queryByRole('button', { name: HINT })).toBeNull();
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(toggle.getAttribute('data-hint')).toBeNull();

    fireEvent.keyDown(document, { key: 'a' });
    expect(screen.queryByLabelText('Scene clues')).toBeNull();
    // A keyboard press (Enter/Space: a click with detail 0) lands on the first
    // mark it revealed.
    fireEvent.click(screen.getByRole('button', { name: HINT }), { detail: 0 });
    const clues = screen.getByLabelText('Scene clues');
    expect(clues.contains(document.activeElement)).toBe(true);
  });

  it('skips the payload request for a lesson with no authored room', () => {
    renderDialog('backtracking-pruning', 'Pruning dead branches early');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(payloadHook).toHaveBeenCalledWith('backtracking-pruning', undefined, false);
  });

  it('offers a Sign in CTA inside the dialog when the room payload returns 401', () => {
    window.history.replaceState(null, '', '/learn/studio?memroom=two-sum-sorted');
    payloadHook.mockImplementation(() => ({
      payload: null,
      loading: false,
      status: 401,
      error: 'unauthorized',
    }));

    render(<ProblemMemoryRoomButton itemId="two-sum-sorted" label={LABEL} />);

    expect(screen.getByRole('alert').textContent).toContain('Sign in to walk this room.');
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(openAuthDialog).toHaveBeenCalledWith({ source: 'memory-room-dialog' });
  });

  it('keeps the still first and offers manual playback with reduced motion', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query: string) =>
        ({
          matches: query.includes('prefers-reduced-motion'),
          media: query,
          addEventListener: () => {},
          removeEventListener: () => {},
        }) as unknown as MediaQueryList,
    );
    renderDialog('selection-sort', 'Selection Sort');
    const image = screen
      .getByRole('dialog')
      .querySelector('img[src*="/catalog/memory-scenes/problems/sorting/selection-sort/"]');
    expect(image?.getAttribute('src')).toBe(
      catalogAssetUrl('memory-scenes/problems/sorting/selection-sort/extended.webp'),
    );
    expect(screen.getByRole('button', { name: /^Play / })).toBeTruthy();
    expect(document.querySelector('video')).toBeNull();
  });

  it('swaps a failed video for the still', () => {
    renderDialog(MULTI, MULTI_LABEL);
    stepTo('array');
    fireEvent.click(
      screen.getByRole('button', { name: `Play Array Room, memory room for ${MULTI_LABEL}` }),
    );
    const toggle = screen.getByRole('button', {
      name: `Pause Array Room, memory room for ${MULTI_LABEL}`,
    });
    const video = toggle.closest('.problem-memory-room__media')?.querySelector('video');
    expect(video).toBeTruthy();
    fireEvent.error(video!);
    expect(
      screen
        .getByRole('img', { name: `Array Room, memory room for ${MULTI_LABEL}` })
        .getAttribute('src'),
    ).toBe(ARRAY_ROOM);
  });
});
