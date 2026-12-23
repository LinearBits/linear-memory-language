/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { useState, type ReactNode } from 'react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { MEMORY_ROOM_LEXICON } from '@/content/_generated/memoryRoomLexicon';
import { loadMemoryRoomSpec, memoryRoomSpecSummary } from '@/content/memoryRoomSpecs';
import type { MemoryRoomPayload, MemoryRoomSpec } from '@/lib/memory/roomSpec';
import { MemoryRoomSceneProvider } from '../../rooms/decoder/MemoryRoomSceneProvider';
import { memoryRoomSceneSpecFromRoomSpec } from '@/surfaces/learning/learn/memory-room/decoder/specDecode';
import { useMemoryRoomScene, type MemoryRoomSceneSpec } from '../../rooms/houseConsole';
import type { ProblemMemoryRoom } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import {
  MemoryRoomStudyContext,
  useMemoryRoomStudy,
} from '../../rooms/study/MemoryRoomStudyContext';
import { MemoryRoomStudyPlate } from '../../rooms/study/MemoryRoomStudyPlate';
import { MemoryRoomStudyProvider } from '../../rooms/study/MemoryRoomStudyProvider';
import { RoomConsoleContext, type RoomConsoleValue } from '../console/consoleContext';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { DecodeLens } from './DecodeLens';

const ROOM_ID = 'prep-design-stock-price-fluctuation';

// The high-water peg asks for `best = -inf` (`best` itself is too common to
// count), so three lines mention it here, the first on line 4.
const SOLUTION = [
  'class StockPrice:',
  '    def __init__(self):',
  '        self.prices = {}',
  '        self.top = -math.inf',
  '        self.low = math.inf',
  '    def update(self, timestamp, price):',
  '        self.prices[timestamp] = price',
  '    def maximum(self):',
  '        return max(self.prices.values(), default=-math.inf)',
].join('\n');

vi.mock('@/styles/ensureThemeCss', () => ({
  ensureThemeShellCssLoaded: () => Promise.resolve(),
}));

vi.mock('@/platform/api/contentApi', () => ({
  pullContentProblem: () => Promise.resolve(null),
}));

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
              variants: [{ lang: 'python', text: SOLUTION }],
              unavailable: false,
              unreachable: false,
            }
          : null,
        retry: () => {},
      }),
    };
  },
);

const ROOM: ProblemMemoryRoom = {
  id: ROOM_ID,
  kind: 'problem',
  sceneId: 'problem',
  name: 'The Workshop Bench',
  variant: null,
  blurb: 'A machine with a lever lip.',
  imageLogicalPath: `memory-scenes/problems/${ROOM_ID}.webp`,
  imageAssetKey: `${ROOM_ID}-v1`,
  imageWidth: 1536,
  imageHeight: 1024,
  imageUrl: `/${ROOM_ID}.webp`,
  gifUrl: null,
  videoUrl: null,
};

let payload: MemoryRoomPayload;
let derivedScene: MemoryRoomSceneSpec;
let measuredScene: MemoryRoomSceneSpec;

beforeAll(async () => {
  const authored = (await loadMemoryRoomSpec(ROOM_ID))!;
  // Exercise the prop and witness paths even though this authored room is now sparse.
  const spec: MemoryRoomSpec = {
    ...authored,
    anchor: { ...authored.anchor, performers: ['dex'] },
    witness: { human: 'dex', doing: 'watching the price ledger', face: null },
    props: [{ id: 'high-water-peg', where: 'beside the running maximum' }],
  };
  payload = {
    itemId: ROOM_ID,
    spec,
    summary: memoryRoomSpecSummary(ROOM_ID)!,
    referencedLexicon: MEMORY_ROOM_LEXICON,
  };
  derivedScene = memoryRoomSceneSpecFromRoomSpec(
    spec,
    {
      key: `${ROOM_ID}:primary`,
      assetPath: ROOM.imageLogicalPath,
      title: 'Stock price fluctuation',
      roomName: 'The Workshop Bench',
      kindLabel: 'Problem room',
      encoding: spec.turn,
    },
    'legacy',
    MEMORY_ROOM_LEXICON,
  );
  measuredScene = {
    ...derivedScene,
    hotspots: derivedScene.hotspots.map((hotspot) => ({ ...hotspot, placement: 'measured' })),
  };
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});

const spies = {
  revealLine: vi.fn(),
  focusSolution: vi.fn(),
  trainSign: vi.fn(),
};

/** Re-provides the real study context with the code-pane hand-offs observed. */
function ObservedStudy({ children }: Readonly<{ children: ReactNode }>) {
  const study = useMemoryRoomStudy();
  return (
    <MemoryRoomStudyContext.Provider
      value={{ ...study, revealLine: spies.revealLine, focusSolution: spies.focusSolution }}
    >
      {children}
    </MemoryRoomStudyContext.Provider>
  );
}

function renderLens(
  scene: MemoryRoomSceneSpec,
  variant: 'full' | 'compact' = 'full',
  lens: ReactNode = <DecodeLens variant={variant} />,
) {
  const value: RoomConsoleValue = {
    door: { itemId: ROOM_ID, title: 'Stock price fluctuation' } as MemoryRoomDoor,
    payload,
    payloadLoading: false,
    face: 'spatial',
    setFace: () => {},
    laneFocus: null,
    setLaneFocus: () => {},
    trainSign: spies.trainSign,
    pairsOpen: false,
    openPairs: () => {},
    closePairs: () => {},
  };
  return render(
    <RoomConsoleContext.Provider value={value}>
      <MemoryRoomStudyProvider
        subject={{ itemId: ROOM_ID, title: 'Stock price fluctuation' }}
        rooms={[ROOM]}
        room={ROOM}
        roomIndex={0}
        scene={scene}
        withSolution="eager"
        controls={['annotations', 'walk', 'recall', 'dots-drill']}
      >
        <MemoryRoomStudyPlate />
        <ObservedStudy>{lens}</ObservedStudy>
      </MemoryRoomStudyProvider>
    </RoomConsoleContext.Provider>,
  );
}

function PinPeg() {
  const { pinFocus } = useMemoryRoomScene();
  return (
    <button tabIndex={0} type="button" onClick={() => pinFocus({ factId: peg().id })}>
      Pin the peg
    </button>
  );
}

/**
 * Seals the dots under a sign that stays pinned. The drill cannot do this —
 * it clears the pin first, and the lens closes before its own seal is tested.
 */
function SealableLens({ scene }: Readonly<{ scene: MemoryRoomSceneSpec }>) {
  const [sealed, setSealed] = useState(false);
  return (
    <MemoryRoomSceneProvider spec={scene} dotsSealed={sealed}>
      <PinPeg />
      <button tabIndex={0} type="button" onClick={() => setSealed(true)}>
        Seal the dots
      </button>
      <DecodeLens variant="full" />
    </MemoryRoomSceneProvider>
  );
}

function pin(factId: string) {
  const dot = [...document.querySelectorAll<HTMLElement>('.memory-room-photo-stage__hotspot')].find(
    (candidate) => candidate.id.endsWith(`-hotspot-${factId}`),
  );
  if (!dot) throw new Error(`no dot for ${factId}`);
  fireEvent.click(dot);
}

const lens = () => document.querySelector<HTMLElement>('.mroom-lens')!;
const cell = (name: string) => lens().querySelector<HTMLElement>(`[data-cell="${name}"]`);
/** A step's content, without its kicker. */
const said = (name: string) => cell(name)!.querySelector('.mroom-lens__text')!.textContent;
const peg = () => derivedScene.facts.find((fact) => fact.cueId === 'high-water-peg')!;

describe('DecodeLens', () => {
  it('stays closed until a sign is pointed at', () => {
    renderLens(derivedScene);
    expect(document.querySelector('.mroom-lens')).toBeNull();
  });

  it('decodes a pinned prop in four steps, the first one anchoring the beam', () => {
    renderLens(derivedScene);
    pin(peg().id);
    const cells = [...lens().querySelectorAll<HTMLElement>('.mroom-lens__cell')];
    expect(cells.map((item) => item.dataset.cell)).toEqual(['see', 'sign', 'means', 'lines']);
    expect(cells[0]!.hasAttribute('data-decode-anchor')).toBe(true);
    expect(lens().dataset.lane).toBe('data');
    expect(within(cell('sign')!).getByText(/^Prop · /)).toBeTruthy();
    expect(cell('see')!.querySelector('.mroom-loupe img')?.getAttribute('alt')).toBe('');
  });

  it('counts the lines that mention the sign, and never claims more', () => {
    renderLens(derivedScene);
    pin(peg().id);
    expect(said('lines')).toMatch(/^3 lines mention inf in Python/);
    expect(said('lines')).toMatch(/lines? mention/);
    expect(cell('lines')!.querySelectorAll('pre')).toHaveLength(3);
    expect(cell('lines')!.querySelector('pre')!.textContent).toBe('L4self.top = -math.inf');
    expect(lens().textContent).not.toMatch(/implement/i);
  });

  it('jumps to the first mention when asked', () => {
    spies.revealLine.mockClear();
    spies.focusSolution.mockClear();
    renderLens(derivedScene);
    pin(peg().id);
    fireEvent.click(within(lens()).getByRole('button', { name: 'Show in code' }));
    expect(spies.focusSolution).toHaveBeenCalledTimes(1);
    expect(spies.revealLine).toHaveBeenCalledWith(3);
    expect(spies.focusSolution.mock.invocationCallOrder[0]).toBeLessThan(
      spies.revealLine.mock.invocationCallOrder[0]!,
    );
  });

  it('gives the move to the beacon and the human only as a retrieval aid', () => {
    renderLens(derivedScene);
    pin('anchor');
    expect(said('means')).toMatch(/^Designing the object/);
    expect(said('means')).toMatch(
      /Carried by Dex.* — a retrieval aid\. The move belongs to the sign\./,
    );
    expect(said('sign')).toMatch(/Open machine/);
    expect(said('sign')).not.toMatch(/Dex/);
  });

  it('shows a witness as a reaction that carries no code', () => {
    renderLens(derivedScene);
    pin('witness');
    expect(said('means')).toBe('Reacts — carries no code.');
    expect(said('lines')).toBe('Carries no code.');
    expect(lens().textContent).not.toMatch(/Bruno/);
  });

  it('says when a dot is the grammar’s guess', () => {
    renderLens(derivedScene);
    pin('trap');
    expect(said('see')).toMatch(/Position approximate/);
    expect(lens().querySelector('.mroom-lens__placement')?.textContent).toBe('approximate ≈');
    expect(said('means')).toMatch(/^Do not: /);
  });

  it('shows no close-up of the plate while the dots are sealed', () => {
    renderLens(measuredScene, 'full', <SealableLens scene={measuredScene} />);
    fireEvent.click(screen.getByRole('button', { name: 'Pin the peg' }));
    expect(cell('see')).not.toBeNull();
    expect(lens().querySelector('.mroom-loupe')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Seal the dots' }));
    // Still decoding the sign — only what draws where it sits is gone.
    const cells = [...lens().querySelectorAll<HTMLElement>('.mroom-lens__cell')];
    expect(cells.map((item) => item.dataset.cell)).toEqual(['sign', 'means', 'lines']);
    expect(document.querySelector('[data-decode-anchor]')).toBeNull();
    expect(document.querySelector('.mroom-loupe')).toBeNull();
  });

  it('closes when the dot drill starts', () => {
    renderLens(measuredScene);
    pin(peg().id);
    fireEvent.keyDown(document, { key: 'd', bubbles: true });
    expect(document.querySelector('.mroom-dots')).not.toBeNull();
    expect(document.querySelector('.mroom-lens')).toBeNull();
  });

  it('hands the sign to the City Decoder', () => {
    spies.trainSign.mockClear();
    renderLens(derivedScene);
    pin(peg().id);
    fireEvent.click(screen.getByRole('button', { name: 'Train this sign' }));
    expect(spies.trainSign).toHaveBeenCalledWith('prop/high-water-peg');
  });

  it('cannot train a sign the City Decoder has no question for', () => {
    renderLens(derivedScene);
    pin('data');
    const train = screen.getByRole('button', { name: 'Train this sign' }) as HTMLButtonElement;
    expect(train.disabled).toBe(true);
    expect(train.title).toMatch(/no question/);
  });

  it('folds to one card in the full plate', () => {
    renderLens(derivedScene, 'compact');
    pin(peg().id);
    expect(lens().dataset.variant).toBe('compact');
    expect(lens().querySelector('.mroom-lens__chain')).toBeNull();
    expect(lens().querySelector('.mroom-lens__count')?.textContent).toBe('3 lines mention inf');
    expect(lens().querySelector('.mroom-lens__name')?.textContent).toBe(
      'best-so-far / running max or min, updated inside the loop',
    );
  });

  it('is gone in recall', () => {
    renderLens(derivedScene);
    pin(peg().id);
    fireEvent.keyDown(document, { key: 'r', bubbles: true });
    expect(document.querySelector('.mroom-lens')).toBeNull();
  });
});
