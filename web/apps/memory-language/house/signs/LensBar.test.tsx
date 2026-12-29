/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { MEMORY_ROOM_LEXICON } from '@/content/_generated/memoryRoomLexicon';
import { loadMemoryRoomSpec, memoryRoomSpecSummary } from '@/content/memoryRoomSpecs';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import { memoryRoomSceneSpecFromRoomSpec } from '@/surfaces/learning/learn/memory-room/decoder/specDecode';
import type { MemoryRoomSceneSpec } from '../../rooms/houseConsole';
import type { ProblemMemoryRoom } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import {
  MemoryRoomStudyContext,
  useMemoryRoomStudy,
} from '../../rooms/study/MemoryRoomStudyContext';
import { MemoryRoomStudyPlate } from '../../rooms/study/MemoryRoomStudyPlate';
import { MemoryRoomStudyProvider } from '../../rooms/study/MemoryRoomStudyProvider';
import { RoomConsoleContext, type RoomConsoleValue } from '../console/consoleContext';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { LensBar } from './LensBar';
import { SignRibbon } from './SignRibbon';

const ROOM_ID = 'two-sum-sorted';

const SOLUTION = [
  'func twoSum(numbers []int, target int) []int {',
  '\tl, r := 0, len(numbers)-1',
  '\tfor l < r {',
  '\t\tsum := numbers[l] + numbers[r]',
  '\t\tif sum == target {',
  '\t\t\treturn []int{l + 1, r + 1}',
  '\t\t}',
  '\t}',
  '\treturn nil',
  '}',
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
              variants: [{ lang: 'go', text: SOLUTION }],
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
  name: 'The Pantry Run',
  variant: null,
  blurb: 'Two arms walk in.',
  imageLogicalPath: `memory-scenes/problems/${ROOM_ID}.webp`,
  imageAssetKey: `${ROOM_ID}-v1`,
  imageWidth: 1536,
  imageHeight: 1024,
  imageUrl: `/${ROOM_ID}.webp`,
  gifUrl: null,
  videoUrl: null,
};

let payload: MemoryRoomPayload;
let scene: MemoryRoomSceneSpec;
const setFace = vi.fn();
const revealLine = vi.fn();
const focusSolution = vi.fn();
const setCodeOpen = vi.fn();

beforeAll(async () => {
  const spec = (await loadMemoryRoomSpec(ROOM_ID))!;
  payload = {
    itemId: ROOM_ID,
    spec,
    summary: memoryRoomSpecSummary(ROOM_ID)!,
    referencedLexicon: MEMORY_ROOM_LEXICON,
  };
  const derived = memoryRoomSceneSpecFromRoomSpec(
    spec,
    {
      key: `${ROOM_ID}:primary`,
      assetPath: ROOM.imageLogicalPath,
      title: 'Two sum II (sorted)',
      roomName: 'The Pantry Run',
      kindLabel: 'Problem room',
      encoding: spec.turn,
    },
    'legacy',
    MEMORY_ROOM_LEXICON,
  );
  // Measured, so the place-the-dots drill can run.
  scene = {
    ...derived,
    hotspots: derived.hotspots.map((hotspot) => ({ ...hotspot, placement: 'measured' })),
  };
});

beforeEach(() => {
  setFace.mockClear();
  revealLine.mockClear();
  focusSolution.mockClear();
  setCodeOpen.mockClear();
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});

function ObservedStudy({ children }: Readonly<{ children: ReactNode }>) {
  const study = useMemoryRoomStudy();
  return (
    <MemoryRoomStudyContext.Provider value={{ ...study, revealLine, focusSolution, setCodeOpen }}>
      {children}
    </MemoryRoomStudyContext.Provider>
  );
}

function renderBar({
  ribbon = false,
  face = 'code',
  pairsOpen = false,
}: Readonly<{ ribbon?: boolean; face?: RoomConsoleValue['face']; pairsOpen?: boolean }> = {}) {
  const value: RoomConsoleValue = {
    door: { itemId: ROOM_ID, title: 'Two sum II (sorted)' } as MemoryRoomDoor,
    payload,
    payloadLoading: false,
    face,
    setFace,
    laneFocus: null,
    setLaneFocus: () => {},
    trainSign: () => {},
    pairsOpen,
    openPairs: () => {},
    closePairs: () => {},
  };
  return render(
    <RoomConsoleContext.Provider value={value}>
      <MemoryRoomStudyProvider
        subject={{ itemId: ROOM_ID, title: 'Two sum II (sorted)' }}
        rooms={[ROOM]}
        room={ROOM}
        roomIndex={0}
        scene={scene}
        withSolution="eager"
        controls={['annotations', 'walk', 'recall', 'dots-drill']}
      >
        <MemoryRoomStudyPlate />
        <ObservedStudy>
          <LensBar />
        </ObservedStudy>
        {ribbon ? <SignRibbon /> : null}
      </MemoryRoomStudyProvider>
    </RoomConsoleContext.Provider>,
  );
}

const bar = () => document.querySelector<HTMLElement>('.mroom-lensbar')!;
const dot = (id: string) =>
  [...document.querySelectorAll<HTMLElement>('.memory-room-photo-stage__hotspot')].find(
    (candidate) => candidate.id.endsWith(`-hotspot-${id}`),
  )!;

describe('LensBar', () => {
  it('invites a point at rest, and never speaks up on its own', () => {
    renderBar();
    expect(bar().dataset.state).toBe('idle');
    expect(bar().textContent).toBe('Point at a sign to decode it · W walks the room');
    expect(bar().hasAttribute('aria-live')).toBe(false);
    expect(bar().querySelector('[aria-live], [role="status"]')).toBeNull();
  });

  it('decodes the pointed-at sign in one line', () => {
    renderBar();
    fireEvent.pointerEnter(dot('anchor'));
    expect(bar().dataset.state).toBe('focused');
    expect(bar().dataset.lane).toBe('act');
    expect(bar().querySelector('.mroom-lensbar__chip')?.textContent).toBe('2Act · Anchor');
    expect(bar().querySelector('.mroom-lensbar__code')?.textContent).toBe('l, r');
    expect(bar().querySelector('.mroom-lensbar__lines')?.textContent).toBe(
      '· 4 lines mention l, r',
    );
    expect(bar().textContent).not.toMatch(/implement/i);
  });

  it('opens the decode on the Spatial face, or the first mention in the code', () => {
    renderBar();
    fireEvent.click(dot('anchor'));
    const decode = screen.getByRole('button', { name: 'Decode' });
    expect(decode.textContent).toBe('Decode ›');
    fireEvent.click(decode);
    expect(setFace).toHaveBeenCalledWith('spatial', { reveal: true });
    fireEvent.click(screen.getByRole('button', { name: 'Show in code' }));
    expect(focusSolution).toHaveBeenCalledTimes(1);
    expect(setCodeOpen).toHaveBeenCalledWith(true);
    expect(revealLine).toHaveBeenCalledWith(1);
  });

  it('hands the keyboard to the strip when Esc takes its sign away', () => {
    renderBar({ ribbon: true });
    fireEvent.click(dot('anchor'));
    const decode = screen.getByRole('button', { name: 'Decode' });
    act(() => decode.focus());
    fireEvent.keyDown(decode, { key: 'Escape', bubbles: true });
    expect(dot('anchor').dataset.pinned).toBe('false');
    expect(document.activeElement).toBe(
      screen.getAllByRole('option').find((option) => option.tabIndex === 0),
    );
  });

  it('keeps the keyboard in the bar when the next sign drops its button', () => {
    renderBar();
    fireEvent.click(dot('anchor'));
    const show = screen.getByRole('button', { name: 'Show in code' });
    act(() => show.focus());
    // The setting carries no line of this solution: its bar has no jump.
    fireEvent.keyDown(show, { key: '1', bubbles: true });
    expect(bar().dataset.mroomSlot).toBe('setting');
    expect(screen.queryByRole('button', { name: 'Show in code' })).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Decode' }));
  });

  it('folds its decode behind a disclosure for narrow screens', () => {
    renderBar();
    fireEvent.click(dot('anchor'));
    const more = screen.getByRole('button', { name: 'Show the decode' });
    expect(more.getAttribute('aria-expanded')).toBe('false');
    expect(document.getElementById(more.getAttribute('aria-controls')!)).not.toBeNull();
    fireEvent.click(more);
    expect(
      screen.getByRole('button', { name: 'Hide the decode' }).getAttribute('aria-expanded'),
    ).toBe('true');
  });

  it('covers itself in recall', () => {
    renderBar();
    fireEvent.click(dot('anchor'));
    fireEvent.keyDown(document, { key: 'r', bubbles: true });
    expect(bar().textContent).toBe('Recall in progress — the plate is covered');
    expect(screen.queryByRole('button', { name: 'Decode' })).toBeNull();
  });

  it('steps aside while the dots are being placed', () => {
    renderBar();
    fireEvent.keyDown(document, { key: 'd', bubbles: true });
    expect(bar().textContent).toBe('Placing the dots — signs return after the drill');
  });

  it('covers itself while drilling pairs on the Similar face', () => {
    renderBar({ face: 'similar', pairsOpen: true, ribbon: true });
    expect(bar().textContent).toBe('Drilling pairs — the plate is covered');
    expect(screen.getByText('Signs are hidden while drilling pairs.')).toBeTruthy();
  });
});
