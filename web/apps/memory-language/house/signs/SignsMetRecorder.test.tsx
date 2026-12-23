/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import { MEMORY_ROOM_LEXICON } from '@/content/_generated/memoryRoomLexicon';
import { loadMemoryRoomSpec, memoryRoomSpecSummary } from '@/content/memoryRoomSpecs';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import { memoryRoomSceneSpecFromRoomSpec } from '@/surfaces/learning/learn/memory-room/decoder/specDecode';
import type { MemoryRoomSceneSpec } from '../../rooms/houseConsole';
import type { ProblemMemoryRoom } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import { MemoryRoomStudyProvider } from '../../rooms/study/MemoryRoomStudyProvider';
import { STORAGE_KEYS } from '@/store/storageKeys';
import { RoomConsoleContext, type RoomConsoleValue } from '../console/consoleContext';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { buildRoomSigns, signKeysOf } from './roomSigns';
import { resetSignsMetForTests } from './signsMet';
import { SignsMetRecorder } from './SignsMetRecorder';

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
    return { ...actual, useMemoryRoomSolution: () => ({ solution: null, retry: () => {} }) };
  },
);

const ROOM_ID = 'two-sum-sorted';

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

let runtime = createTestRuntime();

beforeEach(() => {
  runtime = createTestRuntime();
  resetSignsMetForTests(runtime);
});

afterEach(() => {
  cleanup();
  runtime.dispose();
  vi.restoreAllMocks();
  localStorage.clear();
});

function tree(
  options: Readonly<{
    door?: string;
    payload?: MemoryRoomPayload | null;
    scene?: MemoryRoomSceneSpec;
  }>,
) {
  const value: RoomConsoleValue = {
    door: { itemId: options.door ?? ROOM_ID, title: 'Two sum II (sorted)' } as MemoryRoomDoor,
    payload: options.payload === undefined ? payload : options.payload,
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
    <RuntimeProvider runtime={runtime}>
      <RoomConsoleContext.Provider value={value}>
        <MemoryRoomStudyProvider
          subject={{ itemId: ROOM_ID, title: 'Two sum II (sorted)' }}
          rooms={[ROOM]}
          room={ROOM}
          roomIndex={0}
          scene={options.scene ?? scene}
          withSolution="never"
          controls={['walk', 'recall']}
        >
          <SignsMetRecorder />
        </MemoryRoomStudyProvider>
      </RoomConsoleContext.Provider>
    </RuntimeProvider>
  );
}

function logged(): Record<string, string[]> {
  const raw = localStorage.getItem(STORAGE_KEYS.MEMORY_ROOMS_SIGNS_MET);
  return raw ? (JSON.parse(raw) as { keys: Record<string, string[]> }).keys : {};
}

describe('SignsMetRecorder', () => {
  it("logs the room's public sign keys once per payload", () => {
    const write = vi.spyOn(Storage.prototype, 'setItem');
    const { rerender } = render(tree({}));
    const keys = signKeysOf(buildRoomSigns({ spec: scene, payload, cueLines: new Map() }));
    expect(Object.keys(logged()).sort()).toEqual([...keys].sort());
    for (const key of keys) expect(logged()[key]).toEqual([ROOM_ID]);
    const writes = write.mock.calls.length;
    rerender(tree({}));
    expect(write.mock.calls.length).toBe(writes);
  });

  it('waits for the payload of the door it is on', () => {
    const { rerender } = render(tree({ door: 'another-room' }));
    expect(logged()).toEqual({});
    rerender(tree({ door: 'another-room', payload: null }));
    expect(logged()).toEqual({});
    rerender(tree({ door: ROOM_ID }));
    expect(Object.values(logged()).flat()).not.toContain('another-room');
    expect(Object.keys(logged()).length).toBeGreaterThan(0);
  });

  it('counts nothing a learner has not been shown', () => {
    render(tree({ scene: { ...scene, status: 'needs-review' } }));
    expect(logged()).toEqual({});
    cleanup();
    render(tree({}));
    expect(Object.keys(logged()).length).toBeGreaterThan(0);
  });

  it('counts nothing while the room is being recalled', () => {
    const { rerender } = render(tree({ payload: null }));
    fireEvent.keyDown(document, { key: 'r', bubbles: true });
    rerender(tree({}));
    expect(logged()).toEqual({});
    fireEvent.keyDown(document, { key: 'r', bubbles: true });
    expect(Object.keys(logged()).length).toBeGreaterThan(0);
  });
});
