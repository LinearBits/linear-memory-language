/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { MemoryRoomDepth } from './MemoryRoomDepth';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';
import { resetMemoryRoomStudyPrefsForTests } from './studyPrefs';

vi.mock('@/styles/ensureThemeCss', () => ({
  ensureThemeShellCssLoaded: () => Promise.resolve(),
}));

const solutions = vi.hoisted(() => ({
  current: null as
    | import('@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions').MemoryRoomSolution
    | null,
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
      useMemoryRoomSolution: () => ({ solution: solutions.current, retry: () => {} }),
    };
  },
);

vi.mock('@/platform/api/contentApi', () => ({
  pullContentProblem: () => Promise.resolve(null),
}));

/** Room id → content id → language → fact id → snippet, as the generated shards hold it. */
const languageSteps = vi.hoisted(() => ({
  current: {} as Record<string, Record<string, Record<string, Record<string, string>>>>,
}));

vi.mock('@/content/_generated/depthRoomLanguageSteps', () => ({
  DEPTH_ROOM_LANGUAGE_STEP_SHARDS: Array.from(
    { length: 8 },
    () => () => Promise.resolve({ DEPTH_ROOM_LANGUAGE_STEPS: languageSteps.current }),
  ),
}));

const scene = {
  key: 'two-sum-sorted:primary',
  assetPath: 'memory-scenes/problems/arrays/two-sum-sorted.webp',
  grammar: 'v2.0',
  verification: 'authored',
  status: 'verified',
  title: 'Two sum II (sorted)',
  roomName: 'The Pantry',
  kindLabel: 'Problem room',
  encoding: 'sum too big, right steps in',
  turn: 'sum too big, right steps in',
  characters: [{ id: 'ness', role: 'anchor', mode: 'reach', action: 'spans the jars' }],
  facts: [
    { id: 'oddity', slot: 'oddity', label: 'Oddity', value: 'Arms reach jars 2 and 7 at once' },
    { id: 'data', slot: 'data', label: 'Data', value: 'Sorted jars [2,7,11,15], target 9' },
    {
      id: 'anchor',
      slot: 'anchor',
      label: 'Anchor',
      value: 'Long reaching arms',
      code: 'Start `lo, hi := 0, len(numbers)-1` and loop `for lo < hi`.',
    },
    {
      id: 'trap',
      slot: 'trap',
      label: 'Trap door',
      value: 'brute-force every pair',
      code: 'do not: brute-force every pair',
    },
    { id: 'climb', slot: 'climb', label: 'Climb', value: 'O(n)' },
  ],
  hotspots: [
    {
      id: 'odd',
      label: 'The impossible detail',
      x: 40,
      y: 30,
      detail: 'Both arms',
      factId: 'oddity',
    },
    {
      id: 'arms',
      label: 'Ness',
      x: 50,
      y: 50,
      detail: 'Arms',
      factId: 'anchor',
      characterId: 'ness',
    },
  ],
  probe: {
    room: 'The pantry',
    who: 'Ness stretches both arms across the jars.',
    impossible: 'One person holds both ends of the shelf at once.',
    means: 'Move the pointer whose jar overshoots.',
  },
} satisfies MemoryRoomSceneSpec;

function PinnedProbe() {
  const { pinnedFocus, setMode } = useMemoryRoomScene();
  return (
    <>
      <output data-testid="pinned">{pinnedFocus?.factId ?? 'none'}</output>
      <button tabIndex={0} type="button" onClick={() => setMode('recall')}>
        Cover
      </button>
    </>
  );
}

const depthRoom: ProblemMemoryRoom = {
  id: 'arrays-two-sum-sorted-depth-test',
  kind: 'problem',
  sceneId: 'problem',
  name: 'Two sum II (sorted)',
  variant: 'Arrays Depth',
  blurb: 'sum too big, right steps in',
  imageLogicalPath: 'depth/two-sum-sorted',
  imageAssetKey: 'depth/two-sum-sorted',
  imageWidth: 1536,
  imageHeight: 1024,
  imageUrl: '/two-sum-sorted.png',
  gifUrl: null,
  videoUrl: null,
};

function renderDepth(
  layout?: 'panel' | 'strip',
  roomScene: MemoryRoomSceneSpec = scene,
  room: ProblemMemoryRoom | null = null,
) {
  return render(
    <MemoryRoomStudyProvider
      subject={{ itemId: 'two-sum-sorted', title: 'Two sum II (sorted)' }}
      rooms={room ? [room] : []}
      room={room}
      roomIndex={0}
      scene={roomScene}
      withSolution="never"
    >
      <PinnedProbe />
      <MemoryRoomDepth {...(layout ? { layout } : {})} />
    </MemoryRoomStudyProvider>,
  );
}

const rungs = () => within(screen.getByRole('tablist', { name: 'Depth' })).getAllByRole('tab');

afterEach(() => {
  cleanup();
  resetMemoryRoomStudyPrefsForTests();
  solutions.current = null;
  languageSteps.current = {};
});

/** The same room with its steps authored as literal Go, as the depth rooms are. */
const goScene = {
  ...scene,
  cueCodeLanguage: 'go',
  facts: scene.facts.map((fact) =>
    fact.id === 'anchor'
      ? { ...fact, code: 'left, right := 0, len(nums)-1; for left < right { right-- }' }
      : fact,
  ),
} satisfies MemoryRoomSceneSpec;

describe('MemoryRoomDepth', () => {
  it('lays the room out as Notice → Ask → Rule → Build and opens the first rung', () => {
    renderDepth();
    expect(rungs().map((tab) => tab.textContent)).toEqual(['1Notice', '2Ask', '3Rule', '4Build']);
    const panel = screen.getByRole('tabpanel');
    expect(within(panel).getByText('What is impossible in this room?')).toBeTruthy();
    expect(
      within(panel).getByText('One person holds both ends of the shelf at once.'),
    ).toBeTruthy();
    // Opening is not pointing: the plate waits until the learner picks a rung.
    expect(screen.getByTestId('pinned').textContent).toBe('none');
  });

  it('points the plate at a rung’s cue and goes deeper one rung at a time', () => {
    renderDepth();
    fireEvent.click(rungs()[0]!);
    expect(screen.getByTestId('pinned').textContent).toBe('oddity');
    fireEvent.click(screen.getByRole('button', { name: /Go deeper: Ask/ }));
    expect(rungs()[1]!.getAttribute('aria-selected')).toBe('true');
    expect(screen.getByText('brute-force every pair', { selector: 'p' })).toBeTruthy();
  });

  it('builds in write order and leaves the trap and the climb as checks', () => {
    renderDepth();
    fireEvent.click(rungs()[3]!);
    const steps = screen.getAllByRole('listitem');
    expect(steps.map((step) => step.querySelector('strong')?.textContent)).toEqual([
      'Lay out the input',
      'Start the core move',
    ]);
    expect(
      screen.getByText('lo, hi := 0, len(numbers)-1', { exact: false, selector: 'code' }),
    ).toBeTruthy();
    expect(screen.getByText('Never write')).toBeTruthy();
    expect(screen.getByText('Must meet')).toBeTruthy();
    fireEvent.click(within(steps[1]!).getByRole('button', { name: /Start the core move/ }));
    expect(screen.getByTestId('pinned').textContent).toBe('anchor');
  });

  it('hides answers and code behind a reveal while trying it first', () => {
    renderDepth();
    // A pin left up from reading would answer the first question.
    fireEvent.click(rungs()[0]!);
    expect(screen.getByTestId('pinned').textContent).toBe('oddity');
    fireEvent.click(screen.getByRole('button', { name: 'Try it first' }));
    expect(screen.getByTestId('pinned').textContent).toBe('none');
    expect(screen.queryByText('One person holds both ends of the shelf at once.')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Answer it, then reveal/ }));
    const answer = screen.getByText('One person holds both ends of the shelf at once.');
    expect(document.activeElement).toBe(answer);
    expect(screen.getByTestId('pinned').textContent).toBe('oddity');

    fireEvent.click(rungs()[3]!);
    expect(
      screen.queryByText('lo, hi := 0, len(numbers)-1', { exact: false, selector: 'code' }),
    ).toBeNull();
    // Pointing would open the dot's popover, and the popover carries the code.
    const head = screen.getByRole('button', { name: /Start the core move/ }) as HTMLButtonElement;
    expect(head.disabled).toBe(true);
    // The trap is the Ask answer; it waits too.
    expect(screen.queryByText('Never write')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Write it yourself, then reveal/ }));
    expect(
      screen.getByText('lo, hi := 0, len(numbers)-1', { exact: false, selector: 'code' }),
    ).toBeTruthy();
    expect(head.disabled).toBe(false);
    fireEvent.click(screen.getByRole('button', { name: /Name the trap and the cost/ }));
    expect(screen.getByText('Never write')).toBeTruthy();
  });

  it('keeps a pinned cue pinned when its rung is chosen again', () => {
    renderDepth();
    fireEvent.click(rungs()[0]!);
    fireEvent.click(rungs()[0]!);
    expect(screen.getByTestId('pinned').textContent).toBe('oddity');
  });

  it('starts folded under a compact plate and folds again on the open rung', () => {
    renderDepth('strip');
    expect(screen.queryByRole('tabpanel')).toBeNull();
    fireEvent.click(rungs()[2]!);
    expect(screen.getByText('Move the pointer whose jar overshoots.')).toBeTruthy();
    fireEvent.click(rungs()[2]!);
    expect(screen.queryByRole('tabpanel')).toBeNull();
    // Folding puts the painting back as it was: no pin left behind.
    fireEvent.click(rungs()[0]!);
    expect(screen.getByTestId('pinned').textContent).toBe('oddity');
    fireEvent.click(rungs()[0]!);
    expect(screen.getByTestId('pinned').textContent).toBe('none');
  });

  it('steps aside while the plate is covered for recall', () => {
    renderDepth();
    fireEvent.click(screen.getByRole('button', { name: 'Cover' }));
    expect(screen.queryByRole('tablist', { name: 'Depth' })).toBeNull();
    expect(screen.getByText(/covered for recall/)).toBeTruthy();
  });

  it('names the language the steps are written in, apart from the solution pane', () => {
    solutions.current = {
      itemId: 'two-sum-sorted',
      variants: [
        { lang: 'java', text: 'int left = 0, right = nums.length - 1;' },
        { lang: 'go', text: 'left, right := 0, len(nums)-1' },
      ],
      unavailable: false,
      unreachable: false,
    };
    renderDepth('panel', goScene);
    fireEvent.click(rungs()[3]!);
    const note = document.querySelector('.mroom-depth__lang');
    expect(note?.textContent).toContain('Steps written in Go');
    expect(note?.textContent).toContain('your solution is in Java');
    expect(document.querySelector('.mroom-depth__build code')?.getAttribute('data-lang')).toBe(
      'go',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Show the Go solution' }));
    expect(document.querySelector('.mroom-depth__lang')?.textContent).toBe('Steps written in Go');
  });

  describe('in the learner’s language', () => {
    const javaAnchor = 'int low = 0, high = numbers.length - 1;\nwhile (low < high) {\n    high--;';
    const javaSolution = `class Solution {
    int[] twoSum(int[] numbers, int target) {
        int low = 0, high = numbers.length - 1;
        while (low < high) {
            high--;
        }
        return null;
    }
}`;
    const withJavaSteps = () => {
      languageSteps.current = {
        [depthRoom.id]: { 'two-sum-sorted': { java: { anchor: javaAnchor } } },
      };
    };
    const openBuild = async () => {
      renderDepth('panel', goScene, depthRoom);
      // The room's shard loads with the ladder.
      await act(async () => {
        await Promise.resolve();
      });
      fireEvent.click(rungs()[3]!);
    };

    it('shows the steps in Java when the room has a checked Java translation', async () => {
      withJavaSteps();
      await openBuild();
      expect(document.querySelector('.mroom-depth__lang')?.textContent).toBe(
        'Steps written in Java',
      );
      const code = document.querySelector('.mroom-depth__build code');
      expect(code?.getAttribute('data-lang')).toBe('java');
      expect(code?.textContent).toBe(javaAnchor);
      expect(screen.queryByRole('button', { name: 'Show the Go solution' })).toBeNull();
    });

    it('keeps them in Java once the Java solution loads and still contains every line', async () => {
      withJavaSteps();
      solutions.current = {
        itemId: 'two-sum-sorted',
        variants: [
          { lang: 'java', text: javaSolution },
          { lang: 'go', text: 'left, right := 0, len(nums)-1' },
        ],
        unavailable: false,
        unreachable: false,
      };
      await openBuild();
      expect(document.querySelector('.mroom-depth__build code')?.getAttribute('data-lang')).toBe(
        'java',
      );
    });

    it('falls back to the labelled Go steps when the loaded solution lacks the lines', async () => {
      withJavaSteps();
      solutions.current = {
        itemId: 'two-sum-sorted',
        variants: [
          { lang: 'java', text: 'int left = 0, right = nums.length - 1;' },
          { lang: 'go', text: 'left, right := 0, len(nums)-1' },
        ],
        unavailable: false,
        unreachable: false,
      };
      await openBuild();
      expect(document.querySelector('.mroom-depth__lang')?.textContent).toContain(
        'Steps written in Go · your solution is in Java',
      );
      expect(document.querySelector('.mroom-depth__build code')?.getAttribute('data-lang')).toBe(
        'go',
      );
    });

    it('falls back to Go for a language the room has no translation in', async () => {
      languageSteps.current = {
        [depthRoom.id]: { 'two-sum-sorted': { python: { anchor: 'low, high = 0, 1' } } },
      };
      await openBuild();
      expect(document.querySelector('.mroom-depth__lang')?.textContent).toBe('Steps written in Go');
    });
  });

  it('labels nothing for lexicon cues, which are prose rather than one language', () => {
    renderDepth();
    fireEvent.click(rungs()[3]!);
    expect(document.querySelector('.mroom-depth__lang')).toBeNull();
  });
});
