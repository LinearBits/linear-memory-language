/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const similar = vi.hoisted(() => ({
  list: [] as { itemId: string; relation: string; relationLabel: string }[],
}));
vi.mock('@/content/similarProblems', () => ({
  similarProblemsFor: () => similar.list,
  useSimilarProblems: () => similar.list,
}));

vi.mock('@/platform/api/memoryRoomsApi', () => ({
  pullMemoryRoom: vi.fn(async () => ({ ok: false, status: 404, error: 'not found' })),
  clearMemoryRoomCache: vi.fn(),
  memoryRoomCacheAudience: () => 'test:pro',
  subscribeMemoryRoomCacheInvalidation: () => () => undefined,
}));

vi.mock('@/content/cipherArt', () => ({
  cipherArtSnapshot: () => ({}),
  loadCipherArt: () => Promise.resolve({}),
}));

vi.mock('@/styles/ensureThemeCss', () => ({
  ensureThemeShellCssLoaded: () => Promise.resolve(),
}));

vi.mock('@/platform/api/contentApi', () => ({
  pullContentProblem: () => Promise.resolve(null),
  pullContentProblemResult: () => Promise.resolve({ ok: true, status: 200, data: null }),
}));

vi.mock(
  '@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions',
  async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import('@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions')
      >();
    return { ...actual, useMemoryRoomSolution: () => ({ solution: null, retry: () => {} }) };
  },
);

// Its first read is a network call; this suite is about the console.
vi.mock('@/surfaces/learning/learn/orbit/OrbitButton', () => ({ OrbitButton: () => null }));
vi.mock('@/surfaces/learning/learn/orbit/OrbitReactionBar', () => ({
  OrbitReactionBar: () => null,
}));

vi.mock('../MemoryRoomProblemLaunches', () => ({
  MemoryRoomProblemLaunches: () => (
    <button tabIndex={0} type="button" aria-label="Show animation" />
  ),
}));

import { setLiveCatalog } from '@/content/catalogStore';
import { staticCatalog } from '@/content/staticCatalog';
import type { AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { MemoryRoomHost } from '../../rooms/house';
import {
  MemoryRoomStudySlotsContext,
  type MemoryRoomSceneFact,
  type MemoryRoomSceneSpec,
  type MemoryRoomStudySlots,
} from '../../rooms/houseConsole';
import type { ProblemMemoryRoom } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import { usePaletteActions } from '../hud/paletteActions';
import { SignGlyph } from '../signs/CipherSign';
import type { SignLane } from '../signs/lanes';
import type { EntitledMemoryRoomWalk } from '../useEntitledMemoryRoomWalk';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { RoomConsoleContext, type ConsoleFace, type RoomConsoleValue } from './consoleContext';
import {
  DOSSIER_OMIT_TAB_IDS,
  NO_LEADING_TABS,
  PAGE_KEY_ROWS,
  PAGE_STUDY_CONTROLS,
} from './consoleControls';
import { HoloDecode } from './HoloDecode';
import { LetterKeysToggle } from './LetterKeysToggle';
import { RoomConsole } from './RoomConsole';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import { writeLetterKeysPref } from './useConsoleKeys';

function doorAt(itemId: string, title: string, ordinal: number): MemoryRoomDoor {
  return {
    itemId,
    pluginId: undefined,
    title,
    difficulty: 'Medium',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'two-pointers',
    topicTitle: 'Two pointers',
    ordinal,
    roomKey: itemId,
  };
}

const HERE = doorAt('two-sum-sorted', 'Two sum II (sorted)', 1);
const NEXT = doorAt('container-water', 'Container with most water', 2);
const KIN = doorAt('three-sum-core', 'Three sum', 3);

const WALK: EntitledMemoryRoomWalk = {
  ...buildMemoryRoomWalk([HERE, NEXT, KIN]),
  total: 3,
  withheld: 0,
  freeAccountRooms: 3,
  freeAccountDoors: [HERE, NEXT, KIN],
  limit: 'plan',
};

const ROOM: ProblemMemoryRoom = {
  id: HERE.itemId,
  kind: 'problem',
  sceneId: 'problem',
  name: 'The Pantry Run',
  variant: null,
  blurb: 'Two arms walk in.',
  imageLogicalPath: `memory-scenes/problems/${HERE.itemId}.webp`,
  imageAssetKey: `${HERE.itemId}-v1`,
  imageWidth: 1536,
  imageHeight: 1024,
  imageUrl: `/${HERE.itemId}.webp`,
  gifUrl: null,
  videoUrl: null,
};

/** A verified room whose three dots were measured, so the drill can score it. */
const SCENE: MemoryRoomSceneSpec = {
  key: `${HERE.itemId}:primary`,
  assetPath: ROOM.imageLogicalPath,
  grammar: 'v2.0',
  verification: 'authored',
  status: 'verified',
  title: HERE.title,
  roomName: 'The Pantry Run',
  kindLabel: 'Problem room',
  encoding: 'Two arms walk in; the sum meets.',
  characters: [],
  facts: [
    { id: 'setting', slot: 'setting', label: 'Setting', value: 'A pantry' },
    {
      id: 'anchor',
      slot: 'anchor',
      label: 'Anchor',
      value: 'Long arms',
      code: 'Move `l` and `r` inward.',
    },
    { id: 'data', slot: 'data', label: 'Data', value: 'A sorted shelf', code: '`nums`' },
  ],
  hotspots: [
    {
      id: 'door',
      label: 'The pantry',
      x: 20,
      y: 30,
      detail: 'Where the room is.',
      factId: 'setting',
      placement: 'measured',
    },
    {
      id: 'arms',
      label: 'Long arms',
      x: 50,
      y: 50,
      detail: 'Both ends walk in.',
      factId: 'anchor',
      placement: 'measured',
    },
    {
      id: 'shelf',
      label: 'The shelf',
      x: 70,
      y: 40,
      detail: 'Sorted, low to high.',
      factId: 'data',
      placement: 'measured',
    },
  ],
};

const onGo = vi.fn();
const onOpenSweep = vi.fn();
const onOpenHousePanel = vi.fn();
const trainSign = vi.fn();

function PaletteProbe() {
  const actions = usePaletteActions();
  return (
    <ul data-testid="palette">
      {actions.map((action) => (
        <li key={action.id} data-disabled={action.disabled ? 'true' : undefined}>
          {action.label}
        </li>
      ))}
    </ul>
  );
}

function Harness({
  door = HERE,
  scene = SCENE,
  initialFace = 'code',
  focusSimilarItem: initialFocusItem = null,
  train = true,
  children,
}: Readonly<{
  door?: MemoryRoomDoor;
  scene?: MemoryRoomSceneSpec;
  initialFace?: ConsoleFace;
  focusSimilarItem?: string | null;
  /** False = the workspace's `memory_language` flag is off: no trainSign. */
  train?: boolean;
  children?: ReactNode;
}>) {
  const [face, setFaceState] = useState<ConsoleFace>(initialFace);
  const [laneFocus, setLaneFocus] = useState<SignLane | null>(null);
  const [pairsOpen, setPairsOpen] = useState(false);
  const [revealTick, setRevealTick] = useState(0);
  const [focusSimilarItem, setFocusSimilarItem] = useState(initialFocusItem);

  const setFace = useCallback<RoomConsoleValue['setFace']>((next, options) => {
    setFaceState(next);
    if (options?.reveal) setRevealTick((tick) => tick + 1);
  }, []);
  const value = useMemo<RoomConsoleValue>(
    () => ({
      door,
      payload: null,
      payloadLoading: false,
      face,
      setFace,
      laneFocus,
      setLaneFocus,
      trainSign: train ? trainSign : null,
      pairsOpen,
      openPairs: () => {
        setFace('similar');
        setPairsOpen(true);
      },
      closePairs: () => setPairsOpen(false),
    }),
    [door, face, laneFocus, pairsOpen, setFace, train],
  );
  const stripLead = useCallback((fact: MemoryRoomSceneFact) => <SignGlyph fact={fact} />, []);
  const slots = useMemo<MemoryRoomStudySlots>(
    () => ({
      immersiveVariant: 'console',
      immersiveSlot: <HoloDecode />,
      helpExtras: PAGE_KEY_ROWS,
      helpFooter: <LetterKeysToggle />,
      stripLead,
    }),
    [stripLead],
  );
  const focusCodeFace = useCallback(() => setFace('code'), [setFace]);
  const clearFocusItem = useCallback(() => setFocusSimilarItem(null), []);

  const [runtime] = useState(() => {
    const rt = createTestRuntime();
    setLiveCatalog(staticCatalog, 'static', rt);
    return rt;
  });

  return (
    <RuntimeProvider runtime={runtime}>
      <RoomConsoleContext.Provider value={value}>
        <MemoryRoomStudySlotsContext.Provider value={slots}>
          <MemoryRoomHost
            subject={{
              itemId: door.itemId,
              title: door.title,
              turn: 'The sum meets in the middle.',
            }}
            rooms={[ROOM]}
            room={ROOM}
            roomIndex={0}
            scene={scene}
            controls={PAGE_STUDY_CONTROLS}
            defaultCodeOpen
            onFocusSolution={focusCodeFace}
            leadingTabs={NO_LEADING_TABS}
            omitTabIds={DOSSIER_OMIT_TAB_IDS}
          >
            <section className="mroom-page__study" aria-labelledby="mroom-stage-heading">
              <h2 className="sr-only" id="mroom-stage-heading">
                This room
              </h2>
              <RoomConsole
                door={door}
                walk={WALK}
                turn="The sum meets in the middle."
                onGo={onGo}
                onOpenSweep={onOpenSweep}
                blitzDisabled={false}
                onOpenHousePanel={onOpenHousePanel}
                revealTick={revealTick}
                focusSimilarItem={focusSimilarItem}
                onFocusedSimilarItem={clearFocusItem}
              />
            </section>
            {children}
          </MemoryRoomHost>
        </MemoryRoomStudySlotsContext.Provider>
      </RoomConsoleContext.Provider>
    </RuntimeProvider>
  );
}

const consoleRoot = () => document.querySelector<HTMLElement>('.mroom-console')!;
const tabs = () =>
  within(screen.getByRole('tablist', { name: 'Room console' })).getAllByRole('tab');
const selectedFace = () =>
  tabs()
    .find((tab) => tab.getAttribute('aria-selected') === 'true')
    ?.textContent?.replace(/[A-Z]$/, '');
const trainToggle = () => document.querySelector<HTMLButtonElement>('.mroom-dock__train')!;
const trainPanel = () => document.getElementById('mroom-train')!;
const press = (key: string) =>
  fireEvent.keyDown(document.activeElement ?? document.body, { key, bubbles: true });
const firstRecallQuestion = () =>
  document.querySelector<HTMLButtonElement>(
    '#mroom-console-panel-dossier .mroom-rail__questions button:not(:disabled)',
  );

let runtime: AppRuntime;
beforeEach(() => {
  runtime = createTestRuntime();
  similar.list = [{ itemId: KIN.itemId, relation: 'pattern', relationLabel: 'Same pattern' }];
  setLiveCatalog(staticCatalog, 'static', runtime);
  vi.stubGlobal('IntersectionObserver', undefined);
  writeLetterKeysPref(createTestRuntime(), true);
  onGo.mockClear();
  onOpenSweep.mockClear();
  onOpenHousePanel.mockClear();
  trainSign.mockClear();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  localStorage.clear();
});

describe('RoomConsole', () => {
  it('is one study surface, with no main landmark and both tour anchors on it', () => {
    render(<Harness />);
    expect(document.querySelector('main')).toBeNull();
    expect(consoleRoot().hasAttribute('data-memory-room-study')).toBe(true);
    expect(consoleRoot().getAttribute('data-face')).toBe('code');
    expect(document.querySelector('[data-tour="rooms.stage"]')?.className).toBe(
      'mroom-console__stage',
    );
    expect(document.querySelector('[data-tour="rooms.key"]')?.classList).toContain('mroom-sigrib');
    expect(consoleRoot().querySelector('.mroom-console__viewport .mroom-plate')).toBeTruthy();
    expect(
      consoleRoot().querySelector(
        '.mroom-console__plaque .mroom-page__caption--plaque .mroom-page__turn',
      )?.textContent,
    ).toBe('The sum meets in the middle.');
    expect(consoleRoot().querySelector('.mroom-console__plaque h1')).toBeNull();
  });

  it('mounts faces when visited and preserves them under one tablist', () => {
    render(<Harness />);
    expect(tabs().map((tab) => tab.textContent?.replace(/[A-Z]$/, ''))).toEqual([
      'Code',
      'Depth',
      'Spatial',
      'Similar',
      'Dossier',
    ]);
    expect(selectedFace()).toBe('Code');
    const panels = screen.getAllByRole('tabpanel', { hidden: true });
    const faces = panels.filter((panel) => panel.classList.contains('mroom-console__face'));
    expect(faces.map((panel) => panel.id)).toEqual([
      'mroom-console-panel-code',
      'mroom-console-panel-depth',
      'mroom-console-panel-spatial',
      'mroom-console-panel-similar',
      'mroom-console-panel-dossier',
    ]);
    for (const panel of faces) {
      const active = panel.id === 'mroom-console-panel-code';
      expect(panel.hasAttribute('inert')).toBe(!active);
      expect(panel.getAttribute('aria-hidden')).toBe(active ? null : 'true');
      expect(
        document.getElementById(panel.getAttribute('aria-labelledby')!)?.getAttribute('role'),
      ).toBe('tab');
    }
    const spatial = document.getElementById('mroom-console-panel-spatial')!;
    const dossier = document.getElementById('mroom-console-panel-dossier')!;
    expect(spatial.childElementCount).toBe(0);
    expect(dossier.childElementCount).toBe(0);
    fireEvent.click(tabs()[2]!);
    expect(within(spatial).getByRole('region', { name: 'The room, decoded' })).toBeTruthy();
    fireEvent.click(tabs()[0]!);
    expect(
      within(spatial).getByRole('region', { name: 'The room, decoded', hidden: true }),
    ).toBeTruthy();
    // Similar reads a large index only after its first visit, then stays.
    fireEvent.click(tabs()[3]!);
    fireEvent.click(tabs()[0]!);
    expect(
      document.querySelector(
        '#mroom-console-panel-similar .mroom-similar__row[data-item-id="three-sum-core"]',
      ),
    ).toBeTruthy();
  });

  it('roves the face tabs with the arrows and selects as it goes', () => {
    render(<Harness />);
    const [code, depth] = tabs();
    act(() => code!.focus());
    fireEvent.keyDown(code!, { key: 'ArrowRight' });
    expect(selectedFace()).toBe('Depth');
    expect(document.activeElement).toBe(depth);
    expect(document.getElementById('mroom-console-panel-depth')!.hasAttribute('inert')).toBe(false);
    expect(document.getElementById('mroom-console-panel-code')!.hasAttribute('inert')).toBe(true);
  });

  it('docks Plate and Train under Room modes without duplicating panel tabs, with More menu in plaque', () => {
    render(<Harness />);
    const dock = screen.getByRole('group', { name: 'Room modes' });
    const plate = within(dock).getByRole('group', { name: 'Plate' });
    expect(within(plate).getByRole('button', { name: 'Annotations' })).toBeTruthy();
    expect(within(plate).getByRole('button', { name: 'Full plate' })).toBeTruthy();
    expect(document.querySelectorAll('[data-memory-room-immersive-toggle]')).toHaveLength(1);
    expect(within(dock).queryByRole('group', { name: 'Decode' })).toBeNull();
    expect(screen.getAllByRole('button', { name: 'More room tools' })).toHaveLength(1);
  });

  it('keeps the Train fold shut until asked, and open while a walk runs', () => {
    render(<Harness />);
    expect(trainToggle().getAttribute('aria-expanded')).toBe('false');
    expect(trainPanel().hidden).toBe(true);

    press('w');
    expect(trainToggle().getAttribute('aria-expanded')).toBe('true');
    expect(trainPanel().hidden).toBe(false);
    expect(trainToggle().textContent).toContain('Walking 1/3');
    expect(screen.getByRole('group', { name: 'Practice' })).toBe(trainPanel());

    press('Escape');
    expect(trainPanel().hidden).toBe(true);
    expect(trainToggle().textContent).toContain('Train');

    fireEvent.click(trainToggle());
    expect(trainPanel().hidden).toBe(false);
    const practice = within(trainPanel()).getByRole('group', { name: 'Practice controls' });
    for (const name of ['Walk', 'Read the room aloud', 'Place the dots', 'Recall']) {
      expect(within(practice).getByRole('button', { name })).toBeTruthy();
    }
    fireEvent.click(within(trainPanel()).getByRole('button', { name: 'Blitz sweep' }));
    expect(onOpenSweep).toHaveBeenCalledTimes(1);
    expect(
      within(trainPanel())
        .getByRole('button', { name: 'Blitz sweep' })
        .hasAttribute('data-blitz-toggle'),
    ).toBe(false);
  });

  it('holds the fold open through the dots drill and keeps its toggle to return to', () => {
    render(<Harness />);
    press('d');
    expect(trainPanel().hidden).toBe(false);
    expect(trainToggle().getAttribute('aria-disabled')).toBe('true');

    press('Escape');
    const toggle = document.querySelector<HTMLButtonElement>('[data-memory-room-dots-toggle]');
    expect(toggle).toBeTruthy();
    expect(toggle!.closest('#mroom-train')?.hasAttribute('hidden')).toBe(false);
    expect(toggle!.getAttribute('aria-label')).toBe('Place the dots');
  });

  it('writes the scene state onto the console root on first mount', () => {
    render(<Harness />);
    expect(consoleRoot().getAttribute('data-mode')).toBe('study');
    expect(consoleRoot().getAttribute('data-sealed')).toBe('false');
  });

  it('turns to the Dossier for recall and back to the face it left', () => {
    render(<Harness initialFace="similar" />);
    expect(selectedFace()).toBe('Similar');
    press('r');
    expect(selectedFace()).toBe('Dossier');
    expect(consoleRoot().getAttribute('data-mode')).toBe('recall');
    const dossier = document.getElementById('mroom-console-panel-dossier')!;
    expect(dossier.hasAttribute('inert')).toBe(false);
    expect(within(dossier).getByText(/The plate is covered/)).toBeTruthy();
    // The Train fold is held open, and its sign trainer refuses while every sign is an answer.
    expect(trainPanel().hidden).toBe(false);
    expect(
      (within(trainPanel()).getByRole('button', { name: 'Train these signs' }) as HTMLButtonElement)
        .disabled,
    ).toBe(true);

    press('r');
    expect(selectedFace()).toBe('Similar');
    expect(consoleRoot().getAttribute('data-mode')).toBe('study');
  });

  it('lifts focus to the first prompt once the Dossier it turned to is live', () => {
    render(<Harness />);
    const tile = document.querySelector<HTMLElement>(
      '.mroom-sigrib [role="option"][tabindex="0"]',
    )!;
    act(() => tile.focus());
    expect(document.activeElement).toBe(tile);
    press('r');
    expect(selectedFace()).toBe('Dossier');
    expect(firstRecallQuestion()).toBeTruthy();
    expect(document.activeElement).toBe(firstRecallQuestion());
  });

  it("hands focus to the restored face's tab when the Dossier's own button ends recall", () => {
    render(<Harness />);
    press('r');
    const back = within(document.getElementById('mroom-console-panel-dossier')!).getByRole(
      'button',
      { name: 'Return to study' },
    );
    act(() => back.focus());
    fireEvent.click(back);
    expect(consoleRoot().getAttribute('data-mode')).toBe('study');
    expect(selectedFace()).toBe('Code');
    expect(document.activeElement?.id).toBe('mroom-console-tab-code');
  });

  it('moves focus stranded in a leaving face to the new face tab', () => {
    render(<Harness initialFace="similar" />);
    const open = document.querySelector<HTMLElement>(
      '.mroom-similar__row[data-item-id="three-sum-core"] .mroom-similar__open',
    )!;
    act(() => open.focus());
    press('l');
    expect(selectedFace()).toBe('Spatial');
    expect(document.activeElement?.id).toBe('mroom-console-tab-spatial');
    // Focus outside the faces is left where it is.
    fireEvent.click(tabs()[0]!);
    expect(selectedFace()).toBe('Code');
    expect(document.activeElement?.id).toBe('mroom-console-tab-spatial');
  });

  it('keeps pairs shut while recalling: both panes would show the painting', () => {
    render(
      <Harness>
        <PaletteProbe />
      </Harness>,
    );
    press('r');
    const pairs = within(trainPanel()).getByRole('button', { name: 'Drill pairs' });
    expect((pairs as HTMLButtonElement).disabled).toBe(true);
    expect(
      [...document.querySelectorAll('[data-testid="palette"] li')]
        .find((item) => item.textContent === 'Drill confusable pairs')
        ?.getAttribute('data-disabled'),
    ).toBe('true');

    fireEvent.click(tabs()[3]!);
    const similarFace = document.getElementById('mroom-console-panel-similar')!;
    fireEvent.click(within(similarFace).getByRole('button', { name: 'Drill pairs' }));
    expect(document.getElementById('mroom-pairs-sheet')).toBeNull();

    press('r');
    fireEvent.click(within(similarFace).getByRole('button', { name: 'Drill pairs' }));
    expect(document.getElementById('mroom-pairs-sheet')).toBeTruthy();
  });

  it('covers the open room plate and signs while Drill pairs is open, then restores them on close', () => {
    render(<Harness />);
    const viewport = document.querySelector<HTMLElement>('.mroom-console__viewport')!;

    // Before drilling pairs, the open room painting is visible on the stage.
    expect(viewport.querySelector('img')).toBeTruthy();
    expect(consoleRoot().getAttribute('data-pairs')).toBeNull();

    fireEvent.click(trainToggle());
    fireEvent.click(within(trainPanel()).getByRole('button', { name: 'Drill pairs' }));

    expect(document.getElementById('mroom-pairs-sheet')).toBeTruthy();
    expect(consoleRoot().getAttribute('data-pairs')).toBe('open');
    expect(viewport.querySelector('img')).toBeNull();
    expect(within(viewport).getByText('Plate covered while drilling pairs')).toBeTruthy();
    expect(screen.getByText('Drilling pairs — the plate is covered')).toBeTruthy();
    expect(screen.getByText('Signs are hidden while drilling pairs.')).toBeTruthy();

    fireEvent.click(
      within(document.getElementById('mroom-pairs-sheet')!).getByRole('button', { name: 'Close' }),
    );

    expect(document.getElementById('mroom-pairs-sheet')).toBeNull();
    expect(consoleRoot().getAttribute('data-pairs')).toBeNull();
    expect(viewport.querySelector('img')).toBeTruthy();
  });

  it('builds the Dossier from the rail as Recall, Notes and About', () => {
    render(<Harness initialFace="dossier" />);
    const dossier = document.getElementById('mroom-console-panel-dossier')!;
    const railTabs = within(within(dossier).getByRole('tablist')).getAllByRole('tab');
    expect(railTabs.map((tab) => tab.getAttribute('aria-label'))).toEqual([
      'Recall',
      'Notes',
      'About',
    ]);
  });

  it('keeps secondary launches inside the compact More menu in Room tools beside the turn', async () => {
    render(<Harness />);
    const tools = screen.getByRole('group', { name: 'Room tools' });
    expect(tools.closest('.mroom-console__plaque')).toBeTruthy();
    fireEvent.click(within(tools).getByRole('button', { name: 'More room tools' }));
    expect(await within(tools).findByRole('button', { name: 'Show animation' })).toBeTruthy();
  });

  it('opens the cheat sheet with the page rows and the letter-keys switch', () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'More room tools' }));
    fireEvent.click(screen.getByRole('menuitem', { name: /Keyboard shortcuts/ }));
    const sheet = screen.getByRole('dialog', { name: /Keyboard/ });
    expect(within(sheet).getByRole('heading', { name: 'This page' })).toBeTruthy();
    expect(within(sheet).getByText('Spatial — the room, decoded')).toBeTruthy();
    expect(
      within(sheet).getByRole('checkbox', { name: 'Single-letter keys for this page (E, L, S)' }),
    ).toBeTruthy();
  });

  it('answers L and S with Spatial and Similar', () => {
    render(<Harness />);
    press('l');
    expect(selectedFace()).toBe('Spatial');
    press('s');
    expect(selectedFace()).toBe('Similar');
    press('c');
    expect(selectedFace()).toBe('Code');
  });

  it('writes the lane spotlight only while studying an unsealed plate', () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Spotlight the Act lane' }));
    expect(consoleRoot().getAttribute('data-lane-focus')).toBe('act');
    expect(consoleRoot().getAttribute('data-sealed')).toBe('false');

    press('d');
    expect(consoleRoot().getAttribute('data-sealed')).toBe('true');
    expect(consoleRoot().hasAttribute('data-lane-focus')).toBe(false);
    press('Escape');
    expect(consoleRoot().getAttribute('data-lane-focus')).toBe('act');

    press('r');
    expect(consoleRoot().hasAttribute('data-lane-focus')).toBe(false);
  });

  it('writes no spotlight in a room with no sign in that lane, and keeps it for one that has', () => {
    const { rerender } = render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Spotlight the Act lane' }));
    expect(consoleRoot().getAttribute('data-lane-focus')).toBe('act');

    const actless: MemoryRoomSceneSpec = {
      ...SCENE,
      facts: SCENE.facts.filter((fact) => fact.slot !== 'anchor'),
      hotspots: SCENE.hotspots.filter((hotspot) => hotspot.factId !== 'anchor'),
    };
    rerender(<Harness scene={actless} />);
    expect(screen.queryByRole('button', { name: 'Spotlight the Act lane' })).toBeNull();
    expect(consoleRoot().hasAttribute('data-lane-focus')).toBe(false);

    rerender(<Harness />);
    expect(consoleRoot().getAttribute('data-lane-focus')).toBe('act');
  });

  it('beams to the lens on Spatial and to the code on Code, never from Similar', () => {
    render(<Harness initialFace="spatial" />);
    press('2');
    expect(consoleRoot().querySelector(':scope > svg.mroom-beam')).toBeTruthy();
    fireEvent.click(tabs()[3]!);
    expect(consoleRoot().querySelector('svg.mroom-beam')).toBeNull();
  });

  it('hands focus back to the compared row when a comparison closes onto Similar', () => {
    render(<Harness initialFace="similar" focusSimilarItem={KIN.itemId} />);
    expect(document.activeElement).toBe(
      document.querySelector(
        '.mroom-similar__row[data-item-id="three-sum-core"] .mroom-similar__open',
      ),
    );
  });

  it('falls back to the Similar tab when the compared row is gone', () => {
    render(<Harness initialFace="similar" focusSimilarItem="no-such-room" />);
    expect(document.activeElement?.id).toBe('mroom-console-tab-similar');
  });

  it('routes a similar row to the hash: open, compare rooms, compare code', () => {
    render(<Harness initialFace="similar" />);
    const row = document.querySelector<HTMLElement>(
      '.mroom-similar__row[data-item-id="three-sum-core"]',
    )!;
    fireEvent.click(row.querySelector('.mroom-similar__open')!);
    fireEvent.click(within(row).getByRole('button', { name: 'Compare this room with Three sum' }));
    fireEvent.click(
      within(row).getByRole('button', { name: 'Compare this solution with Three sum' }),
    );
    expect(onGo.mock.calls).toEqual([
      [{ problemId: KIN.itemId, compareId: undefined, view: 'room' }],
      [{ compareId: KIN.itemId, view: 'room' }],
      [{ compareId: KIN.itemId, view: 'code' }],
    ]);
  });

  it('reveals a decoded sign immediately when the panel sits under the plate', () => {
    const scroll = vi.fn();
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      value: scroll,
    });
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: HTMLElement,
    ) {
      const stacked = this.classList.contains('mroom-console__panel')
        ? { top: 900, bottom: 1500 }
        : this.classList.contains('mroom-console__stage')
          ? { top: 0, bottom: 880 }
          : { top: 0, bottom: 0 };
      return { ...stacked, left: 0, right: 0, width: 0, height: 0, x: 0, y: 0 } as DOMRect;
    });
    render(<Harness />);
    expect(scroll).not.toHaveBeenCalled();
    press('1');
    fireEvent.click(screen.getByRole('button', { name: /^Decode/ }));
    expect(scroll).toHaveBeenCalledTimes(1);
    expect(scroll.mock.contexts[0]).toBe(document.querySelector('.mroom-console__panel'));
    expect(scroll.mock.calls[0]?.[0]).toMatchObject({ block: 'start', behavior: 'auto' });
    // A tab beside the faces is already in view: no reveal.
    fireEvent.click(tabs()[0]!);
    fireEvent.click(tabs()[1]!);
    expect(scroll).toHaveBeenCalledTimes(1);
    delete (HTMLElement.prototype as { scrollIntoView?: unknown }).scrollIntoView;
  });

  it('stays mounted across doors, keeping its face', () => {
    const { rerender } = render(<Harness initialFace="spatial" />);
    const root = consoleRoot();
    rerender(<Harness initialFace="spatial" door={NEXT} />);
    expect(consoleRoot()).toBe(root);
    expect(selectedFace()).toBe('Spatial');
  });

  it("lists the console's palette actions while mounted, and only then", () => {
    const { unmount } = render(
      <Harness>
        <PaletteProbe />
      </Harness>,
    );
    const listed = () =>
      [...document.querySelectorAll('[data-testid="palette"] li')].map((item) => item.textContent);
    expect(listed()).toEqual([
      'Open the house map',
      "Plan tonight's walk",
      'Your record',
      'Show the room in depth',
      'Show Spatial',
      'Show code',
      'Show similar rooms',
      'Drill confusable pairs',
      "Train this room's signs",
      'Keyboard shortcuts',
    ]);
    unmount();
    render(<PaletteProbe />);
    expect(listed()).toEqual([]);
  });

  it('drops every sign trainer, palette and dock, when the host hands no trainSign', () => {
    render(
      <Harness train={false}>
        <PaletteProbe />
      </Harness>,
    );
    const listed = [...document.querySelectorAll('[data-testid="palette"] li')].map(
      (item) => item.textContent,
    );
    expect(listed).not.toContain("Train this room's signs");
    expect(listed).toContain('Drill confusable pairs');
    expect(
      within(trainPanel()).queryByRole('button', { name: 'Train these signs', hidden: true }),
    ).toBeNull();
  });
});
