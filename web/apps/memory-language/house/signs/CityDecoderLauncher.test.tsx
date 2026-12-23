/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import { MEMORY_ROOM_LEXICON } from '@/content/_generated/memoryRoomLexicon';
import { loadMemoryRoomSpec, memoryRoomSpecSummary } from '@/content/memoryRoomSpecs';
import {
  registerMemoryLanguageQuizDialog,
  type MemoryLanguageQuizDialogProps,
} from '@/lib/memory/memoryLanguageQuizHost';
import { isMemoryLanguageQuizHiddenToday } from '@/lib/memory/memoryLanguageQuizPrompt';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import { memoryRoomSceneSpecFromRoomSpec } from '@/surfaces/learning/learn/memory-room/decoder/specDecode';
import type { MemoryRoomSceneSpec } from '../../rooms/houseConsole';
import type { ProblemMemoryRoom } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import { MemoryRoomStudyProvider } from '../../rooms/study/MemoryRoomStudyProvider';
import {
  MEMORY_LANGUAGE_PROGRESS_STORAGE_KEY,
  MEMORY_LANGUAGE_PROGRESS_VERSION,
} from '@/store/persistence/memoryLanguageGuestProgress';
import { RoomConsoleContext, type RoomConsoleValue } from '../console/consoleContext';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { CityDecoderLauncher } from './CityDecoderLauncher';
import { buildRoomSigns } from './roomSigns';
import { refreshSignMastery, useSignMastery } from './signMastery';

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

/** Every props object the launcher handed the dialog, newest last. */
const handed: MemoryLanguageQuizDialogProps[] = [];

// The real dialog, observed: the launcher only reaches it through the host seam.
function registerQuizDialog() {
  registerMemoryLanguageQuizDialog(
    () =>
      import('../../reader/MemoryLanguageQuizDialog').then((module) => ({
        default: (props: MemoryLanguageQuizDialogProps) => {
          handed.push(props);
          return <module.MemoryLanguageQuizDialog {...props} />;
        },
      })),
    runtime,
  );
}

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
const onClose = vi.fn();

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
  registerQuizDialog();
  handed.length = 0;
  onClose.mockClear();
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  refreshSignMastery(runtime);
  runtime.dispose();
});

function passport(completed: readonly string[]) {
  localStorage.setItem(
    MEMORY_LANGUAGE_PROGRESS_STORAGE_KEY,
    JSON.stringify({ version: MEMORY_LANGUAGE_PROGRESS_VERSION, completed }),
  );
}

function MasteryProbe() {
  const { mastered } = useSignMastery();
  return <output data-testid="mastered">{[...mastered].join(',')}</output>;
}

function renderLauncher(request: Readonly<{ artKey: string | null }> | null) {
  const value: RoomConsoleValue = {
    door: { itemId: ROOM_ID, title: 'Two sum II (sorted)' } as MemoryRoomDoor,
    payload,
    payloadLoading: false,
    face: 'spatial',
    setFace: () => {},
    laneFocus: null,
    setLaneFocus: () => {},
    trainSign: () => {},
    pairsOpen: false,
    openPairs: () => {},
    closePairs: () => {},
  };
  return render(
    <RuntimeProvider runtime={runtime}>
      <RoomConsoleContext.Provider value={value}>
        <MemoryRoomStudyProvider
          subject={{ itemId: ROOM_ID, title: 'Two sum II (sorted)' }}
          rooms={[ROOM]}
          room={ROOM}
          roomIndex={0}
          scene={scene}
          withSolution="never"
          controls={['annotations', 'walk', 'recall']}
        >
          <CityDecoderLauncher request={request} onClose={onClose} />
          <MasteryProbe />
        </MemoryRoomStudyProvider>
      </RoomConsoleContext.Provider>
    </RuntimeProvider>,
  );
}

const latest = () => handed.at(-1)!;

describe('CityDecoderLauncher', () => {
  it('renders nothing without a request', () => {
    renderLauncher(null);
    expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull();
  });

  it("opens on the spread holding a sign's question", async () => {
    renderLauncher({ artKey: 'beacon/long-arms' });
    expect(await screen.findByTestId('memory-language-quiz-dialog')).toBeTruthy();
    expect(latest().initialQuestionId).toBe('beacon-long-arms');
    expect(latest().finale?.label).toBe('Back to Two sum II (sorted)');
  });

  it("opens on the room's first sign the passport has not stamped", async () => {
    passport(['setting-pantry-run']);
    refreshSignMastery(runtime);
    renderLauncher({ artKey: null });
    await screen.findByTestId('memory-language-quiz-dialog');
    expect(latest().initialQuestionId).toBe('beacon-long-arms');
  });

  it('resumes the book when every sign in the room is trained', async () => {
    const questions = buildRoomSigns({ spec: scene, payload, cueLines: new Map() }).flatMap(
      (sign) => sign.questionId ?? [],
    );
    expect(questions).toEqual(expect.arrayContaining(['setting-pantry-run', 'beacon-long-arms']));
    passport(questions);
    refreshSignMastery(runtime);
    renderLauncher({ artKey: null });
    await screen.findByTestId('memory-language-quiz-dialog');
    expect(latest().initialQuestionId).toBeUndefined();
  });

  it('closes through the host and re-reads the passport', async () => {
    renderLauncher({ artKey: 'beacon/long-arms' });
    await screen.findByTestId('memory-language-quiz-dialog');
    expect(screen.getByTestId('mastered').textContent).toBe('');
    // Stamped while the quiz was open, without a storage event.
    passport(['beacon-long-arms']);
    act(() => latest().onClose());
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('mastered').textContent).toBe('beacon-long-arms');
  });

  it('snoozes the prompt for today and closes', async () => {
    renderLauncher({ artKey: 'beacon/long-arms' });
    fireEvent.click(await screen.findByRole('button', { name: "Don't show the dialog today" }));
    expect(isMemoryLanguageQuizHiddenToday()).toBe(true);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
