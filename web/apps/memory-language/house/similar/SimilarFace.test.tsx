/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { useMemo, useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from 'vitest';

const similar = vi.hoisted(() => ({
  list: [] as { itemId: string; relation: string; relationLabel: string }[],
}));
const useSimilarProblems = vi.hoisted(() => vi.fn());
vi.mock('@/content/similarProblems', () => ({
  similarProblemsFor: () => similar.list,
  useSimilarProblems,
}));

const pullMemoryRoom = vi.hoisted(() => vi.fn());
vi.mock('@/platform/api/memoryRoomsApi', () => ({
  pullMemoryRoom,
  clearMemoryRoomCache: vi.fn(),
  memoryRoomCacheAudience: () => 'test:pro',
  subscribeMemoryRoomCacheInvalidation: () => () => undefined,
}));

vi.mock('@/content/cipherArt', () => ({
  cipherArtSnapshot: () => ({}),
  loadCipherArt: () => Promise.resolve({}),
}));

// The pairs drill assembles two plates from the room API; the face only owes
// it a door and a walk, so its views are supplied here and fetch nothing.
vi.mock('../useMemoryRoomView', () => ({
  useMemoryRoomView: (door: MemoryRoomDoor) => ({
    door,
    rooms: [],
    room: null,
    roomIndex: 0,
    scene: null,
    payload: null,
    payloadLoading: false,
    payloadError: null,
  }),
}));

import { setLiveCatalog } from '@/content/catalogStore';
import { staticCatalog } from '@/content/staticCatalog';
import type { AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import type {
  MemoryRoomPayload,
  MemoryRoomReferencedLexicon,
  MemoryRoomSpec,
  MemoryRoomSpecSummary,
} from '@/lib/memory/roomSpec';
import { MemoryRoomSceneProvider } from '../../rooms/house';
import { RoomConsoleContext, type RoomConsoleValue } from '../console/consoleContext';
import type { EntitledMemoryRoomWalk } from '../useEntitledMemoryRoomWalk';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { SimilarFace } from './SimilarFace';

function doorAt(itemId: string, title: string, ordinal: number): MemoryRoomDoor {
  return {
    itemId,
    pluginId: undefined,
    title,
    difficulty: 'Medium',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'searching',
    topicTitle: 'Searching',
    ordinal,
    roomKey: itemId,
  };
}

const HERE = doorAt('two-sum-sorted', 'Two sum II (sorted)', 1);
const KIN_A = doorAt('three-sum-core', 'Three sum', 2);
const KIN_B = doorAt('container-water', 'Container with most water', 3);
/** In the house but absent from the old free walk. */
const WITHHELD = 'binary-search';

const WALK: EntitledMemoryRoomWalk = {
  ...buildMemoryRoomWalk([HERE, KIN_A, KIN_B]),
  total: 383,
  withheld: 380,
  freeAccountRooms: 3,
  freeAccountDoors: [HERE, KIN_A, KIN_B],
  limit: 'plan',
};

const LEXICON: MemoryRoomReferencedLexicon = {
  version: 'test',
  settings: [{ id: 'pantry-run', name: 'Pantry run', structure: 'Array / list' }],
  beacons: [
    { id: 'long-arms', name: 'Long arms', family: 'pointers', meaning: 'Two ends walk inward.' },
  ],
  props: [],
  characters: [
    { id: 'ness', name: 'Ness', kind: 'human' },
    { id: 'bruno', name: 'Bruno', kind: 'human' },
  ],
};

const SUMMARY: MemoryRoomSpecSummary = {
  id: 'two-sum-sorted',
  shard: 'pantry-run',
  setting: 'pantry-run',
  kit: 'long-arms',
  turn: 'sum too big, right steps in',
  owner: null,
  beacon: 'long-arms',
  performers: ['ness'],
  cast: ['ness'],
  register: 'steady craft',
  intensity: 'subtle',
  climbKey: 'O(n)',
  props: [],
  modifiers: [],
  witness: null,
  hasNull: false,
  hasTrap: true,
  rug: { color: 'green', stripes: 1, difficulty: 'Easy' },
};

function room(summary: Partial<MemoryRoomSpecSummary>): MemoryRoomPayload {
  const merged = { ...SUMMARY, ...summary };
  return {
    itemId: merged.id,
    spec: {} as MemoryRoomSpec,
    summary: merged,
    referencedLexicon: LEXICON,
  };
}

const CURRENT = room({});
const PAYLOADS: Readonly<Record<string, MemoryRoomPayload>> = {
  // Same anchor, setting and kit: §13 says these two blur.
  'three-sum-core': room({ id: 'three-sum-core', cast: ['ness', 'bruno'] }),
  'container-water': room({
    id: 'container-water',
    setting: 'key-cabinet',
    beacon: 'too-hot-too-cold',
    kit: 'too-hot-too-cold',
    cast: ['bruno'],
  }),
};

type Callbacks = Readonly<{
  onOpen: Mock<(itemId: string) => void>;
  onCompareRoom: Mock<(itemId: string) => void>;
  onCompareCode: Mock<(itemId: string) => void>;
}>;

function Harness({ active, callbacks }: Readonly<{ active: boolean; callbacks: Callbacks }>) {
  const [pairsOpen, setPairsOpen] = useState(false);
  const [pairsDecoyId, setPairsDecoyId] = useState<string | null>(null);
  const value = useMemo<RoomConsoleValue>(
    () => ({
      door: HERE,
      payload: CURRENT,
      payloadLoading: false,
      face: 'similar',
      setFace: () => undefined,
      laneFocus: null,
      setLaneFocus: () => undefined,
      trainSign: () => undefined,
      pairsOpen,
      pairsDecoyId,
      openPairs: (decoyId?: string) => {
        setPairsDecoyId(decoyId ?? null);
        setPairsOpen(true);
      },
      closePairs: () => setPairsOpen(false),
    }),
    [pairsDecoyId, pairsOpen],
  );
  return (
    <RoomConsoleContext.Provider value={value}>
      <MemoryRoomSceneProvider spec={null}>
        <SimilarFace active={active} door={HERE} walk={WALK} {...callbacks} />
      </MemoryRoomSceneProvider>
    </RoomConsoleContext.Provider>
  );
}

let runtime: AppRuntime;

function renderFace(active = true) {
  const callbacks: Callbacks = {
    onOpen: vi.fn<(itemId: string) => void>(),
    onCompareRoom: vi.fn<(itemId: string) => void>(),
    onCompareCode: vi.fn<(itemId: string) => void>(),
  };
  const view = render(
    <RuntimeProvider runtime={runtime}>
      <Harness active={active} callbacks={callbacks} />
    </RuntimeProvider>,
  );
  const setActive = (next: boolean) =>
    view.rerender(
      <RuntimeProvider runtime={runtime}>
        <Harness active={next} callbacks={callbacks} />
      </RuntimeProvider>,
    );
  return { ...callbacks, setActive };
}

function rememberedAlike(): HTMLElement {
  const heading = screen.getByRole('heading', { name: /Remembered alike/ });
  return heading.closest('section')!;
}

function row(itemId: string): HTMLElement {
  return document.querySelector<HTMLElement>(`li.mroom-similar__row[data-item-id="${itemId}"]`)!;
}

beforeEach(() => {
  runtime = createTestRuntime();
  similar.list = [
    { itemId: KIN_A.itemId, relation: 'pattern', relationLabel: 'Same pattern' },
    { itemId: KIN_B.itemId, relation: 'technique', relationLabel: 'Same technique' },
    { itemId: WITHHELD, relation: 'family', relationLabel: 'Same family' },
  ];
  useSimilarProblems.mockReset().mockImplementation(() => similar.list);
  setLiveCatalog(staticCatalog, 'static', runtime);
  // Every row is in view; the observer gate has its own suite.
  vi.stubGlobal('IntersectionObserver', undefined);
  pullMemoryRoom
    .mockReset()
    .mockImplementation(async (id: string) =>
      PAYLOADS[id]
        ? { ok: true, status: 200, data: PAYLOADS[id] }
        : { ok: false, status: 404, error: 'memory room not found' },
    );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('SimilarFace', () => {
  it('keeps solved alike and remembered alike apart inside one region', () => {
    renderFace();
    const face = screen.getByRole('region', { name: 'Similar rooms' });
    expect(within(face).getByRole('heading', { name: 'Solved alike' })).toBeTruthy();
    expect(within(face).getByRole('heading', { name: /Remembered alike/ })).toBeTruthy();
    for (const id of [KIN_A.itemId, KIN_B.itemId, WITHHELD]) expect(row(id)).toBeTruthy();
  });

  it('tries every published neighbour even when it was outside the old free walk', async () => {
    renderFace();
    await within(row(KIN_A.itemId)).findByText(/Shares \d+ signs?/);
    await within(row(KIN_B.itemId)).findByText(/Shares \d+ signs?/);

    expect(row(WITHHELD).hasAttribute('data-locked')).toBe(false);
    expect(row(WITHHELD).querySelector('.mroom-kin__signs')).toBeTruthy();
    const asked = pullMemoryRoom.mock.calls.map((call) => call[0]);
    expect(asked).toContain(WITHHELD);
    expect(asked.filter((id) => id === KIN_A.itemId)).toHaveLength(1);
  });

  it('reads nothing, not even the similar index, until the face is first up', async () => {
    const { setActive } = renderFace(false);
    await Promise.resolve();
    expect(useSimilarProblems).not.toHaveBeenCalled();
    expect(pullMemoryRoom).not.toHaveBeenCalled();
    expect(screen.queryByRole('region', { name: 'Similar rooms' })).toBeNull();

    setActive(true);
    const kin = row(KIN_A.itemId);
    await within(kin).findByText(/Shares \d+ signs?/);

    // Once up, it stays mounted: hiding it again keeps the very same rows.
    setActive(false);
    expect(row(KIN_A.itemId)).toBe(kin);
    setActive(true);
    expect(row(KIN_A.itemId)).toBe(kin);
    expect(pullMemoryRoom.mock.calls.filter(([id]) => id === KIN_A.itemId)).toHaveLength(1);
  });

  it('lists the rows that could blur under Remembered alike', async () => {
    const { onCompareRoom } = renderFace();
    const section = rememberedAlike();
    expect(within(section).getByText('Checking the rooms you can open…')).toBeTruthy();

    await within(section).findByText('Among the rooms listed above, these could blur in memory:');
    const collisions = within(section).getAllByRole('listitem');
    expect(collisions.map((item) => item.getAttribute('data-item-id'))).toEqual([KIN_A.itemId]);
    expect(within(collisions[0]!).getByText('Three sum')).toBeTruthy();
    expect(within(section).queryByText('Container with most water')).toBeNull();
    expect(within(section).getByText(/Only rooms you can open are checked/)).toBeTruthy();
    expect(within(section).queryByText('Checking the rooms you can open…')).toBeNull();

    fireEvent.click(within(section).getByRole('button', { name: 'Compare rooms with Three sum' }));
    expect(onCompareRoom).toHaveBeenCalledWith(KIN_A.itemId);

    fireEvent.click(
      within(section).getByRole('button', { name: 'Drill as a pair with Three sum' }),
    );
    expect(await screen.findByRole('dialog', { name: 'Room pairs' })).toBeTruthy();
  });

  it('drills the pair it was asked for, not a random kin', async () => {
    renderFace();
    const section = rememberedAlike();
    await within(section).findByText('Among the rooms listed above, these could blur in memory:');
    // Every random draw would otherwise deal the last kin, Container with most water.
    vi.spyOn(Math, 'random').mockReturnValue(0.99);
    fireEvent.click(
      within(section).getByRole('button', { name: 'Drill as a pair with Three sum' }),
    );
    const sheet = await screen.findByRole('dialog', { name: 'Room pairs' });
    fireEvent.click(await within(sheet).findByRole('radio', { name: 'Room A' }));
    const plates = [...sheet.querySelectorAll('figcaption strong')].map((el) => el.textContent);
    expect(plates.sort()).toEqual(['Three sum', 'Two sum II (sorted)']);
  });

  it('says so when none of the rooms collide', async () => {
    similar.list = [
      { itemId: KIN_B.itemId, relation: 'technique', relationLabel: 'Same technique' },
    ];
    renderFace();
    expect(
      await within(rememberedAlike()).findByText('None of the rooms above collide in memory.'),
    ).toBeTruthy();
  });

  it('opens the pairs drill as a sheet over the face', async () => {
    renderFace();
    fireEvent.click(screen.getByRole('button', { name: 'Drill pairs' }));

    const sheet = await screen.findByRole('dialog', { name: 'Room pairs' });
    expect(sheet.id).toBe('mroom-pairs-sheet');
    expect(sheet.getAttribute('aria-modal')).toBe('true');
    expect(await within(sheet).findByRole('radio', { name: 'Room A' })).toBeTruthy();
    expect(within(sheet).getByRole('radio', { name: 'Room B' })).toBeTruthy();

    fireEvent.click(within(sheet).getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Room pairs' })).toBeNull());
  });

  it('hands every row action back with the neighbour id', () => {
    const { onOpen, onCompareRoom, onCompareCode } = renderFace();
    const kin = row(KIN_A.itemId);

    fireEvent.click(within(kin).getByRole('button', { name: /^Three sum/ }));
    expect(onOpen).toHaveBeenCalledWith(KIN_A.itemId);
    fireEvent.click(within(kin).getByRole('button', { name: 'Compare this room with Three sum' }));
    expect(onCompareRoom).toHaveBeenCalledWith(KIN_A.itemId);
    fireEvent.click(
      within(kin).getByRole('button', { name: 'Compare this solution with Three sum' }),
    );
    expect(onCompareCode).toHaveBeenCalledWith(KIN_A.itemId);
  });
});
