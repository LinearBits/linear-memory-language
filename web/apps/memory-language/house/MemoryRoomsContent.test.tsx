/** @vitest-environment happy-dom */
import type { ReactNode } from 'react';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { setLiveCatalog } from '@/content/catalogStore';
import { CatalogContextProvider, type CatalogState } from '@/content/catalogLive';
import type { AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import { buildCatalog } from '@/content/catalog';
import { staticCatalog } from '@/content/staticCatalog';
import { resetMemoryRoomRecallLogForTests } from '../rooms/house';
import { PremiumUpgradeContext } from '@/store/billing/premiumUpgradeContext';
import { bindMemoryRoomsUrlHost } from '@/lib/navigation/memoryRoomsRoute';
import { resetMemoryRoomChoicesForTests } from '@/store/persistence/memoryRoomChoices';
import { resetMemoryRoomDrillScoresForTests } from '../rooms/house';
import {
  authDialogRequest,
  closeAuthDialog,
  isAuthDialogOpen,
  openAuthDialog,
  resetAuthDialogForTests,
} from '@/platform/session/authDialogStore';
import {
  clearMemoryLanguageQuizHide,
  hideMemoryLanguageQuizToday,
} from '@/lib/memory/memoryLanguageQuizPrompt';
import { LAST_DOOR_KEY, MemoryRoomsContent } from './MemoryRoomsContent';
import { learningEventQueueSize } from '@/store/persistence/learningEventQueue';
import { progressSnapshot } from '@/store/persistence/progress';
import { registerMemoryLanguageQuizDialog } from '@/lib/memory/memoryLanguageQuizHost';

function registerQuizDialog() {
  registerMemoryLanguageQuizDialog(
    () =>
      import('../reader/MemoryLanguageQuizDialog').then((module) => ({
        default: module.MemoryLanguageQuizDialog,
      })),
    runtime,
  );
}
import {
  readSessionPlan,
  resetMemoryRoomSessionPlanForTests,
  startSessionPlan,
} from './sessionPlan';
import { loadMemoryRoomSpec, memoryRoomSpecSummary } from '@/content/memoryRoomSpecs';
import { ensureSimilarProblemsIndex } from '@/content/similarProblems';
import { MEMORY_ROOM_LEXICON } from '@/content/_generated/memoryRoomLexicon';
import { FREE_PRACTICE_ITEM_IDS } from '@/lib/freePracticeContract';

const walkCatalog = buildCatalog([
  ...staticCatalog.courses,
  {
    id: 'arrays',
    title: 'Arrays',
    topics: [
      {
        id: 'searching',
        title: 'Searching',
        items: [
          {
            id: 'two-sum-sorted',
            pluginId: 'two-sum-sorted',
            kind: 'problem',
            title: 'Two Sum II - Input Array Is Sorted',
            difficulty: 'Medium',
          },
          {
            id: 'three-sum-core',
            pluginId: 'prep-sorting-3sum',
            kind: 'problem',
            title: '3Sum',
            difficulty: 'Medium',
          },
        ],
      },
    ],
  },
]);

const TWO_SUM_II_TURN =
  'Sorted order makes the sum monotone: move left on too small, right on too large, and return one-based indices on equality';

const pullMemoryRoom = vi.hoisted(() => vi.fn());
const appHeader = vi.hoisted(() => vi.fn());
const catalogAccess = vi.hoisted(() => ({
  override: null as
    | null
    | ((
        catalog: unknown,
        itemId: string,
      ) => {
        locked: boolean;
        read: boolean;
        practice: boolean;
        reason?: 'plan' | 'sign-in';
      }),
}));
// The room toolbar carries the orbit trigger and vote chips, whose first read
// is a network call this harness forbids. These tests are not about voting.
// The due queue reads each room's FSRS card; the tests hold the deck here.
const reviewDeck = vi.hoisted(() => {
  let cards: Record<string, { due: number }> = {};
  const listeners = new Set<() => void>();
  return {
    get: () => cards,
    set(next: Record<string, { due: number }>) {
      cards = next;
      for (const listener of listeners) listener();
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
  };
});
vi.mock('../rooms/house', async (importOriginal) => {
  const { useSyncExternalStore } = await import('react');
  return {
    ...(await importOriginal<typeof import('../rooms/house')>()),
    useMemoryRoomReviewCards: () => useSyncExternalStore(reviewDeck.subscribe, reviewDeck.get),
  };
});
vi.mock('@/surfaces/learning/learn/orbit/OrbitButton', () => ({ OrbitButton: () => null }));
vi.mock('@/surfaces/learning/learn/orbit/OrbitReactionBar', () => ({
  OrbitReactionBar: () => null,
}));

vi.mock('@/platform/api/memoryRoomsApi', () => ({
  pullMemoryRoom,
  clearMemoryRoomCache: vi.fn(),
  memoryRoomCacheAudience: () => 'test:pro',
  subscribeMemoryRoomCacheInvalidation: () => () => undefined,
}));
vi.mock('@/content/catalogLock', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/content/catalogLock')>();
  return {
    ...actual,
    catalogAccessVerdict: (...args: Parameters<typeof actual.catalogAccessVerdict>) =>
      catalogAccess.override?.(args[0], args[1]) ?? actual.catalogAccessVerdict(...args),
  };
});

vi.mock('@/shell/AppHeaderContext', () => ({
  useAppHeader: appHeader,
}));

// The panel itself is app-wide (AuthDialogHost); the page only owes the
// request and its dismissal, which is what the store records.

// This suite walks the whole house (see `memoryRoomCacheAudience: 'test:pro'`),
// so it mounts as a scene-entitled viewer. Without this the page narrows to the
// free walk — which is the subject of its own test at the bottom of the file.
const viewer = vi.hoisted(() => ({ everyRoom: true }));
vi.mock('@/surfaces/learning/learn/premium/premiumFeatures', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/surfaces/learning/learn/premium/premiumFeatures')>()),
  usePremiumFeature: () => ({
    allowed: viewer.everyRoom,
    loading: false,
    resolved: true,
    minPlan: 'pro' as const,
    sessionExpired: false,
  }),
}));

// The content API is an additive overlay on the bundled solution code, and the
// suite fails any test that reaches the network. Stubbing it to "no server"
// also exercises the degradation path the page is designed for.
vi.mock('@/platform/api/contentApi', () => ({
  pullContentProblem: () => Promise.resolve(null),
  // "Answered, nothing published" — not an outage, so the pane may say absent.
  pullProblemSolutions: () => Promise.resolve({ ok: true, status: 200, data: null }),
}));

vi.mock('./MemoryRoomProblemLaunches', () => ({
  MemoryRoomProblemLaunches: () => (
    <button tabIndex={0} type="button" aria-label="Show animation" />
  ),
}));

/**
 * The wallet, as this suite's viewer holds it. Signed out by default, which is
 * what keeps the plan pitch the answer for a room no allowance covers; the
 * token test below opens the wallet for one case.
 */
const wallet = vi.hoisted(() => ({
  signedIn: false,
  unlimited: false,
  balance: 0,
  cost: null as number | null,
  known: true,
  errored: false,
  spend: vi.fn(async (_action: string, _targetId: string) => ({ ok: true }) as { ok: boolean }),
}));
vi.mock('@/hooks/useTokens', () => ({
  useTokensUnlimited: () => false,
  useTokens: () => ({
    identityResolved: true,
    ready: true,
    loading: false,
    errored: wallet.errored,
    signedIn: wallet.signedIn,
    available: wallet.signedIn && wallet.known,
    unlimited: wallet.unlimited,
    balance: wallet.balance,
    allowance: 1000,
    cap: 3000,
    periodEnd: null,
    costOf: () => wallet.cost,
    canAfford: () => wallet.cost !== null && wallet.balance >= wallet.cost,
    isUnlocked: () => false,
    spend: wallet.spend,
    refresh: async () => undefined,
    noteCharged: async () => undefined,
  }),
}));

// The live catalog this suite paints carries no plugin ids, so the canonical
// target lookup is stubbed to the item id it is keyed by.
vi.mock('@/surfaces/learning/learn/tokens/useProblemTokenAccess', () => ({
  useProblemTokenAccess: () => ({
    unlockedFor: () => false,
    targetIdFor: (itemId: string) => itemId,
  }),
}));

let runtime: AppRuntime;
const wrapper = ({ children }: { children: ReactNode }) => (
  <RuntimeProvider runtime={runtime}>{children}</RuntimeProvider>
);

function openAt(hash: string) {
  window.history.replaceState(null, '', `/learn/memory-rooms${hash}`);
  return render(<MemoryRoomsContent />, { wrapper });
}

function openHouse(panel: 'Map' | 'Plan' | 'Record' = 'Map') {
  fireEvent.click(screen.getByRole('button', { name: 'House' }));
  if (panel !== 'Map') {
    fireEvent.click(screen.getByRole('tab', { name: panel }));
  }
}

const consoleTab = (name: 'Code' | 'Depth' | 'Spatial' | 'Similar' | 'Dossier') =>
  within(screen.getByRole('tablist', { name: 'Room console' })).getByRole('tab', { name });

const consolePanel = (face: 'code' | 'depth' | 'spatial' | 'similar' | 'dossier') =>
  document.getElementById(`mroom-console-panel-${face}`)!;

/** The dock's Train fold, opened: practice stays folded away until asked for. */
function openTrain() {
  const toggle = document.querySelector<HTMLButtonElement>('.mroom-dock__train')!;
  if (toggle.getAttribute('aria-expanded') !== 'true') fireEvent.click(toggle);
  return screen.getByRole('group', { name: 'Practice' });
}

function openGuestPreviewAt(hash: string) {
  const freeRooms = new Set<string>(FREE_PRACTICE_ITEM_IDS);
  setLiveCatalog(
    {
      ...staticCatalog,
      getItem: (id: string) => {
        const item = staticCatalog.getItem(id);
        if (!item || item.kind !== 'problem') return item;
        return freeRooms.has(id)
          ? {
              ...item,
              locked: true,
              unlock: { min_plan: 'free', requires_auth: true, access: 'read' as const },
            }
          : {
              ...item,
              locked: true,
              unlock: { min_plan: 'pro', access: 'read' as const },
            };
      },
    } as typeof staticCatalog,
    'api',
    runtime,
  );
  return openAt(hash);
}

const OPEN_VERDICT = { locked: false, read: true, practice: true } as const;
const PLAN_WALL = { locked: true, read: false, practice: false, reason: 'plan' as const };

/**
 * Today's catalog paints problem walls as sign-in. These two cases need a
 * genuine Pro withhold so the page still exercises the upgrade dialog and
 * the post-upgrade walk-back — not the guest sign-in hold.
 */
function paintProWalk(openId = 'two-sum-sorted') {
  setLiveCatalog(
    {
      ...walkCatalog,
      getItem: (id: string) => {
        const item = walkCatalog.getItem(id);
        if (!item || item.kind !== 'problem') return item;
        return id === openId
          ? item
          : {
              ...item,
              locked: true,
              unlock: { min_plan: 'pro', access: 'read' as const },
            };
      },
    } as typeof walkCatalog,
    'api',
    runtime,
  );
  catalogAccess.override = (_catalog, itemId) => (itemId === openId ? OPEN_VERDICT : PLAN_WALL);
}

// React.lazy settles once per module: most tests render the workspace
// synchronously and so rely on it having loaded already. Load it once here
// rather than in whichever test happens to run first — on a busy machine the
// first load outlasts any one test's findBy window and fails every test after.
beforeAll(async () => {
  runtime = createTestRuntime();
  setLiveCatalog(walkCatalog, 'static', runtime);
  hideMemoryLanguageQuizToday();
  pullMemoryRoom.mockResolvedValue({ ok: false, status: 404, error: 'warm-up' });
  openAt('#p/two-sum-sorted');
  await screen.findByRole('tablist', { name: 'Room console' }, { timeout: 60_000 });
  cleanup();
  window.history.replaceState(null, '', '/');
  localStorage.clear();
}, 90_000);

beforeEach(() => {
  registerQuizDialog();
  resetAuthDialogForTests();
  Object.assign(wallet, {
    signedIn: false,
    unlimited: false,
    balance: 0,
    cost: null,
    known: true,
    errored: false,
  });
  wallet.spend.mockClear();
  viewer.everyRoom = true;
  setLiveCatalog(walkCatalog, 'static', runtime);
  resetMemoryRoomChoicesForTests();
  // Opening a room stays on the painting. Hide remains so an opted-in prompt
  // cannot steal Escape, /, and House from the walk under test.
  hideMemoryLanguageQuizToday();
  pullMemoryRoom.mockReset().mockImplementation(async (id: string) => {
    const spec = await loadMemoryRoomSpec(id);
    const summary = memoryRoomSpecSummary(id);
    if (!spec || !summary) return { ok: false, status: 404, error: 'memory room not found' };
    return {
      ok: true,
      status: 200,
      data: {
        itemId: summary.id,
        spec,
        summary,
        referencedLexicon: MEMORY_ROOM_LEXICON,
      },
    };
  });
});

afterEach(() => {
  catalogAccess.override = null;
  cleanup();
  window.history.replaceState(null, '', '/');
  localStorage.clear();
  // The recall log keeps an identity-stable module cache in front of storage;
  // clearing the backing store alone leaves it holding the last test's log.
  resetMemoryRoomRecallLogForTests();
  resetMemoryRoomDrillScoresForTests();
  reviewDeck.set({});
  resetMemoryRoomSessionPlanForTests();
});

describe('MemoryRoomsContent', () => {
  it('keeps the City Decoder closed until Train these signs asks for it', async () => {
    clearMemoryLanguageQuizHide();
    openAt('#p/two-sum-sorted');

    expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull();
    // Spatial is a face of the console: it decodes this room, it is not the quiz.
    // The workspace is a lazy chunk; under a loaded machine it can take
    // longer than findBy's one-second default to arrive.
    const dock = await screen.findByRole('group', { name: 'Room modes' }, { timeout: 5000 });
    expect(within(dock).queryByRole('group', { name: 'Decode' })).toBeNull();
    fireEvent.click(consoleTab('Spatial'));
    expect(consoleTab('Spatial').getAttribute('aria-selected')).toBe('true');
    expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull();

    fireEvent.click(within(openTrain()).getByRole('button', { name: 'Train these signs' }));
    const scrim = await screen.findByTestId('memory-language-quiz-dialog', {}, { timeout: 5000 });
    fireEvent.click(within(scrim).getByRole('button', { name: "Don't show the dialog today" }));
    await waitFor(() => expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull());
    expect(consoleTab('Spatial').getAttribute('aria-selected')).toBe('true');
  });

  it('leaves the City Decoder closed on a comparison visit too', () => {
    clearMemoryLanguageQuizHide();
    openAt('#p/two-sum-sorted/vs/three-sum-core');
    expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull();
  });

  it('leaves the page-level main landmark to the application shell', async () => {
    const { container } = openAt('#p/two-sum-sorted');

    expect(container.querySelectorAll('main')).toHaveLength(0);
    await waitFor(() => expect(container.querySelector('section.mroom-page__study')).toBeTruthy());
  });

  it('keeps a comparison free of a main landmark too', async () => {
    const { container } = openAt('#p/two-sum-sorted/vs/three-sum-core');
    await waitFor(() =>
      expect(screen.getByRole('region', { name: 'How these two rooms differ' })).toBeTruthy(),
    );

    expect(container.querySelectorAll('main')).toHaveLength(0);
    expect(container.querySelector('section.mroom-page__stage')).toBeTruthy();
    // No console while two rooms share the body.
    expect(container.querySelector('.mroom-console')).toBeNull();
  });

  it('records no attempt and queues no learning event just for opening a room', async () => {
    // An attempt is evidence of practice: progress, mastery and certification
    // counts read it. Walking into a room, paging to the next door and opening
    // its Depth face are looking, not attempting.
    const queuedBefore = learningEventQueueSize();
    const attemptsBefore = progressSnapshot().stats['two-sum-sorted']?.attempts ?? 0;
    openAt('#p/two-sum-sorted');
    await waitFor(() =>
      expect(document.querySelector('.mroom-page__turn')?.textContent).toBe(TWO_SUM_II_TURN),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Next room' }));
    fireEvent.click(consoleTab('Depth'));
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    expect(learningEventQueueSize()).toBe(queuedBefore);
    expect(progressSnapshot().stats['two-sum-sorted']?.attempts ?? 0).toBe(attemptsBefore);
  });

  it('opens the room named in the hash', async () => {
    openAt('#p/two-sum-sorted');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'Two Sum II - Input Array Is Sorted',
    );
    // The room's turn is the sentence the learner leaves with, so it is on
    // the page rather than behind a hover.
    // Scoped to the plaque: once the lazy spec shard lands the same turn
    // also appear in the Dossier, and a bare getByText would then throw.
    const turn = () =>
      document.querySelector(
        '.mroom-console__plaque .mroom-page__caption--plaque .mroom-page__turn',
      );
    await waitFor(() => expect(turn()?.textContent).toBe(TWO_SUM_II_TURN));
    const strip = document.querySelector('.mroom-page__house-strip');
    const chrome = strip?.querySelector('.mroom-page__caption--chrome');
    const plaque = document.querySelector('.mroom-page__caption--plaque');
    expect(chrome?.querySelector('h1')?.textContent).toBe('Two Sum II - Input Array Is Sorted');
    expect(chrome?.querySelector('.mroom-page__breadcrumb')).toBeTruthy();
    expect(plaque?.querySelector('h1')).toBeNull();
    expect(document.querySelector('.mroom-page__house-strip .mroom-page__pager')).toBeTruthy();
    // The ways out of the room — search and the House — ride the HUD.
    expect(strip?.contains(screen.getByRole('button', { name: 'House' }))).toBe(true);
    expect(strip?.contains(screen.getByRole('button', { name: 'Search the house' }))).toBe(true);
    const problem = screen.getByRole('link', { name: 'Two Sum II - Input Array Is Sorted' });
    expect(problem.getAttribute('href')).toContain('item=two-sum-sorted');
    expect(chrome?.contains(problem)).toBe(true);
    expect(document.querySelector('.mroom-page__breadcrumb')?.textContent).toMatch(/›/);
    // Secondary launches sit in the compact More tools menu beside the turn.
    const tools = screen.getByRole('group', { name: 'Room tools' });
    fireEvent.click(within(tools).getByRole('button', { name: 'More room tools' }));
    const animation = await within(tools).findByRole('button', { name: 'Show animation' });
    expect(strip?.contains(animation)).toBe(false);
    expect(tools.contains(animation)).toBe(true);
    expect(document.querySelector('.mroom-plate__alignment--pin')).toBeTruthy();
    expect(document.querySelector('.mroom-console__stage .mroom-sigrib')).toBeTruthy();
    expect(document.querySelector('.mroom-strip__walk')).toBeNull();
  });

  it('walks to the next door and records it in the URL', () => {
    openAt('#p/two-sum-sorted');
    const first = screen.getByRole('heading', { level: 1 }).textContent;

    fireEvent.click(screen.getByRole('button', { name: 'Next room' }));

    expect(screen.getByRole('heading', { level: 1 }).textContent).not.toBe(first);
    expect(location.hash).toMatch(/^#p\//);
  });

  it('walks with the arrow keys through one listener bound for the page', () => {
    openAt('#p/two-sum-sorted');
    const first = screen.getByRole('heading', { level: 1 }).textContent;
    const listen = vi.spyOn(document, 'addEventListener');
    const bound = () => listen.mock.calls.filter(([type]) => type === 'keydown').length;

    fireEvent.keyDown(document, { key: 'ArrowRight' });
    const second = screen.getByRole('heading', { level: 1 }).textContent;
    expect(second).not.toBe(first);

    // The step re-made `stepDoor`; the walk listener reads it through a ref
    // rather than being torn down and put back for the next door.
    expect(bound()).toBe(0);
    fireEvent.keyDown(document, { key: 'ArrowLeft' });
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(first);
    listen.mockRestore();
  });

  it('leaves arrow keys alone inside a composite widget', () => {
    openAt('#p/two-sum-sorted');
    const first = screen.getByRole('heading', { level: 1 }).textContent;
    // The side panel's study tablist owns its own arrow keys; stealing
    // them would move the learner to another problem mid-interaction.
    const tab = screen.getAllByRole('tab')[0]!;
    fireEvent.keyDown(tab, { key: 'ArrowRight', bubbles: true });
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(first);
  });

  it('leaves the arrows to the console tabs, the sign ribbon and the Dossier', async () => {
    openAt('#p/frequency-counts-core');
    const heading = () => screen.getByRole('heading', { level: 1 }).textContent;
    const first = heading();

    // The face tabs rove on the arrows: Code → Depth, and the room stays put.
    const code = consoleTab('Code');
    code.focus();
    fireEvent.keyDown(code, { key: 'ArrowRight' });
    expect(consoleTab('Depth').getAttribute('aria-selected')).toBe('true');
    expect(heading()).toBe(first);

    const ribbon = await screen.findByRole('listbox', { name: 'Room signs' });
    const [tile] = await within(ribbon).findAllByRole('option');
    fireEvent.keyDown(tile!, { key: 'ArrowRight' });
    expect(heading()).toBe(first);

    fireEvent.click(consoleTab('Dossier'));
    const [railTab] = within(consolePanel('dossier')).getAllByRole('tab');
    fireEvent.keyDown(railTab!, { key: 'ArrowRight' });
    expect(heading()).toBe(first);
  });

  it('settles an unknown problem id on a real door instead of an empty page', () => {
    openAt('#p/not-a-problem');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBeTruthy();
    expect(location.hash).not.toContain('not-a-problem');
  });

  it('keeps an authored deep link while the full catalog replaces the offline catalog', async () => {
    const id = 'prep-arrays-move-all-zeros-to-end';
    expect(staticCatalog.getItem(id)).toBeUndefined();
    openAt(`#p/${id}/plate/problem-extended`);
    expect(decodeURIComponent(location.hash)).toBe(`#p/${id}/plate/problem-extended`);

    const hydrated = buildCatalog([
      {
        id: 'arrays',
        title: 'Arrays',
        topics: [
          {
            id: 'arrays',
            title: 'Arrays',
            items: [{ id, kind: 'problem', title: 'Move all zeros to end' }],
          },
        ],
      },
    ]);
    act(() => setLiveCatalog(hydrated, 'api', runtime));
    await waitFor(() =>
      expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Move all zeros to end'),
    );
    expect(decodeURIComponent(location.hash)).toBe(`#p/${id}/plate/problem-extended`);
  });

  it('opens a linked room the full catalog is still bringing, never the first door', async () => {
    // A cold open stood the first door (Two Sum) in for a room the house had
    // not loaded yet; only a reload, with everything cached, found the room.
    const id = 'prep-arrays-move-all-zeros-to-end';
    expect(staticCatalog.getItem(id)).toBeUndefined();
    const hydrated = buildCatalog([
      {
        id: 'arrays',
        title: 'Arrays',
        topics: [
          {
            id: 'arrays',
            title: 'Arrays',
            items: [{ id, kind: 'problem', title: 'Move all zeros to end' }],
          },
        ],
      },
    ]);
    const catalogState = (
      next: CatalogState['catalog'],
      source: CatalogState['source'],
      loading: boolean,
    ): CatalogState => ({
      catalog: next,
      source,
      catalogSource: source,
      loading,
      error: null,
      catalogError: null,
      refresh: () => Promise.resolve(),
    });
    window.history.replaceState(null, '', `/learn/memory-rooms#p/${id}`);
    const view = render(
      <RuntimeProvider runtime={runtime}>
        <CatalogContextProvider value={catalogState(staticCatalog, 'static', true)}>
          <MemoryRoomsContent />
        </CatalogContextProvider>
      </RuntimeProvider>,
    );
    expect(screen.getByRole('heading', { name: 'Opening the room…' })).toBeTruthy();
    expect(screen.queryByRole('tablist', { name: 'Room console' })).toBeNull();
    expect(screen.queryByText('Two Sum II - Input Array Is Sorted')).toBeNull();
    expect(location.hash).toBe(`#p/${id}`);

    act(() => setLiveCatalog(hydrated, 'api', runtime));
    view.rerender(
      <RuntimeProvider runtime={runtime}>
        <CatalogContextProvider value={catalogState(hydrated, 'api', false)}>
          <MemoryRoomsContent />
        </CatalogContextProvider>
      </RuntimeProvider>,
    );
    await waitFor(() =>
      expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Move all zeros to end'),
    );
    expect(location.hash).toBe(`#p/${id}`);
  });

  it('keeps a comparison deep link while the full catalog replaces the offline catalog', async () => {
    // A reload of a comparison with a room only the full catalog carries used
    // to lose the comparison: the offline walk could not find the second room,
    // and the hash was rewritten before the full catalog arrived.
    const id = 'prep-arrays-move-all-zeros-to-end';
    expect(staticCatalog.getItem(id)).toBeUndefined();
    openAt(`#p/two-sum-sorted/vs/${id}`);
    expect(location.hash).toBe(`#p/two-sum-sorted/vs/${id}`);

    const hydrated = buildCatalog([
      {
        id: 'arrays',
        title: 'Arrays',
        topics: [
          {
            id: 'arrays',
            title: 'Arrays',
            items: [
              {
                id: 'two-sum-sorted',
                kind: 'problem',
                title: 'Two Sum II - Input Array Is Sorted',
              },
              { id, kind: 'problem', title: 'Move all zeros to end' },
            ],
          },
        ],
      },
    ]);
    act(() => setLiveCatalog(hydrated, 'api', runtime));
    await waitFor(() =>
      expect(
        screen.getByRole('region', { name: /Second room: Move all zeros to end/ }),
      ).toBeTruthy(),
    );
    expect(location.hash).toBe(`#p/two-sum-sorted/vs/${id}`);
  });

  it('opens the foyer on a bare visit and offers Continue for the last door', async () => {
    localStorage.setItem(LAST_DOOR_KEY, 'three-sum-core');
    const first = openAt('');
    expect(screen.getByTestId('memory-rooms-foyer')).toBeTruthy();
    expect(location.hash).toBe('');
    fireEvent.click(screen.getByRole('button', { name: /^Continue / }));
    await waitFor(() => expect(location.hash).toBe('#p/three-sum-core'));
    first.unmount();

    // A pasted link names its own destination; the foyer does not steal it.
    localStorage.setItem(LAST_DOOR_KEY, 'three-sum-core');
    openAt('#p/two-sum-sorted');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'Two Sum II - Input Array Is Sorted',
    );
    expect(location.hash).toBe('#p/two-sum-sorted');

    fireEvent.click(screen.getByRole('button', { name: 'Back to the Memory House' }));
    expect(screen.getByTestId('memory-rooms-foyer')).toBeTruthy();
    expect(location.hash).toBe('');
  });

  it('starts tonight’s walk from the foyer and writes a session plan', async () => {
    openAt('');
    expect(screen.getByTestId('memory-rooms-foyer')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Start tonight/ }));
    await waitFor(() => expect(location.hash).toMatch(/^#p\//));
    expect(readSessionPlan()?.itemIds.length).toBeGreaterThan(0);
    expect(screen.queryByTestId('memory-rooms-foyer')).toBeNull();
  });

  it('holds a second room beside the first when the hash names one', async () => {
    openAt('#p/two-sum-sorted/vs/prep-sorting-3sum');
    await waitFor(() =>
      expect(screen.getByRole('region', { name: 'How these two rooms differ' })).toBeTruthy(),
    );
    // Both plates are on screen, each labelled so a screen reader can tell them
    // apart — a comparison of two unnamed pictures is not a comparison.
    expect(screen.getByRole('region', { name: /First room:/ })).toBeTruthy();
    expect(screen.getByRole('region', { name: /Second room:/ })).toBeTruthy();
    expect(document.querySelectorAll('.mroom-compare .mroom-page__breadcrumb')).toHaveLength(2);
    // The view switch rides in the HUD: a row of its own under the bar left a
    // band of empty page above the plates.
    expect(
      document
        .querySelector('.mroom-page__house-strip')
        ?.contains(screen.getByRole('group', { name: 'What to show' })),
    ).toBe(true);
  });

  it('swaps the two sides of a comparison', async () => {
    openAt('#p/two-sum-sorted/vs/prep-sorting-3sum');
    await waitFor(() => screen.getByRole('button', { name: 'Swap sides' }));
    fireEvent.click(screen.getByRole('button', { name: 'Swap sides' }));
    // `prep-sorting-3sum` is the plugin id; the walk resolves it to the catalog
    // item id, and the URL carries the resolved one so the link is stable.
    expect(location.hash).toBe('#p/three-sum-core/vs/two-sum-sorted');
  });

  it('drops the left door painting pin when the sides swap', async () => {
    openAt('#p/two-sum-sorted/plate/problem/vs/prep-sorting-3sum');
    await waitFor(() => screen.getByRole('button', { name: 'Swap sides' }));
    fireEvent.click(screen.getByRole('button', { name: 'Swap sides' }));
    expect(location.hash).toBe('#p/three-sum-core/vs/two-sum-sorted');
  });

  it('closes a comparison back to the single room, on Similar', async () => {
    // Loaded up front so the Similar rows are settled when the console mounts.
    await ensureSimilarProblemsIndex();
    openAt('#p/two-sum-sorted/vs/prep-sorting-3sum');
    await waitFor(() => screen.getByRole('button', { name: 'Close comparison' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close comparison' }));
    expect(location.hash).toBe('#p/two-sum-sorted');
    // Close is "pick another": the console comes back on Similar, the House
    // stays shut, and the view switch leaves with the comparison.
    expect(consoleTab('Similar').getAttribute('aria-selected')).toBe('true');
    expect(screen.queryByRole('dialog', { name: 'House' })).toBeNull();
    expect(screen.queryByRole('group', { name: 'What to show' })).toBeNull();
    // Focus goes to the compared room's row, or to the tab when it has none.
    const row = document.querySelector(
      '.mroom-similar__row[data-item-id="three-sum-core"] .mroom-similar__open',
    );
    expect(document.activeElement).toBe(row ?? consoleTab('Similar'));
  });

  it('hands focus back to the row a comparison was picked from', async () => {
    openAt('#p/two-sum-sorted');
    fireEvent.keyDown(document, { key: 's' });
    const [compare] = await within(consolePanel('similar')).findAllByRole('button', {
      name: /^Compare this room with /,
    });
    const itemId = compare!.closest<HTMLElement>('.mroom-similar__row')!.dataset.itemId!;
    fireEvent.click(compare!);
    expect(location.hash).toMatch(/^#p\/two-sum-sorted\/vs\//);

    await waitFor(() => screen.getByRole('button', { name: 'Close comparison' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close comparison' }));
    expect(location.hash).toBe('#p/two-sum-sorted');
    expect(document.activeElement).toBe(
      document.querySelector(`.mroom-similar__row[data-item-id="${itemId}"] .mroom-similar__open`),
    );
  });

  it('closes a code comparison back to the single room too, not to a lone solution', async () => {
    await ensureSimilarProblemsIndex();
    openAt('#p/two-sum-sorted/code/three-sum-core');
    const close = await screen.findByRole('button', { name: 'Close comparison' });
    act(() => close.focus());
    fireEvent.click(close);
    expect(location.hash).toBe('#p/two-sum-sorted');
    expect(screen.queryByRole('group', { name: 'What to show' })).toBeNull();
    expect(consoleTab('Similar').getAttribute('aria-selected')).toBe('true');
    const row = document.querySelector(
      '.mroom-similar__row[data-item-id="three-sum-core"] .mroom-similar__open',
    );
    expect(document.activeElement).toBe(row ?? consoleTab('Similar'));
  });

  it('lands focus on the view switch when a comparison starts from the console', async () => {
    openAt('#p/two-sum-sorted');
    fireEvent.keyDown(document, { key: 's' });
    const [compare] = await within(consolePanel('similar')).findAllByRole('button', {
      name: /^Compare this room with /,
    });
    act(() => compare!.focus());
    fireEvent.click(compare!);
    expect(location.hash).toMatch(/^#p\/two-sum-sorted\/vs\//);
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Compare rooms' }));
  });

  it('moves between the House tabs with the arrow keys', () => {
    openAt('#p/two-sum-sorted');
    fireEvent.click(screen.getByRole('button', { name: 'House' }));
    const house = screen.getByRole('dialog', { name: 'House' });
    const map = within(house).getByRole('tab', { name: 'Map' });
    const plan = within(house).getByRole('tab', { name: 'Plan' });
    expect(map.getAttribute('tabindex')).toBe('0');
    expect(plan.getAttribute('tabindex')).toBe('-1');

    map.focus();
    fireEvent.keyDown(map, { key: 'ArrowRight' });

    expect(plan.getAttribute('aria-selected')).toBe('true');
    expect(screen.queryByRole('group', { name: 'What to show' })).toBeNull();
  });

  it('offers both kinds of similar room, kept apart, on the Similar face', async () => {
    openAt('#p/two-sum-sorted');
    fireEvent.click(consoleTab('Similar'));

    // Solved alike is the catalog's kinship; remembered alike is locus
    // collision. Merging them would hide the pair that looks alike without
    // being alike, which is the one worth noticing.
    const face = within(consolePanel('similar'));
    expect(await face.findByRole('heading', { name: 'Solved alike' })).toBeTruthy();
    expect(face.getByRole('heading', { name: /Remembered alike/ })).toBeTruthy();
    expect(screen.queryByRole('dialog', { name: 'House' })).toBeNull();
  });

  it('opens Similar as a face of the panel beside a comparison', async () => {
    openAt('#p/two-sum-sorted/vs/three-sum-core');
    await waitFor(() =>
      expect(screen.getByRole('region', { name: 'How these two rooms differ' })).toBeTruthy(),
    );
    const rail = within(document.querySelector<HTMLElement>('.mroom-compare-rail')!);
    expect(rail.getByRole('tab', { name: 'Decode' }).getAttribute('aria-selected')).toBe('true');
    fireEvent.click(rail.getByRole('tab', { name: 'Similar' }));
    expect(rail.getByRole('tab', { name: 'Similar' }).getAttribute('aria-selected')).toBe('true');
    expect(await rail.findByRole('region', { name: 'Similar rooms' })).toBeTruthy();
    expect(rail.getByRole('heading', { name: 'Solved alike' })).toBeTruthy();
    // The panel speaks the console's language: no sheet over the old rail.
    expect(screen.queryByRole('dialog', { name: 'Similar rooms' })).toBeNull();
  });

  it('links the rail decoder to the left plate, and only the left plate', async () => {
    openAt('#p/frequency-counts-core/vs/three-sum-core');
    await waitFor(() =>
      expect(screen.getByRole('region', { name: 'How these two rooms differ' })).toBeTruthy(),
    );

    const plates = document.querySelectorAll('.mroom-compare__plate');
    expect(plates.length).toBe(2);
    await waitFor(() =>
      expect(
        plates[0]!.querySelectorAll('.memory-room-photo-stage__hotspot').length,
      ).toBeGreaterThan(0),
    );

    // A comparison has no ribbon and no walk: the Decode face's chips are
    // the way to a sign, and the walk's start button is not offered.
    const rail = document.querySelector<HTMLElement>('.mroom-page__rail')!;
    expect(rail.querySelector('.mroom-equation__walk')).toBeNull();
    const clue = rail.querySelectorAll<HTMLButtonElement>('button.mroom-equation__chip')[1];
    expect(clue).toBeTruthy();
    fireEvent.click(clue!);

    // The panel and the plate it explains must share scene state. Wrapped in a
    // provider of its own, the panel got a detached copy: every control in it
    // moved nothing, and switching to Recall hid the answers in the panel while
    // the plate went on showing them.
    const pinned = (plate: Element) =>
      plate.querySelectorAll('.memory-room-photo-stage__hotspot[data-pinned="true"]').length;
    expect(pinned(plates[0]!)).toBe(1);
    // ...and only the left. One gesture lighting both sides would teach that
    // the two rooms are the same, which is the opposite of the point.
    expect(pinned(plates[1]!)).toBe(0);

    // The lens decodes the pinned sign, with no solution pane to send it to,
    // and letting go returns to the whole room's equation.
    expect(within(rail).getByRole('region', { name: /^Decoding / })).toBeTruthy();
    expect(within(rail).queryByRole('button', { name: /Show in code/ })).toBeNull();
    fireEvent.click(within(rail).getByRole('button', { name: 'The whole room' }));
    expect(pinned(plates[0]!)).toBe(0);
    expect(rail.querySelectorAll('button.mroom-equation__chip').length).toBeGreaterThan(0);
  });

  it('drops a comparison of a room with itself', () => {
    openAt('#p/two-sum-sorted/vs/two-sum-sorted');
    expect(screen.queryByRole('region', { name: 'How these two rooms differ' })).toBeNull();
    expect(location.hash).toBe('#p/two-sum-sorted');
  });

  it('shows the solution on the Code face, and compares code only with a second room', async () => {
    const first = openAt('#p/two-sum-sorted');
    const tabs = within(screen.getByRole('tablist', { name: 'Room console' })).getAllByRole('tab');
    expect(tabs.map((tab) => tab.querySelector('span')?.textContent)).toEqual([
      'Code',
      'Depth',
      'Spatial',
      'Similar',
      'Dossier',
    ]);
    expect(consoleTab('Code').getAttribute('aria-selected')).toBe('true');
    // The open room's code is the console's first face, beside the plate.
    const solution = screen.getByRole('region', {
      name: 'Reference solution for Two Sum II - Input Array Is Sorted',
    });
    expect(solution.closest('.mroom-console__panel')).toBeTruthy();
    // The cast moved to Spatial and the clues into the ribbon: neither is a tab.
    expect(screen.queryByRole('tab', { name: 'Cast', hidden: true })).toBeNull();
    expect(screen.queryByRole('tab', { name: 'Clues', hidden: true })).toBeNull();
    // With nothing held beside this room there is nothing to switch between.
    expect(screen.queryByRole('group', { name: 'What to show' })).toBeNull();

    first.unmount();
    openAt('#p/two-sum-sorted/vs/three-sum-core');
    const enabledCompareCode = await waitFor(() => {
      const button = screen.getByRole('button', { name: /Compare code/ });
      expect((button as HTMLButtonElement).disabled).toBe(false);
      return button;
    });
    fireEvent.click(enabledCompareCode);
    expect(location.hash).toBe('#p/two-sum-sorted/code/three-sum-core');
    expect(await screen.findByRole('region', { name: /solution for Two sum II/i })).toBeTruthy();
  });

  it('docks Plate and the Train fold without duplicating Decode tabs, keeping More tools in the plaque', () => {
    openAt('#p/two-sum-sorted');
    const dock = screen.getByRole('group', { name: 'Room modes' });
    const plate = within(dock).getByRole('group', { name: 'Plate' });
    expect(within(plate).getByRole('button', { name: 'Annotations' })).toBeTruthy();
    expect(within(plate).getByRole('button', { name: 'Full plate' })).toBeTruthy();
    expect(within(dock).queryByRole('group', { name: 'Decode' })).toBeNull();

    // Practice is folded away until asked for, and folds out inside the dock.
    expect(screen.queryByRole('group', { name: 'Practice' })).toBeNull();
    const practice = openTrain();
    expect(dock.contains(practice)).toBe(true);
    for (const name of ['Walk', 'Read the room aloud', 'Place the dots', 'Recall']) {
      expect(within(practice).getByRole('button', { name })).toBeTruthy();
    }
    const tools = screen.getByRole('group', { name: 'Room tools' });
    expect(tools.closest('.mroom-console__plaque')).toBeTruthy();
    fireEvent.click(within(tools).getByRole('button', { name: 'More room tools' }));
    expect(screen.getAllByRole('menuitem', { name: /Keyboard shortcuts/ })).toHaveLength(1);
    expect(document.querySelectorAll('[data-memory-room-immersive-toggle]')).toHaveLength(1);
  });

  it('turns the console to the Dossier for recall, and back again', async () => {
    openAt('#p/frequency-counts-core');
    const practice = openTrain();
    const recall = await waitFor(() => {
      const button = within(practice).getByRole('button', { name: 'Recall' });
      expect((button as HTMLButtonElement).disabled).toBe(false);
      return button;
    });
    fireEvent.click(recall);
    expect(recall.getAttribute('aria-pressed')).toBe('true');
    expect(consoleTab('Dossier').getAttribute('aria-selected')).toBe('true');
    expect(within(consolePanel('dossier')).getByText(/The plate is covered/)).toBeTruthy();

    fireEvent.keyDown(document, { key: 'r' });
    expect(recall.getAttribute('aria-pressed')).toBe('false');
    expect(consoleTab('Code').getAttribute('aria-selected')).toBe('true');
  });

  it('walks from the Train fold and counts the steps on the sign ribbon', async () => {
    openAt('#p/frequency-counts-core');
    const practice = openTrain();
    const walk = await waitFor(() => {
      const button = within(practice).getByRole('button', { name: 'Walk' });
      expect((button as HTMLButtonElement).disabled).toBe(false);
      return button;
    });
    fireEvent.click(walk);
    expect(walk.getAttribute('aria-pressed')).toBe('true');
    // The fold stays open while the walk runs, so the control that ends it does too.
    expect(screen.getByRole('group', { name: 'Practice' })).toBe(practice);
    expect(document.querySelector('.mroom-sigrib__count')?.textContent).toMatch(/1 \/ /);
    expect(document.querySelector('.mroom-strip__walk')).toBeNull();
  });

  it('opens the console full plate from the dock and keeps Walk on that layer', async () => {
    openAt('#p/frequency-counts-core');
    await waitFor(() =>
      expect(document.querySelector('.mroom-page__turn')?.textContent?.trim()).toBeTruthy(),
    );
    const title = screen.getByRole('heading', { level: 1 }).textContent ?? '';
    fireEvent.click(screen.getByRole('button', { name: 'Full plate' }));
    const layer = await screen.findByRole('dialog', { name: title });
    expect(layer.classList.contains('mroom-immersive')).toBe(true);
    expect(layer.getAttribute('data-variant')).toBe('console');
    expect(document.querySelector('.mroom-plate--parked')).toBeTruthy();
    expect(layer.querySelector('.mroom-immersive__slot .mroom-holo')).toBeTruthy();
    await waitFor(() => expect(layer.querySelector('.mroom-strip__walk')).toBeTruthy());
  });

  it('keeps the honesty pin on the painting and expands its detail in place', async () => {
    openAt('#p/two-sum-sorted');
    await waitFor(() =>
      expect(document.querySelector('.mroom-page__turn')?.textContent).toBe(TWO_SUM_II_TURN),
    );
    const pin = document.querySelector('.mroom-plate__alignment--pin') as HTMLButtonElement | null;
    expect(pin).toBeTruthy();
    fireEvent.click(pin!);
    expect(pin!.getAttribute('aria-expanded')).toBe('true');
    expect(document.querySelector('.mroom-plate__pin .mroom-plate__alignment-detail')).toBeTruthy();
  });

  it('shows Room / Rooms / Code only while comparing', async () => {
    const single = openAt('#p/two-sum-sorted');
    expect(screen.queryByRole('group', { name: 'What to show' })).toBeNull();
    // Picking a second room is the Similar face's job; the switch waits for one.
    fireEvent.click(consoleTab('Similar'));
    expect(screen.queryByRole('group', { name: 'What to show' })).toBeNull();
    single.unmount();

    openAt('#p/two-sum-sorted/vs/three-sum-core');
    await waitFor(() => screen.getByRole('group', { name: 'What to show' }));
    fireEvent.click(screen.getByRole('button', { name: 'Room' }));
    expect(location.hash).toBe('#p/two-sum-sorted');
    expect(screen.queryByRole('group', { name: 'What to show' })).toBeNull();
    expect(consoleTab('Code').getAttribute('aria-selected')).toBe('true');
  });

  it('hides the view switch when Room leaves a comparison that had Similar open', async () => {
    openAt('#p/two-sum-sorted/vs/three-sum-core');
    await waitFor(() => screen.getByRole('group', { name: 'What to show' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Similar' }));
    expect(screen.getByRole('heading', { name: 'Solved alike' })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Room' }));
    expect(location.hash).toBe('#p/two-sum-sorted');
    expect(screen.queryByRole('group', { name: 'What to show' })).toBeNull();
    expect(screen.getByRole('tab', { name: 'Code' }).getAttribute('aria-selected')).toBe('true');
  });

  it('lands C on the Code face instead of folding a code pane', () => {
    openAt('#p/two-sum-sorted');
    fireEvent.click(consoleTab('Spatial'));
    expect(consoleTab('Spatial').getAttribute('aria-selected')).toBe('true');

    fireEvent.keyDown(document, { key: 'c' });

    expect(consoleTab('Code').getAttribute('aria-selected')).toBe('true');
    const solution = screen.getByRole('region', {
      name: 'Reference solution for Two Sum II - Input Array Is Sorted',
    });
    expect(solution.closest('.mroom-console__panel')).toBeTruthy();
  });

  it('answers L and S with the Spatial and Similar faces', () => {
    openAt('#p/two-sum-sorted');
    fireEvent.keyDown(document, { key: 'l' });
    expect(consoleTab('Spatial').getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('region', { name: 'The room, decoded' })).toBeTruthy();

    fireEvent.keyDown(document, { key: 's' });
    expect(consoleTab('Similar').getAttribute('aria-selected')).toBe('true');

    // A modal above the console owns the letters while it is open.
    fireEvent.click(screen.getByRole('button', { name: 'House' }));
    fireEvent.keyDown(document, { key: 'l' });
    expect(
      document.getElementById('mroom-console-tab-similar')?.getAttribute('aria-selected'),
    ).toBe('true');
  });

  it('enables Rooms and Code after Similar holds a second door', async () => {
    openAt('#p/two-sum-sorted');
    fireEvent.click(consoleTab('Similar'));
    const compareRooms = await waitFor(() =>
      screen.getByRole('button', { name: /Compare this room with/ }),
    );
    fireEvent.click(compareRooms);

    expect(location.hash).toMatch(/^#p\/two-sum-sorted\/vs\//);
    const rooms = screen.getByRole('button', { name: /Compare rooms/ });
    const code = screen.getByRole('button', { name: /Compare code/ });
    expect((rooms as HTMLButtonElement).disabled).toBe(false);
    expect((code as HTMLButtonElement).disabled).toBe(false);
    expect(rooms.getAttribute('aria-pressed')).toBe('true');
  });

  it('does not open the full plate while a comparison holds the body', () => {
    openAt('#p/two-sum-sorted/vs/three-sum-core');
    fireEvent.keyDown(document, { key: 'f' });
    expect(document.querySelector('.mroom-immersive')).toBeNull();
    // The study toolbar steps aside with it.
    expect(screen.queryByRole('button', { name: 'Full plate' })).toBeNull();
  });

  it('narrows the walk for a viewer without the scene entitlement', () => {
    // No entitlements and no auth provider is a signed-out visitor. Guests use
    // the public previews; the full-spec interactive house starts at
    // free-account access.
    viewer.everyRoom = false;
    openGuestPreviewAt('#p/max-subarray-sum-k');

    // The pitch is the paintings, so the guest walks them instead of reading
    // an empty state about them.
    const preview = screen.getByRole('region', { name: 'Memory room previews' });
    expect(preview.querySelector('.mroom-preview__eyebrow')?.textContent).toBe('Public preview');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'Maximum Subarray Sum of Size K',
    );
    expect(preview.querySelector('.mroom-page__breadcrumb')?.textContent).toMatch(/›/);
    expect(
      screen.getByRole('link', { name: 'Maximum Subarray Sum of Size K' }).getAttribute('href'),
    ).toContain('item=max-subarray-sum-k');
    expect(
      screen
        .getByRole('img', { name: 'Memory room for Maximum Subarray Sum of Size K' })
        .getAttribute('src'),
    ).toMatch(/max-subarray-sum-k/);
    // Nothing the account buys is in the preview: no spec was ever fetched.
    expect(pullMemoryRoom).not.toHaveBeenCalled();
    expect(document.querySelector('.mroom-page__study')).toBeNull();

    // A guest opens no interactive door, but the preview still has to name the
    // whole house: a count reading "0 of 0" would claim there is nothing to
    // sign in for.
    expect(preview.textContent).toContain('A free account opens 24 of these rooms');
    expect(screen.getAllByRole('button', { name: /Sign in/ }).length).toBeGreaterThan(0);
  });

  it('walks the preview without touching the hash or re-raising the wall', async () => {
    viewer.everyRoom = false;
    openGuestPreviewAt('');

    expect(screen.getByTestId('memory-rooms-foyer')).toBeTruthy();
    const preview = screen.getByRole('region', { name: 'Memory room previews' });
    const first = within(preview).getByRole('heading', { level: 3 }).textContent;
    expect(document.querySelector('.mroom-preview__count')?.textContent).toBe('1 / 24');

    fireEvent.click(screen.getByRole('button', { name: 'Next room' }));

    expect(within(preview).getByRole('heading', { level: 3 }).textContent).not.toBe(first);
    expect(document.querySelector('.mroom-preview__count')?.textContent).toBe('2 / 24');
    // Stepping a preview is browsing, not a withheld destination: the hash
    // stays clean and no access dialog is raised.
    expect(location.hash).toBe('');
    expect(isAuthDialogOpen()).toBe(false);

    fireEvent.keyDown(document, { key: 'ArrowLeft' });
    expect(document.querySelector('.mroom-preview__count')?.textContent).toBe('1 / 24');
    expect(within(preview).getByRole('heading', { level: 3 }).textContent).toBe(first);
  });

  it('does not preview Pro-only room paintings', () => {
    viewer.everyRoom = false;
    openGuestPreviewAt('');

    const preview = screen.getByRole('region', { name: 'Memory room previews' });
    const titles = new Set<string>();
    for (let step = 0; step < 24; step += 1) {
      titles.add(within(preview).getByRole('heading', { level: 3 }).textContent ?? '');
      expect(document.querySelector('.mroom-preview__count')?.textContent).toBe(`${step + 1} / 24`);
      fireEvent.click(screen.getByRole('button', { name: 'Next room' }));
    }
    expect(titles.size).toBe(24);
    const freeTitles = new Set(
      FREE_PRACTICE_ITEM_IDS.map((id) => staticCatalog.getItem(id)?.title ?? id),
    );
    for (const title of titles) {
      expect(freeTitles.has(title)).toBe(true);
    }
    // N-Queens has a published plate and is in the house, but it is not in
    // the free-with-signup set — a public walk that included it would be the
    // 381-room gallery this page used to show.
    expect(titles.has(staticCatalog.getItem('n-queens')?.title ?? 'N-Queens')).toBe(false);
    expect(within(preview).getByRole('heading', { level: 3 }).textContent).toBe([...titles][0]);
  });

  it('offers the preview sign-in as the way into the house', async () => {
    viewer.everyRoom = false;
    openGuestPreviewAt('');

    const cta = document.querySelector('.mroom-preview__cta') as HTMLButtonElement;
    expect(cta.textContent).toContain('Sign in free');
    fireEvent.click(cta);

    await waitFor(() => expect(isAuthDialogOpen()).toBe(true));
  });

  it('holds the first taste-window door when a guest starts tonight’s walk', async () => {
    viewer.everyRoom = false;
    openGuestPreviewAt('');

    fireEvent.click(screen.getByRole('button', { name: /Sign in free to walk/ }));
    await waitFor(() => expect(location.hash).toMatch(/^#p\//));
    await waitFor(() => expect(isAuthDialogOpen()).toBe(true));
  });

  it('asks a guest to sign in when the hash names a free-account room', async () => {
    viewer.everyRoom = false;
    openGuestPreviewAt('#p/valid-palindrome-core');

    await waitFor(() => expect(isAuthDialogOpen()).toBe(true));
    // The destination survives in the URL: it is where a sign-in (including an
    // OAuth round-trip) should land.
    expect(location.hash).toBe('#p/valid-palindrome-core');
    expect(screen.getByRole('region', { name: 'Memory room previews' })).toBeTruthy();

    // Dismissing while still signed out releases the held hash.
    act(() => closeAuthDialog({ signedIn: false }));
    await waitFor(() => {
      expect(location.hash).toBe('');
      expect(isAuthDialogOpen()).toBe(false);
    });
  });

  it('holds a public-room destination for guest sign-in, then clears it on dismissal', async () => {
    viewer.everyRoom = false;
    openGuestPreviewAt('#p/prep-arrays-two-sum');

    await waitFor(() => expect(isAuthDialogOpen()).toBe(true));
    expect(location.hash).toBe('#p/prep-arrays-two-sum');
    expect(screen.getByRole('region', { name: 'Memory room previews' })).toBeTruthy();

    act(() => closeAuthDialog({ signedIn: false }));
    await waitFor(() => {
      expect(location.hash).toBe('');
      expect(isAuthDialogOpen()).toBe(false);
    });
  });

  it('does not render a half-empty comparison while guest access is withheld', async () => {
    viewer.everyRoom = false;
    openGuestPreviewAt('#p/prep-arrays-two-sum/code/valid-palindrome-core');

    await waitFor(() => expect(isAuthDialogOpen()).toBe(true));
    expect(document.querySelector('.mroom-page__turn')).toBeNull();
    expect(screen.queryByRole('region', { name: 'How these two rooms differ' })).toBeNull();
    expect(screen.getByRole('region', { name: 'Memory room previews' })).toBeTruthy();
    expect(location.hash).toBe('#p/prep-arrays-two-sum/code/valid-palindrome-core');
  });

  it('walks to the asked-for Pro room once an upgrade opens it', async () => {
    viewer.everyRoom = false;
    Object.assign(wallet, { signedIn: true, balance: 0, cost: 1 });
    paintProWalk();
    const upgrade = { open: vi.fn(), close: vi.fn() };
    window.history.replaceState(null, '', '/learn/memory-rooms#p/three-sum-core');
    const view = render(
      <PremiumUpgradeContext.Provider value={upgrade}>
        <MemoryRoomsContent />
      </PremiumUpgradeContext.Provider>,
      { wrapper },
    );
    await waitFor(() => expect(upgrade.open).toHaveBeenCalledTimes(1));
    // Plan flavor: the hash falls back right away (no dismissal signal to
    // release a hold on), but the ask stays latched…
    await waitFor(() => expect(location.hash).toBe('#p/two-sum-sorted'));

    // …so when the upgrade lands and the walk widens, the learner is walked
    // to the room they originally asked for.
    viewer.everyRoom = true;
    view.rerender(
      <PremiumUpgradeContext.Provider value={upgrade}>
        <MemoryRoomsContent />
      </PremiumUpgradeContext.Provider>,
    );
    await waitFor(() => expect(location.hash).toBe('#p/three-sum-core'));
    expect(screen.getByRole('heading', { level: 1 }).textContent).not.toBe(
      'Two Sum II - Input Array Is Sorted',
    );
  });

  it('asks to sign in for a withheld compare room instead of silently dropping it', async () => {
    viewer.everyRoom = false;
    openGuestPreviewAt('#p/prep-arrays-two-sum/vs/valid-palindrome-core');

    await waitFor(() => expect(isAuthDialogOpen()).toBe(true));
    // The comparison link survives in the URL while the dialog asks; the page
    // shows the open room alone rather than a half-real comparison.
    expect(location.hash).toBe('#p/prep-arrays-two-sum/vs/valid-palindrome-core');
    expect(screen.queryByRole('region', { name: 'How these two rooms differ' })).toBeNull();

    act(() => closeAuthDialog({ signedIn: false }));
    await waitFor(() => {
      expect(location.hash).toBe('');
      expect(isAuthDialogOpen()).toBe(false);
    });
  });

  it('lands on the asked-for room once the walk widens to carry it', async () => {
    viewer.everyRoom = false;
    const view = openGuestPreviewAt('#p/valid-palindrome-core');
    await waitFor(() => expect(isAuthDialogOpen()).toBe(true));

    // Sign-in resolves entitlements; the held hash now names a door the walk
    // carries, so the room renders with no navigation step.
    viewer.everyRoom = true;
    view.rerender(<MemoryRoomsContent />);

    await waitFor(() => expect(isAuthDialogOpen()).toBe(false));
    expect(location.hash).toBe('#p/valid-palindrome-core');
    expect(screen.getByRole('heading', { level: 1 }).textContent).not.toBe('Two Sum');
  });

  it('asks a guest to sign in even when the catalog labelled the room as Pro', async () => {
    viewer.everyRoom = false;
    paintProWalk();
    const open = vi.fn();
    window.history.replaceState(null, '', '/learn/memory-rooms#p/three-sum-core');
    render(
      <PremiumUpgradeContext.Provider value={{ open, close: vi.fn() }}>
        <MemoryRoomsContent />
      </PremiumUpgradeContext.Provider>,
      { wrapper },
    );

    await waitFor(() => expect(isAuthDialogOpen()).toBe(true));
    expect(open).not.toHaveBeenCalled();
    expect(location.hash).toBe('#p/three-sum-core');
  });

  it('advances from the sign-in hold to the plan pitch after a successful sign-in', async () => {
    viewer.everyRoom = false;
    paintProWalk();
    const open = vi.fn();
    window.history.replaceState(null, '', '/learn/memory-rooms#p/three-sum-core');
    const view = render(
      <PremiumUpgradeContext.Provider value={{ open, close: vi.fn() }}>
        <MemoryRoomsContent />
      </PremiumUpgradeContext.Provider>,
      { wrapper },
    );

    await waitFor(() => expect(isAuthDialogOpen()).toBe(true));
    expect(open).not.toHaveBeenCalled();

    Object.assign(wallet, { signedIn: true, balance: 0, cost: 1 });
    act(() => closeAuthDialog({ signedIn: true }));
    view.rerender(
      <PremiumUpgradeContext.Provider value={{ open, close: vi.fn() }}>
        <MemoryRoomsContent />
      </PremiumUpgradeContext.Provider>,
    );

    await waitFor(() => expect(open).toHaveBeenCalledTimes(1));
    expect(open.mock.calls[0]?.[0]).toMatchObject({
      source: 'feature:memory_rooms',
      planId: 'pro',
      intent: { kind: 'open-memory-room', itemId: 'three-sum-core' },
    });
  });

  it('advances when another sign-in dialog already owned the account entry', async () => {
    viewer.everyRoom = false;
    paintProWalk();
    const open = vi.fn();
    window.history.replaceState(null, '', '/learn/memory-rooms#p/three-sum-core');
    const priorRequest = openAuthDialog({ source: 'header' });
    expect(priorRequest).not.toBeNull();
    const view = render(
      <PremiumUpgradeContext.Provider value={{ open, close: vi.fn() }}>
        <MemoryRoomsContent />
      </PremiumUpgradeContext.Provider>,
      { wrapper },
    );

    expect(authDialogRequest()?.id).toBe(priorRequest);
    expect(open).not.toHaveBeenCalled();
    Object.assign(wallet, { signedIn: true, balance: 0, cost: 1 });
    act(() => closeAuthDialog({ signedIn: true }, priorRequest ?? undefined));
    view.rerender(
      <PremiumUpgradeContext.Provider value={{ open, close: vi.fn() }}>
        <MemoryRoomsContent />
      </PremiumUpgradeContext.Provider>,
    );

    await waitFor(() => expect(open).toHaveBeenCalledTimes(1));
    expect(open.mock.calls[0]?.[0]).toMatchObject({
      source: 'feature:memory_rooms',
      intent: { kind: 'open-memory-room', itemId: 'three-sum-core' },
    });
  });

  it('waits to sell Pro until a signed-in wallet has answered', async () => {
    viewer.everyRoom = false;
    Object.assign(wallet, { signedIn: true, balance: 0, cost: 1, known: false, errored: false });
    paintProWalk();
    const open = vi.fn();
    window.history.replaceState(null, '', '/learn/memory-rooms#p/three-sum-core');
    const view = render(
      <PremiumUpgradeContext.Provider value={{ open, close: vi.fn() }}>
        <MemoryRoomsContent />
      </PremiumUpgradeContext.Provider>,
      { wrapper },
    );

    await screen.findByRole('heading', { name: 'Two Sum II - Input Array Is Sorted' });
    expect(open).not.toHaveBeenCalled();

    Object.assign(wallet, { known: true });
    view.rerender(
      <PremiumUpgradeContext.Provider value={{ open, close: vi.fn() }}>
        <MemoryRoomsContent />
      </PremiumUpgradeContext.Provider>,
    );
    await waitFor(() => expect(open).toHaveBeenCalledTimes(1));
  });

  it('pitches what Pro adds, not a token balance, when a leftover cannot cover the room', async () => {
    viewer.everyRoom = false;
    Object.assign(wallet, { signedIn: true, balance: 1, cost: 4 });
    paintProWalk();
    const open = vi.fn();
    window.history.replaceState(null, '', '/learn/memory-rooms#p/three-sum-core');
    render(
      <PremiumUpgradeContext.Provider value={{ open, close: vi.fn() }}>
        <MemoryRoomsContent />
      </PremiumUpgradeContext.Provider>,
      { wrapper },
    );

    await waitFor(() => expect(open).toHaveBeenCalledTimes(1));
    // Tokens are retired (migration 270): the lede claims no price, balance, or
    // spent allowance, and names what Pro adds instead.
    const lede = open.mock.calls[0]?.[0].lede;
    expect(lede).toMatch(/Pro opens this room with its problem/);
    expect(lede).toMatch(/saves your learning to your account/);
    expect(lede).not.toMatch(/token|allowance|cannot cover/);
  });

  it('opens the standard Pro dialog when a signed-in wallet cannot cover the room', async () => {
    viewer.everyRoom = false;
    Object.assign(wallet, { signedIn: true, balance: 0, cost: 1 });
    paintProWalk();
    const open = vi.fn();
    window.history.replaceState(null, '', '/learn/memory-rooms#p/three-sum-core');
    render(
      <PremiumUpgradeContext.Provider value={{ open, close: vi.fn() }}>
        <MemoryRoomsContent />
      </PremiumUpgradeContext.Provider>,
      { wrapper },
    );

    await waitFor(() => expect(open).toHaveBeenCalledTimes(1));
    expect(open.mock.calls[0]?.[0]).toMatchObject({
      source: 'feature:memory_rooms',
      planId: 'pro',
      intent: { kind: 'open-memory-room', itemId: 'three-sum-core' },
    });
    expect(isAuthDialogOpen()).toBe(false);
    // The Pro dialog has no dismissal signal, so the hash is NOT held for it:
    // it settles on an open door rather than lying in the address bar after
    // the dialog is closed. (The sign-in flavor, which CAN release on
    // dismissal, holds — covered above.)
    await waitFor(() => expect(location.hash).toBe('#p/two-sum-sorted'));
  });

  it('keeps a hosted problem title and path while rendering a fallback room', async () => {
    viewer.everyRoom = false;
    Object.assign(wallet, { signedIn: true, balance: 0, cost: 1 });
    paintProWalk();
    const open = vi.fn();
    const write = vi.fn();
    window.history.replaceState(null, '', '/learn/problems/three-sum-core');
    const unbind = bindMemoryRoomsUrlHost({
      read: () => ({ problemId: 'three-sum-core', view: 'room' }),
      write,
    });
    try {
      render(
        <PremiumUpgradeContext.Provider value={{ open, close: vi.fn() }}>
          <MemoryRoomsContent />
        </PremiumUpgradeContext.Provider>,
        { wrapper },
      );

      await waitFor(() => expect(open).toHaveBeenCalledTimes(1));
      expect(
        await screen.findByRole('heading', {
          level: 1,
          name: 'Two Sum II - Input Array Is Sorted',
        }),
      ).toBeTruthy();
      expect(appHeader).toHaveBeenLastCalledWith({ title: 'Memory room · 3Sum' });
      // The Memory House hash settles on an open door (above); a problem page
      // names one problem, so the stand-in room must not rewrite it.
      await new Promise((resolve) => setTimeout(resolve, 50));
      expect(write).not.toHaveBeenCalled();
      expect(location.pathname).toBe('/learn/problems/three-sum-core');
    } finally {
      unbind();
    }
  });

  it('spends the problem token instead of pitching Pro when the allowance covers the room', async () => {
    // A room is the picture of a PROBLEM: one `problem_unlock` opens both. A
    // learner holding that price is never sold a subscription instead.
    viewer.everyRoom = false;
    Object.assign(wallet, { signedIn: true, balance: 40, cost: 1 });
    paintProWalk();
    const open = vi.fn();
    window.history.replaceState(null, '', '/learn/memory-rooms#p/three-sum-core');
    render(
      <PremiumUpgradeContext.Provider value={{ open, close: vi.fn() }}>
        <MemoryRoomsContent />
      </PremiumUpgradeContext.Provider>,
      { wrapper },
    );

    await waitFor(() =>
      expect(wallet.spend).toHaveBeenCalledWith('problem_unlock', 'three-sum-core'),
    );
    expect(open).not.toHaveBeenCalled();
    expect(isAuthDialogOpen()).toBe(false);
    // The spend landed, so the door that was asked for is asked for again.
    await waitFor(() => expect(location.hash).toBe('#p/three-sum-core'));
  });

  describe('due queue', () => {
    const DAY_MS = 24 * 60 * 60 * 1000;

    /** The room's FSRS card fell due an hour ago. */
    function seedDue(itemId: string) {
      reviewDeck.set({ ...reviewDeck.get(), [itemId]: { due: Date.now() - DAY_MS / 24 } });
    }

    /** The room's review was graded: its card moves out to tomorrow. */
    function review(itemId: string) {
      reviewDeck.set({ ...reviewDeck.get(), [itemId]: { due: Date.now() + DAY_MS } });
    }

    /** Walk two doors right of the first room to find a door with a gap before it. */
    function findThirdDoor() {
      const probe = openAt('#p/two-sum-sorted');
      fireEvent.keyDown(document, { key: 'ArrowRight' });
      fireEvent.keyDown(document, { key: 'ArrowRight' });
      const id = decodeURIComponent(location.hash).replace('#p/', '');
      const title = screen.getByRole('heading', { level: 1 }).textContent;
      probe.unmount();
      return { id, title };
    }

    it('hides the queue chip until a room has a review card', () => {
      const first = openAt('#p/two-sum-sorted');
      expect(screen.queryByRole('button', { name: /Due today/ })).toBeNull();
      first.unmount();

      seedDue('two-sum-sorted');
      openAt('#p/two-sum-sorted');
      expect(screen.getByRole('button', { name: 'Due today: 1' })).toBeTruthy();
    });

    it('pages only the due rooms while the chip is pressed', () => {
      const third = findThirdDoor();
      seedDue('two-sum-sorted');
      seedDue(third.id);
      openAt('#p/two-sum-sorted');

      fireEvent.click(screen.getByRole('button', { name: 'Due today: 2' }));
      expect(decodeURIComponent(location.hash)).toBe('#due/p/two-sum-sorted');
      const chip = screen.getByRole('button', { name: 'Due today: 2' });
      expect(chip.getAttribute('aria-pressed')).toBe('true');
      expect(document.querySelector('.mroom-page__pager span')?.textContent).toContain(
        'Due 1 of 2',
      );

      // The arrow skips the not-due door between the two due ones…
      fireEvent.keyDown(document, { key: 'ArrowRight' });
      expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(third.title);
      expect(decodeURIComponent(location.hash)).toBe(`#due/p/${third.id}`);
      // …and the queue wraps like the house does.
      fireEvent.keyDown(document, { key: 'ArrowRight' });
      expect(decodeURIComponent(location.hash)).toBe('#due/p/two-sum-sorted');

      // Released, the pager walks the whole house again.
      fireEvent.click(screen.getByRole('button', { name: 'Due today: 2' }));
      expect(decodeURIComponent(location.hash)).toBe('#p/two-sum-sorted');
      expect(document.querySelector('.mroom-page__pager span')?.textContent).toMatch(/Door \d+ of/);
    });

    it('steps to the next due door as grading retires a room from the queue', async () => {
      const third = findThirdDoor();
      seedDue('two-sum-sorted');
      seedDue(third.id);
      openAt('#due/p/two-sum-sorted');
      expect(screen.getByRole('button', { name: 'Due today: 2' })).toBeTruthy();

      // The fourth verdict grades the room's review (see recallReview): the
      // card reschedules and the queue walks on by itself.
      act(() => review('two-sum-sorted'));
      await waitFor(() => expect(decodeURIComponent(location.hash)).toBe(`#due/p/${third.id}`));

      // Grading the last due room retires the flag — the day's queue is done.
      act(() => review(third.id));
      await waitFor(() => expect(decodeURIComponent(location.hash)).toBe(`#p/${third.id}`));
      const spent = screen.getByRole('button', { name: 'Due today: 0' });
      expect((spent as HTMLButtonElement).disabled).toBe(true);
    });

    it('opens a bare #due at the first due door, not the resume point', async () => {
      const third = findThirdDoor();
      seedDue(third.id);
      // The queue is a chosen destination: the resume latch must not drag the
      // walk back to wherever browsing last ended.
      localStorage.setItem('linear-pad:memory-rooms:last-door', 'two-sum-sorted');
      openAt('#due');
      await waitFor(() => expect(decodeURIComponent(location.hash)).toBe(`#due/p/${third.id}`));
    });
  });

  describe('the wider house', () => {
    it('offers the map, the planner and the record inside House, and the pairs on Similar', () => {
      openAt('#p/two-sum-sorted');
      openHouse();
      const house = screen.getByRole('dialog', { name: 'House' });
      const tabs = within(house).getAllByRole('tab');
      expect(tabs.map((tab) => tab.textContent)).toEqual(['Map', 'Plan', 'Record']);
      expect(tabs.map((tab) => tab.getAttribute('tabindex'))).toEqual(['0', '-1', '-1']);
      fireEvent.click(within(house).getByRole('button', { name: 'Close' }));

      // Anything about the open room lives in its console, not the House.
      fireEvent.click(consoleTab('Similar'));
      expect(
        within(consolePanel('similar')).getByRole('button', { name: 'Drill pairs' }),
      ).toBeTruthy();
      fireEvent.click(consoleTab('Dossier'));
      expect(within(consolePanel('dossier')).getByRole('tab', { name: 'Notes' })).toBeTruthy();
    });

    it('closes House on Escape and returns focus to the toggle', () => {
      openAt('#p/two-sum-sorted');
      const toggle = screen.getByRole('button', { name: 'House' });
      fireEvent.click(toggle);
      expect(screen.getByRole('dialog', { name: 'House' })).toBeTruthy();

      fireEvent.keyDown(document, { key: 'Escape' });
      expect(screen.queryByRole('dialog', { name: 'House' })).toBeNull();
      expect(document.activeElement).toBe(toggle);
    });

    it('opens the jump palette on / and closes it on Escape', async () => {
      openAt('#p/two-sum-sorted');
      expect(screen.queryByRole('dialog', { name: /Jump/i })).toBeNull();

      fireEvent.keyDown(document, { key: '/' });
      const palette = await screen.findByRole('dialog', { name: /Jump/i });
      expect(palette).toBeTruthy();

      fireEvent.keyDown(palette, { key: 'Escape' });
      await waitFor(() => expect(screen.queryByRole('dialog', { name: /Jump/i })).toBeNull());
    });

    it('leaves the palette shut while the learner is typing', () => {
      openAt('#p/two-sum-sorted');
      const field = document.createElement('input');
      document.body.appendChild(field);
      field.focus();
      fireEvent.keyDown(field, { key: '/' });
      expect(screen.queryByRole('dialog', { name: /Jump/i })).toBeNull();
      field.remove();
    });

    it('narrows the pager to a scope named in the hash, and says which one', () => {
      const all = openAt('#p/two-sum-sorted');
      const houseTotal = Number(
        /of (\d+)/.exec(document.querySelector('.mroom-page__pager span')?.textContent ?? '')?.[1],
      );
      expect(houseTotal).toBeGreaterThan(1);
      all.unmount();

      // The scope is a PREFIX segment, stacking the same way `due` does.
      openAt('#w/topic/searching/p/two-sum-sorted');
      const scoped = Number(
        /of (\d+)/.exec(document.querySelector('.mroom-page__pager span')?.textContent ?? '')?.[1],
      );
      expect(scoped).toBeGreaterThan(0);
      expect(scoped).toBeLessThan(houseTotal);
      // The slice is named, and there is a way out of it.
      expect(document.querySelector('.mroom-page__scope')?.textContent).toBeTruthy();
      expect(screen.getByRole('button', { name: /Walk the whole house again/ })).toBeTruthy();
    });

    it('reads the address off the walk the arrows follow, never off two at once', async () => {
      // The regression this pins: `door` carries its ordinal on the ENTITLED
      // walk, so printing it beside a narrowed walk's length produced "Door
      // 143 of 10" — two true numbers making one false sentence.
      openAt('#w/topic/searching/p/two-sum-sorted');
      const pager = () => document.querySelector('.mroom-page__pager span')?.textContent ?? '';
      const match = /Door (\d+) of (\d+)/.exec(pager());
      expect(match).toBeTruthy();
      expect(Number(match![1])).toBeLessThanOrEqual(Number(match![2]));
    });

    it('opens a scope-only link inside that scope, not at house door 1', async () => {
      const houseFirst = openAt('#p/two-sum-sorted');
      const firstTitle = screen.getByRole('heading', { level: 1 }).textContent;
      houseFirst.unmount();

      // No `p/` segment: "start me on this floor". Falling through to the
      // house's first door landed the learner outside the slice the chip
      // simultaneously claimed they were inside.
      openAt('#w/topic/rewiring');
      await waitFor(() => expect(location.hash).toContain('/p/'));
      const landed = screen.getByRole('heading', { level: 1 }).textContent;
      expect(landed).not.toBe(firstTitle);
      expect(document.querySelector('.mroom-page__pager span')?.textContent).toMatch(/Door 1 of/);
    });

    it('does not call the whole house due when a stale #due finds nothing', () => {
      // The queue is empty (no recall attempt has ever been graded), so the
      // pager degrades to the browse walk. Reading the noun off the hash flag
      // instead of the walk announced every room in the house as due today.
      openAt('#due/p/two-sum-sorted');
      const pager = document.querySelector('.mroom-page__pager span')?.textContent ?? '';
      expect(pager).not.toMatch(/due today/i);
      expect(pager).toMatch(/Door \d+ of/);
    });

    it('names an empty slice by what was asked for, not by someone else\u2019s floor', async () => {
      // The scoped walk degrades to the whole house so the pager still works,
      // which means its doors cannot name the slice — reading the label off
      // them printed the house's first floor and claimed the learner was on it.
      openAt('#w/topic/nonsense-floor/p/two-sum-sorted');
      const chip = document.querySelector('.mroom-page__scope')?.textContent ?? '';
      expect(chip).toContain('nonsense-floor');
      expect(chip).not.toContain('Searching');
      expect(chip).toMatch(/no rooms open here/);
    });

    it('walks the whole house again when the scope is cleared', async () => {
      openAt('#w/topic/searching/p/two-sum-sorted');
      fireEvent.click(screen.getByRole('button', { name: /Walk the whole house again/ }));
      await waitFor(() => expect(decodeURIComponent(location.hash)).toBe('#p/two-sum-sorted'));
      expect(document.querySelector('.mroom-page__scope')).toBeNull();
    });

    it('names a door that is not on tonight’s walk without a long pager phrase', () => {
      startSessionPlan(['two-sum-sorted']);
      openAt('#p/three-sum-core');
      const pos = document.querySelector('.mroom-page__pager-pos');
      expect(pos?.getAttribute('data-kind')).toBe('away');
      expect(pos?.textContent).toContain("Off tonight's walk");
      expect(pos?.querySelector('.mroom-page__pager-wide')?.textContent).toMatch(/planned/);
      expect(pos?.querySelector('.mroom-page__pager-tight')?.textContent).toMatch(/^Off · \d+$/);
      expect(pos?.getAttribute('title')).toMatch(/Off tonight's walk/);
    });

    it('carries tonight’s walk on the HUD, and ends it from there', () => {
      startSessionPlan(['two-sum-sorted', 'three-sum-core']);
      openAt('#p/two-sum-sorted');
      const chip = screen.getByRole('group', { name: "Tonight's walk: 0 of 2 rooms done" });
      expect(document.querySelector('.mroom-page__house-strip')?.contains(chip)).toBe(true);
      expect(chip.querySelector('.mroom-page__plan-count')?.textContent).toBe('Tonight 0/2');
      expect(document.querySelector('.mroom-page__pager-pos')?.textContent).toMatch(
        /^Tonight \d of 2$/,
      );

      fireEvent.click(within(chip).getByRole('button', { name: "End tonight's walk" }));
      expect(readSessionPlan()).toBeNull();
      expect(document.querySelector('.mroom-page__plan')).toBeNull();
      expect(document.querySelector('.mroom-page__pager-pos')?.textContent).toMatch(
        /^Door \d+ of \d+$/,
      );
    });
  });
});
