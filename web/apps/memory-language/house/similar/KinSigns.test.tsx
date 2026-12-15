/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from 'vitest';

// The neighbour's payload is the network call under test: one per row, and
// only when the row is near view on an open face.
const pullMemoryRoom = vi.hoisted(() => vi.fn());
vi.mock('@/platform/api/memoryRoomsApi', () => ({
  pullMemoryRoom,
  clearMemoryRoomCache: vi.fn(),
  memoryRoomCacheAudience: () => 'test:pro',
  subscribeMemoryRoomCacheInvalidation: () => () => undefined,
}));

const art = vi.hoisted(() => ({
  manifest: {
    'beacon/long-arms': {
      thumb: '/assets/memory-language/cipher/beacon/long-arms.webp',
      tile: '/assets/memory-language/cipher/beacon/long-arms-tile.webp',
      sheet: '/assets/memory-language/cipher/beacon/long-arms-sheet.webp',
      alt: 'Long arms',
      sheetWidth: 1376,
      sheetHeight: 768,
    },
  },
}));
vi.mock('@/content/cipherArt', () => ({
  cipherArtSnapshot: () => art.manifest,
  loadCipherArt: () => Promise.resolve(art.manifest),
}));

import type {
  MemoryRoomPayload,
  MemoryRoomReferencedLexicon,
  MemoryRoomSpec,
  MemoryRoomSpecSummary,
} from '@/lib/memory/roomSpec';
import { MemoryRoomSceneProvider } from '../../rooms/house';
import { useMemoryRoomScene } from '../../rooms/houseConsole';
import type { SimilarRoomEntry } from '../SimilarRooms';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { KinSigns } from './KinSigns';
import type { KinshipVerdict } from './roomKinship';

type OnVerdict = (itemId: string, verdict: KinshipVerdict | null) => void;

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

function room(summary: Partial<MemoryRoomSpecSummary> = {}): MemoryRoomPayload {
  const merged = { ...SUMMARY, ...summary };
  return {
    itemId: merged.id,
    spec: {} as MemoryRoomSpec,
    summary: merged,
    referencedLexicon: LEXICON,
  };
}

const CURRENT = room();
/** Same anchor, setting and kit; only the cast differs. A §13 collision. */
const BLURRING = room({ id: 'three-sum-core', cast: ['ness', 'bruno'] });

const DOOR: MemoryRoomDoor = {
  itemId: 'three-sum-core',
  pluginId: undefined,
  title: 'Three sum',
  difficulty: 'Medium',
  courseId: 'arrays',
  courseTitle: 'Arrays',
  topicId: 'searching',
  topicTitle: 'Searching',
  ordinal: 2,
  roomKey: 'three-sum-core',
};

const ENTRY: SimilarRoomEntry = {
  door: DOOR,
  label: 'Same pattern',
  relation: 'pattern',
  lock: { locked: false, unlock: undefined, ariaSuffix: '' },
};

class FakeObserver {
  static instances: FakeObserver[] = [];
  readonly targets: Element[] = [];
  constructor(
    readonly callback: IntersectionObserverCallback,
    readonly options: IntersectionObserverInit = {},
  ) {
    FakeObserver.instances.push(this);
  }
  observe(target: Element) {
    this.targets.push(target);
  }
  unobserve() {}
  disconnect() {
    this.targets.length = 0;
  }
  takeRecords() {
    return [];
  }
  enter() {
    this.callback(
      this.targets.map((target) => ({
        target,
        isIntersecting: true,
      })) as IntersectionObserverEntry[],
      this as unknown as IntersectionObserver,
    );
  }
}

function enterView() {
  act(() => {
    for (const observer of FakeObserver.instances) observer.enter();
  });
}

let setMode: ReturnType<typeof useMemoryRoomScene>['setMode'] | null = null;
function ModeHandle() {
  setMode = useMemoryRoomScene().setMode;
  return null;
}

function Scene({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <MemoryRoomSceneProvider spec={null}>
      <ModeHandle />
      {children}
    </MemoryRoomSceneProvider>
  );
}

function renderKin({
  enabled = true,
  current = CURRENT,
  onVerdict = vi.fn<OnVerdict>(),
}: Partial<{
  enabled: boolean;
  current: MemoryRoomPayload | null;
  onVerdict: Mock<OnVerdict>;
}> = {}) {
  const view = render(
    <Scene>
      <KinSigns entry={ENTRY} current={current} enabled={enabled} onVerdict={onVerdict} />
    </Scene>,
  );
  const rerender = (next: Partial<{ enabled: boolean; current: MemoryRoomPayload | null }>) =>
    view.rerender(
      <Scene>
        <KinSigns
          entry={ENTRY}
          current={next.current === undefined ? current : next.current}
          enabled={next.enabled ?? enabled}
          onVerdict={onVerdict}
        />
      </Scene>,
    );
  return { ...view, onVerdict, rerender };
}

beforeEach(() => {
  FakeObserver.instances = [];
  vi.stubGlobal('IntersectionObserver', FakeObserver);
  pullMemoryRoom.mockReset().mockImplementation(async () => ({
    ok: true,
    status: 200,
    data: BLURRING,
  }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  setMode = null;
});

describe('KinSigns', () => {
  it('asks for the neighbour once, and only once the row comes near view', async () => {
    const { rerender } = renderKin();

    expect(pullMemoryRoom).not.toHaveBeenCalled();
    expect(FakeObserver.instances.at(-1)?.options.rootMargin).toBe('200px');

    enterView();
    await screen.findByText('Shares 4 signs');
    rerender({});
    enterView();

    expect(pullMemoryRoom).toHaveBeenCalledTimes(1);
    expect(pullMemoryRoom.mock.calls[0]?.[0]).toBe('three-sum-core');
  });

  it('fetches nothing while the face is not up', async () => {
    const { rerender } = renderKin({ enabled: false });
    enterView();
    await Promise.resolve();
    expect(pullMemoryRoom).not.toHaveBeenCalled();

    rerender({ enabled: true });
    await screen.findByText('Shares 4 signs');
    expect(pullMemoryRoom).toHaveBeenCalledTimes(1);

    // Hiding the face again keeps what the row already learned.
    rerender({ enabled: false });
    expect(screen.getByText('Shares 4 signs')).toBeTruthy();
    expect(pullMemoryRoom).toHaveBeenCalledTimes(1);
  });

  it('treats a row as in view where IntersectionObserver does not exist', async () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    renderKin();
    await screen.findByText('Shares 4 signs');
    expect(pullMemoryRoom).toHaveBeenCalledTimes(1);
  });

  it('shows the shared signs, what differs, and a collision verdict', async () => {
    const { container, onVerdict } = renderKin();
    enterView();

    await screen.findByText('Shares 4 signs');
    expect(screen.getByText('· differs: starring')).toBeTruthy();
    const verdict = container.querySelector('.mroom-kin__verdict');
    expect(verdict?.getAttribute('data-pass')).toBe('false');
    expect(verdict?.textContent).toBe('May blur in memory');

    const chips = [...container.querySelectorAll('.mroom-kin__sign')];
    expect(chips.map((chip) => chip.getAttribute('data-lane'))).toEqual([
      'door',
      'act',
      'room',
      'room',
    ]);
    // Art where the public cipher has it, a lane mark where it does not.
    const img = chips[1]?.querySelector('img');
    // The chip is 24px: it takes the small tile, not the full thumbnail.
    expect(img?.getAttribute('src')).toBe(
      '/assets/memory-language/cipher/beacon/long-arms-tile.webp',
    );
    expect(img?.getAttribute('alt')).toBe('');
    expect(img?.getAttribute('width')).toBe('24');
    expect(img?.getAttribute('loading')).toBe('lazy');
    expect(chips[0]?.querySelector('.mroom-kin__glyph')).toBeTruthy();

    await waitFor(() =>
      expect(onVerdict).toHaveBeenCalledWith(
        'three-sum-core',
        expect.objectContaining({ passes: false, sharesAnchor: true, corpusDifferences: 1 }),
      ),
    );
  });

  it("shows the lane glyph when a shared sign's tile fails to load", async () => {
    const { container } = renderKin();
    enterView();

    await screen.findByText('Shares 4 signs');
    const chip = [...container.querySelectorAll('.mroom-kin__sign')][1]!;
    fireEvent.error(chip.querySelector('img')!);

    expect(chip.querySelector('img')).toBeNull();
    expect(chip.querySelector('.mroom-kin__glyph')).toBeTruthy();
    expect(chip.textContent).toContain('Long arms');
  });

  it('calls a pair that differs enough distinct', async () => {
    pullMemoryRoom.mockImplementation(async () => ({
      ok: true,
      status: 200,
      data: room({
        id: 'three-sum-core',
        beacon: 'too-hot-too-cold',
        kit: 'too-hot-too-cold',
        cast: ['bruno'],
        climbKey: 'O(log n)',
        register: 'quiet suspense',
      }),
    }));
    const { container, onVerdict } = renderKin();
    enterView();

    await screen.findByText('Shares 1 sign');
    expect(container.querySelector('.mroom-kin__verdict')?.getAttribute('data-pass')).toBe('true');
    expect(screen.getByText('Distinct in memory')).toBeTruthy();
    expect(screen.getByText('· differs: anchor, scene kit, starring +2')).toBeTruthy();
    await waitFor(() =>
      expect(onVerdict).toHaveBeenCalledWith(
        'three-sum-core',
        expect.objectContaining({ passes: true }),
      ),
    );
  });

  it('renders nothing in recall, where a shared sign would name this room', async () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    const { container } = renderKin();
    await screen.findByText('Shares 4 signs');

    act(() => setMode?.('recall'));
    expect(container.textContent).toBe('');
    expect(container.querySelector('.mroom-kin__sign, .mroom-kin__verdict')).toBeNull();

    act(() => setMode?.('study'));
    expect(screen.getByText('Shares 4 signs')).toBeTruthy();
  });

  it('still settles its verdict when the row first comes into view during recall', async () => {
    const { container, onVerdict } = renderKin();
    act(() => setMode?.('recall'));
    enterView();

    await waitFor(() =>
      expect(onVerdict).toHaveBeenCalledWith(
        'three-sum-core',
        expect.objectContaining({ passes: false }),
      ),
    );
    expect(pullMemoryRoom).toHaveBeenCalledTimes(1);
    expect(container.textContent).toBe('');
  });

  it('fails soft on a refused neighbour and reports no verdict', async () => {
    pullMemoryRoom.mockImplementation(async () => ({
      ok: false,
      status: 403,
      error: 'upgrade required',
    }));
    const { container, onVerdict } = renderKin();
    enterView();

    await waitFor(() => expect(onVerdict).toHaveBeenCalledWith('three-sum-core', null));
    expect(container.querySelector('.mroom-kin__sign')).toBeNull();
    expect(container.querySelector('.mroom-kin__verdict')).toBeNull();
    expect(screen.queryByText('Reading signs…')).toBeNull();
  });

  it('withdraws its verdict when the row goes away', async () => {
    const { onVerdict, unmount } = renderKin();
    enterView();
    await waitFor(() =>
      expect(onVerdict).toHaveBeenCalledWith('three-sum-core', expect.anything()),
    );

    onVerdict.mockClear();
    unmount();
    expect(onVerdict).toHaveBeenCalledWith('three-sum-core', null);
  });
});
