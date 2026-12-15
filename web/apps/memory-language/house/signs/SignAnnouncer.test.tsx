/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { MEMORY_ROOM_LEXICON } from '@/content/_generated/memoryRoomLexicon';
import { loadMemoryRoomSpec, memoryRoomSpecSummary } from '@/content/memoryRoomSpecs';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import { memoryRoomSceneSpecFromRoomSpec } from '@/surfaces/learning/learn/memory-room/decoder/specDecode';
import type { MemoryRoomSceneSpec } from '../../rooms/houseConsole';
import type { ProblemMemoryRoom } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import {
  MemoryRoomStudyActivityContext,
  useMemoryRoomStudyActivity,
} from '../../rooms/study/MemoryRoomStudyContext';
import { MemoryRoomStudyPlate } from '../../rooms/study/MemoryRoomStudyPlate';
import { MemoryRoomStudyProvider } from '../../rooms/study/MemoryRoomStudyProvider';
import { RoomConsoleContext, type RoomConsoleValue } from '../console/consoleContext';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { SignAnnouncer } from './SignAnnouncer';

const ROOM_ID = 'two-sum-sorted';

const SOLUTION = [
  'func twoSum(numbers []int, target int) []int {',
  '\tl, r := 0, len(numbers)-1',
  '\tfor l < r {',
  '\t\tsum := numbers[l] + numbers[r]',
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

beforeAll(async () => {
  const spec = (await loadMemoryRoomSpec(ROOM_ID))!;
  payload = {
    itemId: ROOM_ID,
    spec,
    summary: memoryRoomSpecSummary(ROOM_ID)!,
    referencedLexicon: MEMORY_ROOM_LEXICON,
  };
  scene = memoryRoomSceneSpecFromRoomSpec(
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
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});

/** Holds the read-aloud flag where the test puts it; everything else is the provider's. */
function Narrating({ on, children }: Readonly<{ on: boolean; children: ReactNode }>) {
  const activity = useMemoryRoomStudyActivity();
  return (
    <MemoryRoomStudyActivityContext.Provider value={{ ...activity, narrating: on }}>
      {children}
    </MemoryRoomStudyActivityContext.Provider>
  );
}

function tree(narrating: boolean) {
  const value: RoomConsoleValue = {
    door: { itemId: ROOM_ID, title: 'Two sum II (sorted)' } as MemoryRoomDoor,
    payload,
    payloadLoading: false,
    face: 'code',
    setFace: () => {},
    laneFocus: null,
    setLaneFocus: () => {},
    trainSign: () => {},
    pairsOpen: false,
    openPairs: () => {},
    closePairs: () => {},
  };
  return (
    <RoomConsoleContext.Provider value={value}>
      <MemoryRoomStudyProvider
        subject={{ itemId: ROOM_ID, title: 'Two sum II (sorted)' }}
        rooms={[ROOM]}
        room={ROOM}
        roomIndex={0}
        scene={scene}
        withSolution="eager"
        controls={['annotations', 'walk', 'recall']}
      >
        <MemoryRoomStudyPlate />
        <Narrating on={narrating}>
          <SignAnnouncer />
        </Narrating>
      </MemoryRoomStudyProvider>
    </RoomConsoleContext.Provider>
  );
}

const region = () => document.querySelector<HTMLElement>('p[aria-live="polite"].sr-only')!;
const dot = (id: string) =>
  [...document.querySelectorAll<HTMLElement>('.memory-room-photo-stage__hotspot')].find(
    (candidate) => candidate.id.endsWith(`-hotspot-${id}`),
  )!;

describe('SignAnnouncer', () => {
  it('is the one polite live region, and quiet at rest', () => {
    render(tree(false));
    expect(document.querySelectorAll('[aria-live]')).toHaveLength(1);
    expect(region().textContent).toBe('');
  });

  it('says nothing about what the pointer crosses', () => {
    render(tree(false));
    fireEvent.pointerEnter(dot('anchor'));
    expect(dot('anchor').dataset.active).toBe('true');
    expect(region().textContent).toBe('');
  });

  it('announces a pin with what the code says about it', () => {
    render(tree(false));
    fireEvent.click(dot('anchor'));
    expect(region().textContent).toMatch(
      /^Pinned 2 of \d+: .+, anchor\. 3 lines mention l, r in Go\.$/,
    );
    expect(region().textContent).not.toMatch(/implement/i);
    fireEvent.click(dot('anchor'));
    expect(region().textContent).toBe('');
  });

  it('announces each step of the walk', () => {
    render(tree(false));
    fireEvent.keyDown(document, { key: 'w', bubbles: true });
    expect(region().textContent).toMatch(/^Step 1 of \d+: .+, setting\./);
    fireEvent.keyDown(document, { key: 'ArrowRight', bubbles: true });
    expect(region().textContent).toMatch(/^Step 2 of \d+: .+, anchor\./);
  });

  it('stays silent while the room is read aloud', () => {
    const { rerender } = render(tree(true));
    fireEvent.click(dot('anchor'));
    expect(region().textContent).toBe('');
    fireEvent.click(dot('trap'));
    expect(region().textContent).toBe('');
    // Reading stops: the current pin is said once.
    rerender(tree(false));
    expect(region().textContent).toMatch(/^Pinned \d+ of \d+: .+, trap\. /);
    expect(screen.getAllByText(/^Pinned/)).toHaveLength(1);
  });
});
