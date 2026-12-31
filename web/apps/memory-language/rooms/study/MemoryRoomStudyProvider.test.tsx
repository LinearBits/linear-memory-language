/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ProblemMemoryRoom } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { MemoryRoomSentenceStrip } from './MemoryRoomSentenceStrip';
import { MemoryRoomStudyCode } from './MemoryRoomStudyCode';
import { MemoryRoomStudyPlate } from './MemoryRoomStudyPlate';
import { MemoryRoomStudyProvider } from './MemoryRoomStudyProvider';
import { MemoryRoomStudyToolbar } from './MemoryRoomStudyToolbar';
import { MemoryRoomStudyRail } from './MemoryRoomStudyRail';
import { useMemoryRoomStudy } from './MemoryRoomStudyContext';
import { registerMemoryLanguageQuizDialog } from '@/lib/memory/memoryLanguageQuizHost';
import { registerSurfaceSlots } from '@/components/shared/surfaceSlotRegistry';
import { TypeAlongSurface } from '@/surfaces/learning/learn/studio/components/typealong/TypeAlongSurface';
import type { MemoryRoomNote } from '@/surfaces/learning/learn/studio/components/typealong/memoryRoomNotes';

function registerTypeAlong() {
  registerSurfaceSlots({
    TypeAlongSurface: ({ fallback: _fallback, memoryNotesOverride, ...rest }) => (
      <TypeAlongSurface
        {...rest}
        {...(memoryNotesOverride !== undefined
          ? { memoryNotesOverride: memoryNotesOverride as ReadonlyMap<number, MemoryRoomNote> }
          : {})}
      />
    ),
  });
}
import { MEMORY_ROOM_ANNOTATIONS_KEY, resetMemoryRoomStudyPrefsForTests } from './studyPrefs';

function registerQuizDialog() {
  registerMemoryLanguageQuizDialog(() =>
    import('../../reader/MemoryLanguageQuizDialog').then((module) => ({
      default: module.MemoryLanguageQuizDialog,
    })),
  );
}

const SOLUTION_TEXT =
  'slow := head\nfast := head\nfor fast != nil {\n slow = slow.next\n fast = fast.next.next\n}';
const PYTHON_TEXT =
  'slow = fast = head\nwhile fast and fast.next:\n    slow = slow.next\n    fast = fast.next.next';

// Mutable per test: one or two published languages.
const variants = vi.hoisted(() => ({
  list: [{ lang: 'go', text: '' }] as {
    lang: string;
    text: string;
    file?: string;
    role?: 'primary' | 'alternative';
  }[],
  /** 'unreachable' = the read failed; 'absent' = answered with nothing published. */
  read: 'ok' as 'ok' | 'unreachable' | 'absent',
  retry: vi.fn(),
}));

vi.mock(
  '@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions',
  async (importOriginal) => {
    const original =
      await importOriginal<
        typeof import('@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions')
      >();
    return {
      ...original,
      useMemoryRoomSolution: (subject: { itemId: string } | null) => ({
        solution: subject
          ? {
              itemId: subject.itemId,
              variants: variants.read === 'ok' ? variants.list : [],
              unavailable: variants.read !== 'ok',
              unreachable: variants.read === 'unreachable',
            }
          : null,
        retry: variants.retry,
      }),
    };
  },
);

const flags = vi.hoisted(() => ({ off: new Set<string>() }));
vi.mock('@/platform/config/useSiteConfigFeatures', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/platform/config/useSiteConfigFeatures')>()),
  useFeatureFlag: (key: string) => !flags.off.has(key),
}));

const itemAccess = vi.hoisted(() => ({
  value: { state: 'open' } as {
    state: 'open' | 'resolving' | 'locked';
    reason?: 'plan' | 'sign-in';
  },
}));

vi.mock('@/surfaces/learning/learn/premium/CatalogItemGate', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@/surfaces/learning/learn/premium/CatalogItemGate')>();
  return { ...actual, useCatalogItemAccess: () => itemAccess.value };
});

vi.mock('@/styles/ensureThemeCss', () => ({
  ensureThemeShellCssLoaded: () => Promise.resolve(),
}));

vi.mock('@/platform/api/contentApi', () => ({
  pullContentProblem: () => Promise.resolve(null),
  pullContentProblemResult: () => Promise.resolve({ ok: true, status: 200, data: null }),
}));

// Shiki is lazy-loaded and slow; the pane only needs `.piece-code-line` rows.
// The pane imports the leaf, not the `@/components/code` barrel.
const highlightedRenders = vi.hoisted(() => ({ count: 0 }));
vi.mock('@/components/code/HighlightedCode', () => ({
  HighlightedCode: ({ code }: { code: string }) => {
    highlightedRenders.count += 1;
    return (
      <div>
        {code.split('\n').map((line, index) => (
          <div key={index} className="piece-code-line">
            {line}
          </div>
        ))}
      </div>
    );
  },
}));

const scene = {
  key: 'linked-list-cycle:primary',
  assetPath: 'memory-scenes/problems/x/y.webp',
  grammar: 'v1.10',
  cueCodeLanguage: 'python',
  verification: 'authored',
  status: 'verified',
  plateAlignment: 'legacy',
  title: 'Linked List Cycle',
  roomName: 'The Looping Hall',
  kindLabel: 'Problem room',
  encoding: 'Dash laps Buffer on a looping track.',
  characters: [{ id: 'dash', role: 'anchor', mode: 'runner', action: 'laps the track' }],
  facts: [
    { id: 'setting', slot: 'setting', label: 'Room', value: 'The Looping Hall' },
    {
      id: 'anchor',
      slot: 'anchor',
      label: 'Anchor',
      value: 'Dash laps Buffer',
      detail: 'Two runners at different speeds.',
      code: '`slow = slow.next; fast = fast.next.next`',
    },
    {
      id: 'oddity',
      slot: 'oddity',
      label: 'Impossible detail',
      value: 'The track has no finish line',
      code: 'loop until `fast` meets `slow`',
    },
  ],
  hotspots: [
    {
      id: 'dash-anchor',
      label: 'Dash, the anchor',
      x: 40,
      y: 50,
      factId: 'anchor',
      characterId: 'dash',
      detail: 'He laps Buffer twice per stride.',
    },
    {
      id: 'track-oddity',
      label: 'The endless track',
      x: 70,
      y: 70,
      factId: 'oddity',
      detail: 'No finish line anywhere.',
    },
  ],
  probe: {
    room: 'The Looping Hall',
    who: 'Dash lapped Buffer.',
    impossible: 'The track had no finish line.',
    means: 'Two pointers at different speeds meet inside a cycle.',
  },
} satisfies MemoryRoomSceneSpec;

const room: ProblemMemoryRoom = {
  id: 'problem',
  kind: 'problem',
  sceneId: 'x',
  name: 'Room',
  variant: null,
  blurb: 'b',
  imageLogicalPath: 'memory-scenes/problems/x/y.webp',
  imageAssetKey: 'k',
  imageWidth: 1672,
  imageHeight: 941,
  imageUrl: 'https://example.test/y.webp',
  gifUrl: null,
  videoUrl: null,
};

const subject = { itemId: 'linked-list-cycle', title: 'Linked List Cycle' };

/**
 * A plate whose dots were MEASURED off the painting — the only kind the
 * place-the-dots drill will score against, since a 'derived' dot is the
 * grammar's guess at where a cue sits and marking a learner wrong against a
 * guess is worse than not asking.
 */
const measuredScene: MemoryRoomSceneSpec = {
  ...scene,
  hotspots: [
    { ...scene.hotspots[0]!, placement: 'measured' },
    { ...scene.hotspots[1]!, placement: 'measured' },
    {
      id: 'setting-door',
      label: 'The hall door',
      x: 20,
      y: 30,
      factId: 'setting',
      placement: 'measured',
      detail: 'Where the hall begins.',
    },
  ],
};

function Harness({
  rooms = [room],
  currentRoom = room,
  rail = false,
  strip = false,
  active = true,
  onStepRoom = null,
  spec = scene,
  codePanes = 1,
}: Readonly<{
  rooms?: readonly ProblemMemoryRoom[];
  currentRoom?: ProblemMemoryRoom;
  rail?: boolean;
  strip?: boolean;
  active?: boolean;
  onStepRoom?: ((delta: number) => void) | null;
  spec?: MemoryRoomSceneSpec;
  codePanes?: number;
}>) {
  return (
    <MemoryRoomStudyProvider
      subject={subject}
      rooms={rooms}
      room={currentRoom}
      roomIndex={0}
      scene={spec}
      onStepRoom={onStepRoom}
      active={active}
    >
      <MemoryRoomStudyPlate />
      {Array.from({ length: codePanes }, (_, index) => (
        <MemoryRoomStudyCode key={index} />
      ))}
      {strip ? <MemoryRoomSentenceStrip /> : null}
      {rail ? <MemoryRoomStudyRail /> : null}
    </MemoryRoomStudyProvider>
  );
}

const hotspots = () => document.querySelectorAll('.memory-room-photo-stage__hotspot');
const key = (key: string, target: Element | Document = document) =>
  fireEvent.keyDown(target, { key, bubbles: true });

beforeEach(() => {
  registerTypeAlong();
  registerQuizDialog();
  variants.list = [{ lang: 'go', text: SOLUTION_TEXT }];
  variants.read = 'ok';
  variants.retry.mockClear();
  itemAccess.value = { state: 'open' };
});

afterEach(() => {
  cleanup();
  flags.off.clear();
  resetMemoryRoomStudyPrefsForTests();
  localStorage.clear();
  window.history.replaceState(null, '', '/');
});

describe('MemoryRoomStudyProvider', () => {
  it('lets go of a pinned cue when the painting itself is clicked, not its controls', () => {
    render(<Harness />);
    key('1');
    const pinned = () =>
      document.querySelector('.memory-room-photo-stage__hotspot[data-pinned="true"]');
    expect(pinned()).toBeTruthy();

    // The jump button lives in the popover: clicking it must keep the pin.
    fireEvent.click(screen.getByRole('button', { name: /lines? mention/ }));
    expect(pinned()).toBeTruthy();

    fireEvent.click(screen.getByRole('img', { name: /memory room for Linked List Cycle/ }));
    expect(pinned()).toBeNull();
  });

  it('reads the solution in the chosen language and re-points the cue at it', async () => {
    variants.list = [
      { lang: 'go', text: SOLUTION_TEXT },
      { lang: 'python', text: PYTHON_TEXT },
    ];
    render(<Harness />);
    expect(await screen.findByRole('textbox', { name: /type the code/i })).toBeTruthy();
    const group = screen.getByRole('group', { name: 'Language' });
    const py = within(group).getByRole('button', { name: 'PY' });
    expect(within(group).getByRole('button', { name: 'GO' }).getAttribute('aria-pressed')).toBe(
      'true',
    );

    fireEvent.click(py);
    expect(py.getAttribute('aria-pressed')).toBe('true');
    expect(localStorage.getItem('linear-pad:memory-room:code-language')).toBe('python');
    // Same run — language change must not dispose the session (that blanks the pane).
    expect(screen.getByRole('textbox', { name: /type the code/i })).toBeTruthy();
    expect(screen.getByRole('group', { name: /solution, scrollable/ }).textContent).toContain(
      'while fast and fast.next:',
    );

    key('1');
    await waitFor(() => {
      const hits = document.querySelectorAll('.tal-line[data-mroom-hit="true"]');
      expect(hits.length).toBeGreaterThan(0);
      expect(hits[0]?.textContent).toContain('slow');
    });
  });

  it('does not offer or show an alternate approach for a room encoded from the reference', () => {
    variants.list = [
      { lang: 'python', file: 'variants/other.py', text: 'wrong-room method', role: 'alternative' },
      { lang: 'java', file: 'variants/other.java', text: 'wrong-room Java', role: 'alternative' },
      { lang: 'go', file: 'solution.go', text: SOLUTION_TEXT },
      { lang: 'python', file: 'solution.py', text: PYTHON_TEXT },
    ];
    render(<Harness />);

    const languages = screen.getByRole('group', { name: 'Language' });
    expect(within(languages).getAllByRole('button')).toHaveLength(2);
    fireEvent.click(within(languages).getByRole('button', { name: 'PY' }));
    const source = screen.getByRole('group', { name: /solution, scrollable/ });
    expect(source.textContent).toContain('while fast and fast.next:');
    expect(source.textContent).not.toContain('wrong-room method');
  });

  it('types along the published solution when practice is open', async () => {
    render(<Harness />);
    expect(await screen.findByRole('textbox', { name: /type the code/i })).toBeTruthy();
    expect(document.querySelector('.tal-line')).toBeTruthy();
    expect(document.querySelector('.piece-code-line')).toBeNull();
    // Content-sized, not a flex-fill that collapses in the rail.
    expect(
      document.querySelector('.mroom-code-pane__typealong')?.classList.contains('tal-root--fit'),
    ).toBe(true);
  });

  it('keeps type-along on one pane when a sibling drawer unmounts', async () => {
    const { rerender } = render(<Harness codePanes={2} />);
    expect(await screen.findAllByRole('textbox', { name: /type the code/i })).toHaveLength(2);
    rerender(<Harness codePanes={1} />);
    expect(screen.getByRole('textbox', { name: /type the code/i })).toBeTruthy();
  });

  it('keeps a readable solution when practice is locked', () => {
    itemAccess.value = { state: 'locked', reason: 'plan' };
    render(<Harness />);
    expect(screen.queryByRole('textbox', { name: /type the code/i })).toBeNull();
    expect(screen.getByRole('group', { name: /solution, scrollable/ }).textContent).toContain(
      'slow := head',
    );
    expect(document.querySelector('.piece-code-line')).toBeTruthy();
  });

  it('offers a retry for a failed solution read instead of claiming none is published', () => {
    variants.read = 'unreachable';
    render(<Harness />);

    expect(screen.queryByText(/No solution is published/)).toBeNull();
    expect(screen.getByText(/content service is unreachable/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(variants.retry).toHaveBeenCalledTimes(1);
  });

  it('still says a problem has no published solution when the API answered', () => {
    variants.read = 'absent';
    render(<Harness />);

    expect(screen.getByText(/No solution is published/)).toBeTruthy();
    expect(screen.queryByText(/content service is unreachable/)).toBeNull();
  });

  it('draws no room stepper for a single room and both arrows with a count for two', () => {
    const { unmount } = render(<Harness />);
    expect(screen.queryByRole('button', { name: /Next memory room for/ })).toBeNull();
    expect(document.querySelector('.mroom-plate__count')).toBeNull();
    unmount();

    render(<Harness rooms={[room, { ...room, id: 'second' }]} onStepRoom={() => undefined} />);
    expect(
      screen.getByRole('button', { name: 'Next memory room for Linked List Cycle' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('button', { name: 'Previous memory room for Linked List Cycle' }),
    ).toBeTruthy();
    expect(document.querySelector('.mroom-plate__count')?.textContent).toBe('1 / 2');
  });

  it('shows the next room still and pauses its video when the room changes', () => {
    const first = { ...room, videoUrl: 'https://example.test/first.mp4' };
    const second = {
      ...room,
      id: 'second',
      imageUrl: 'https://example.test/second.webp',
      videoUrl: 'https://example.test/second.mp4',
    };
    const { rerender } = render(<Harness rooms={[first, second]} currentRoom={first} />);
    expect(document.querySelector('video')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /^Play Room/ }));
    expect(document.querySelector('video')?.getAttribute('src')).toBe(first.videoUrl);

    fireEvent.ended(document.querySelector('video')!);
    expect(document.querySelector('video')).toBeNull();
    expect(document.querySelector('img')?.getAttribute('src')).toBe(first.imageUrl);
    fireEvent.click(screen.getByRole('button', { name: /^Play Room/ }));
    expect(document.querySelector('video')?.getAttribute('src')).toBe(first.videoUrl);

    rerender(<Harness rooms={[first, second]} currentRoom={second} />);
    expect(document.querySelector('video')).toBeNull();
    expect(document.querySelector('img')?.getAttribute('src')).toBe(second.imageUrl);
    expect(screen.getByRole('button', { name: /^Play Room/ })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /^Pause Room/ })).toBeNull();
  });

  it('keeps the still visible and lets a failed clip be retried', () => {
    const motionRoom = { ...room, videoUrl: 'https://example.test/room.mp4' };
    render(<Harness currentRoom={motionRoom} rooms={[motionRoom]} />);
    expect(document.querySelector('video')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /^Play Room/ }));
    const failed = document.querySelector('video')!;
    fireEvent.error(failed);
    expect(document.querySelector('video')).toBeNull();
    expect(document.querySelector('img')?.getAttribute('src')).toBe(motionRoom.imageUrl);
    fireEvent.click(screen.getByRole('button', { name: /^Retry video for Room/ }));
    expect(document.querySelector('video')?.getAttribute('src')).toBe(motionRoom.videoUrl);
  });

  it('shows annotations by default and toggles them off with "a", persisting the choice', () => {
    render(<Harness />);
    expect(hotspots().length).toBe(2);

    act(() => {
      key('a');
    });
    expect(hotspots().length).toBe(0);
    expect(localStorage.getItem(MEMORY_ROOM_ANNOTATIONS_KEY)).toBe('off');
  });

  it('ghosts only the pointed-at clue dot while annotations are off', () => {
    localStorage.setItem(MEMORY_ROOM_ANNOTATIONS_KEY, 'off');
    render(<Harness rail />);
    fireEvent.click(screen.getByRole('tab', { name: 'Clues' }));
    expect(hotspots().length).toBe(0);

    const anchorClue = screen
      .getAllByRole('button', { name: /Dash laps Buffer/ })
      .find((button) => button.classList.contains('mroom-rail__clue-button'))!;
    fireEvent.pointerEnter(anchorClue);
    const ghosts = hotspots();
    expect(ghosts.length).toBe(1);
    expect(ghosts[0]!.getAttribute('data-ghost')).toBe('true');
    expect(ghosts[0]!.getAttribute('aria-label')).toMatch(/^Dash, the anchor/);

    fireEvent.pointerLeave(anchorClue);
    expect(hotspots().length).toBe(0);
  });

  it('opens the cue popover with the inferred code and lights the matching lines', async () => {
    render(<Harness />);
    const anchor = screen.getByRole('button', { name: /^Dash, the anchor/ });
    fireEvent.pointerEnter(anchor);

    const popover = document.querySelector('.mroom-cue')!;
    expect(popover).toBeTruthy();
    expect(popover.querySelector('.mroom-cue__eyebrow')?.textContent).toContain(
      'Go solution lines',
    );
    expect(popover.querySelector('code')?.textContent).toContain('slow = slow.next');
    expect(popover.querySelector('code')?.textContent).not.toContain('slow = slow.next; fast');
    expect(screen.getByRole('button', { name: /lines mention/ }).textContent).toContain(
      'slow, fast, next in go',
    );

    await waitFor(() => {
      const hit = document.querySelectorAll('.tal-line[data-mroom-hit="true"]');
      expect(hit.length).toBe(5);
    });
    const lines = document.querySelectorAll('.tal-line');
    expect(lines[0]!.getAttribute('data-mroom-hit')).toBe('true');
    expect(lines[5]!.getAttribute('data-mroom-hit')).toBeNull();
  });

  it('shows an anchor headline once and keeps its explanation', () => {
    const spec: MemoryRoomSceneSpec = {
      ...scene,
      facts: scene.facts.map((fact) =>
        fact.id === 'anchor'
          ? { ...fact, value: 'Dash, the anchor', detail: 'Two runners at different speeds.' }
          : fact,
      ),
    };
    render(<Harness spec={spec} />);
    fireEvent.pointerEnter(screen.getByRole('button', { name: /^Dash, the anchor/ }));
    const popover = document.querySelector('.mroom-cue')!;
    expect(popover.textContent?.match(/Dash, the anchor/g)).toHaveLength(1);
    expect(popover.querySelector('.mroom-cue__detail')?.textContent).toContain(
      'Two runners at different speeds.',
    );
  });

  it('keeps the Clues rail code in the selected solution language', async () => {
    variants.list = [
      { lang: 'go', text: SOLUTION_TEXT },
      { lang: 'python', text: PYTHON_TEXT },
    ];
    render(<Harness rail />);
    await screen.findByRole('textbox', { name: /type the code/i });
    fireEvent.click(screen.getByRole('tab', { name: 'Clues' }));
    const anchor = [...document.querySelectorAll<HTMLElement>('.mroom-rail__clue-button')].find(
      (button) => button.textContent?.includes('Dash laps Buffer'),
    )!;
    fireEvent.click(anchor);

    const note = () => document.querySelector('.mroom-rail__infers')!;
    expect(note().textContent).toContain('Go solution lines');
    expect(note().querySelector('code')?.textContent).toContain('slow := head');
    expect(note().querySelector('code')?.textContent).not.toContain('slow = slow.next; fast');

    fireEvent.click(
      within(screen.getByRole('group', { name: 'Language' })).getByRole('button', { name: 'PY' }),
    );
    expect(note().textContent).toContain('Python-style cue');
    expect(note().querySelector('code')?.textContent).toBe(
      'slow = slow.next; fast = fast.next.next',
    );
  });

  it('marks the lines a cue mentions without re-rendering the code itself', () => {
    itemAccess.value = { state: 'locked', reason: 'plan' };
    render(<Harness />);
    expect(document.querySelectorAll('.piece-code-line').length).toBe(6);
    const before = highlightedRenders.count;

    fireEvent.pointerEnter(screen.getByRole('button', { name: /^Dash, the anchor/ }));
    expect(screen.getByRole('button', { name: /lines mention/ })).toBeTruthy();
    expect(document.querySelectorAll('.piece-code-line[data-mroom-hit="true"]').length).toBe(5);
    expect(highlightedRenders.count).toBe(before);
  });

  it('pins the numbered dot with its digit and clears the pin with Escape', () => {
    render(<Harness />);
    act(() => {
      key('2');
    });
    const second = screen.getByRole('button', { name: /^The endless track/ });
    expect(second.getAttribute('aria-pressed')).toBe('true');
    expect(document.querySelector('.mroom-cue')?.getAttribute('data-pinned')).toBe('true');

    act(() => {
      key('Escape');
    });
    expect(second.getAttribute('aria-pressed')).toBe('false');
    expect(document.querySelector('.mroom-cue')).toBeNull();
  });

  it('toggles a sentence-strip chip pin off on a second click, like the rail', () => {
    render(<Harness strip />);
    const chip = screen.getByRole('button', { name: /^Anchor: Dash laps Buffer/ });

    fireEvent.click(chip);
    expect(chip.getAttribute('aria-pressed')).toBe('true');

    fireEvent.click(chip);
    expect(chip.getAttribute('aria-pressed')).toBe('false');
  });

  it('covers the plate and the code in recall with "r"', () => {
    render(<Harness />);
    act(() => {
      key('r');
    });
    expect(screen.getByText('Rebuild the room from memory')).toBeTruthy();
    expect(screen.getByText('Code covered for recall')).toBeTruthy();
    expect(hotspots().length).toBe(0);

    act(() => {
      key('r');
    });
    expect(screen.queryByText('Rebuild the room from memory')).toBeNull();
    expect(hotspots().length).toBe(2);
  });

  it('mounts the full-plate layer with "f", parks the surface plate, and leaves on Escape', async () => {
    render(<Harness />);
    act(() => {
      key('f');
    });
    const layer = await screen.findByRole('dialog', { name: 'Linked List Cycle' });
    expect(layer.classList.contains('mroom-immersive')).toBe(true);
    expect(layer.getAttribute('aria-modal')).toBe('true');
    expect(document.querySelector('.mroom-plate--parked')).toBeTruthy();

    act(() => {
      key('Escape');
    });
    await waitFor(() => expect(document.querySelector('.mroom-immersive')).toBeNull());
    expect(document.querySelector('.mroom-plate--parked')).toBeNull();
  });

  it('walks the room sentence with "w" and the arrows, ending past the last cue', () => {
    render(<Harness strip />);
    const count = () => document.querySelector('.mroom-strip__count')?.textContent ?? null;

    act(() => {
      key('w');
    });
    // Three walkable facts: setting (no dot), anchor, oddity.
    expect(count()).toBe('1 / 3');
    const chips = screen.getByRole('list', { name: 'Room sentence' });
    expect(
      within(chips)
        .getByRole('button', { name: /^Setting/ })
        .getAttribute('data-current'),
    ).toBe('true');

    act(() => {
      key('ArrowRight');
    });
    expect(count()).toBe('2 / 3');
    // The anchor step pins its dot like any other pin.
    expect(
      screen.getByRole('button', { name: /^Dash, the anchor/ }).getAttribute('aria-pressed'),
    ).toBe('true');

    act(() => {
      key('ArrowRight');
      key('ArrowRight');
    });
    // Walked off the end: the pin lets go and the done beat offers recall —
    // completion and abort must not be indistinguishable.
    expect(count()).toBeNull();
    expect(
      document.querySelector('.memory-room-photo-stage__hotspot[data-pinned="true"]'),
    ).toBeNull();
    expect(screen.getByText('Sentence walked')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Recall it/ }));
    expect(screen.getByText('Rebuild the room from memory')).toBeTruthy();
  });

  it('pinning a numbered dot mid-walk stops the walk and keeps the new pin, not the cue the walk was standing on', () => {
    render(<Harness strip />);
    act(() => {
      key('w');
    });
    act(() => {
      key('ArrowRight');
    });
    expect(document.querySelector('.mroom-strip__count')?.textContent).toBe('2 / 3');
    expect(
      screen.getByRole('button', { name: /^Dash, the anchor/ }).getAttribute('aria-pressed'),
    ).toBe('true');

    // Digit '2' pins the endless track's dot — a different cue than the walk
    // was standing on. Ending the walk as a side effect must not clear it.
    act(() => {
      key('2');
    });
    expect(document.querySelector('.mroom-strip__count')).toBeNull();
    expect(
      screen.getByRole('button', { name: /^The endless track/ }).getAttribute('aria-pressed'),
    ).toBe('true');
    expect(
      screen.getByRole('button', { name: /^Dash, the anchor/ }).getAttribute('aria-pressed'),
    ).toBe('false');
  });

  it('dismisses the walk-done beat with Escape and restarts the walk with "w"', () => {
    render(<Harness strip />);
    act(() => {
      key('w');
    });
    act(() => {
      key('ArrowRight');
      key('ArrowRight');
      key('ArrowRight');
    });
    expect(screen.getByText('Sentence walked')).toBeTruthy();

    act(() => {
      key('Escape');
    });
    expect(screen.queryByText('Sentence walked')).toBeNull();

    act(() => {
      key('w');
    });
    expect(document.querySelector('.mroom-strip__count')?.textContent).toBe('1 / 3');
  });

  it('consumes arrows on the walk-done beat so the house pager cannot steal them', () => {
    render(<Harness strip />);
    act(() => {
      key('w');
    });
    act(() => {
      key('ArrowRight');
      key('ArrowRight');
      key('ArrowRight');
    });
    expect(screen.getByText('Sentence walked')).toBeTruthy();

    const allowed = fireEvent.keyDown(document, {
      key: 'ArrowRight',
      bubbles: true,
      cancelable: true,
    });
    expect(allowed).toBe(false);
    expect(screen.getByText('Sentence walked')).toBeTruthy();
  });

  it('lets a tablist keep its arrows on the walk-done beat', () => {
    render(<Harness strip />);
    act(() => {
      key('w');
    });
    act(() => {
      key('ArrowRight');
      key('ArrowRight');
      key('ArrowRight');
    });
    expect(screen.getByText('Sentence walked')).toBeTruthy();

    const tabs = document.createElement('div');
    tabs.setAttribute('role', 'tablist');
    document.body.appendChild(tabs);
    const allowed = fireEvent.keyDown(tabs, { key: 'ArrowRight', bubbles: true, cancelable: true });
    expect(allowed).toBe(true);
    expect(screen.getByText('Sentence walked')).toBeTruthy();
    tabs.remove();
  });

  it('steps the walk from a control inside a rail scroller, but leaves a focused scroller its arrows', () => {
    render(<Harness strip />);
    act(() => {
      key('w');
    });
    expect(document.querySelector('.mroom-strip__count')?.textContent).toBe('1 / 3');

    // The dialog's rails are `[data-mroom-scroller]` and hold the Walk button.
    const scroller = document.createElement('div');
    scroller.setAttribute('data-mroom-scroller', '');
    const walkButton = document.createElement('button');
    scroller.appendChild(walkButton);
    document.body.appendChild(scroller);

    const fromButton = fireEvent.keyDown(walkButton, {
      key: 'ArrowRight',
      bubbles: true,
      cancelable: true,
    });
    expect(fromButton).toBe(false);
    expect(document.querySelector('.mroom-strip__count')?.textContent).toBe('2 / 3');

    const fromScroller = fireEvent.keyDown(scroller, {
      key: 'ArrowRight',
      bubbles: true,
      cancelable: true,
    });
    expect(fromScroller).toBe(true);
    expect(document.querySelector('.mroom-strip__count')?.textContent).toBe('2 / 3');
    scroller.remove();
  });

  it('lets a tablist keep its arrows when the event lands on an SVG child', () => {
    render(<Harness strip />);
    act(() => {
      key('w');
    });
    act(() => {
      key('ArrowRight');
      key('ArrowRight');
      key('ArrowRight');
    });
    expect(screen.getByText('Sentence walked')).toBeTruthy();

    const tabs = document.createElement('div');
    tabs.setAttribute('role', 'tablist');
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    tabs.appendChild(icon);
    document.body.appendChild(tabs);
    const allowed = fireEvent.keyDown(icon, { key: 'ArrowRight', bubbles: true, cancelable: true });
    expect(allowed).toBe(true);
    expect(screen.getByText('Sentence walked')).toBeTruthy();
    tabs.remove();
  });

  it('offers no narration, by button or key, while the narration flag is off', () => {
    const view = () => (
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
      >
        <MemoryRoomStudyPlate />
        <MemoryRoomSentenceStrip />
        <MemoryRoomStudyToolbar controls={['walk', 'narrate']} />
      </MemoryRoomStudyProvider>
    );
    const { unmount } = render(view());
    expect(screen.getByRole('button', { name: 'Read the room aloud' })).toBeTruthy();
    unmount();

    flags.off.add('narration');
    render(view());
    expect(screen.queryByRole('button', { name: 'Read the room aloud' })).toBeNull();
    act(() => {
      key('w');
    });
    act(() => {
      key('ArrowRight');
      key('ArrowRight');
      key('ArrowRight');
    });
    expect(screen.getByText('Sentence walked')).toBeTruthy();
    act(() => {
      key('n');
    });
    expect(screen.getByText('Sentence walked')).toBeTruthy();
  });

  it('offers no Spatial quiz, by button or URL, while memory_language is off', () => {
    function QuizProbe() {
      return (
        <output data-testid="quiz-open">{String(useMemoryRoomStudy().languageQuizOpen)}</output>
      );
    }
    const view = () => (
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
        controls={['language']}
      >
        <MemoryRoomStudyToolbar controls={['language']} />
        <QuizProbe />
      </MemoryRoomStudyProvider>
    );
    const { unmount } = render(view());
    fireEvent.click(screen.getByRole('button', { name: 'Spatial' }));
    expect(screen.getByTestId('quiz-open').textContent).toBe('true');
    unmount();

    flags.off.add('memory_language');
    window.history.replaceState(null, '', '/?quiz=spatial');
    render(view());
    expect(screen.queryByRole('button', { name: 'Spatial' })).toBeNull();
    expect(screen.getByTestId('quiz-open').textContent).toBe('false');
  });

  it('restarts the walk when narration is turned on after the done beat', () => {
    render(<Harness strip />);
    act(() => {
      key('w');
    });
    act(() => {
      key('ArrowRight');
      key('ArrowRight');
      key('ArrowRight');
    });
    expect(screen.getByText('Sentence walked')).toBeTruthy();

    act(() => {
      key('n');
    });
    expect(document.querySelector('.mroom-strip__count')?.textContent).toBe('1 / 3');
  });

  it('walks inside the full-plate layer', async () => {
    render(<Harness />);
    act(() => {
      key('f');
    });
    const layer = await screen.findByRole('dialog', { name: 'Linked List Cycle' });

    act(() => {
      key('w');
    });
    expect(layer.querySelector('.mroom-strip__count')?.textContent).toBe('1 / 3');
  });

  it('offers no recall handoff at the end of a walk inside the full-plate layer', async () => {
    render(<Harness />);
    act(() => {
      key('f');
    });
    const layer = await screen.findByRole('dialog', { name: 'Linked List Cycle' });

    act(() => {
      key('w');
    });
    act(() => {
      key('ArrowRight');
      key('ArrowRight');
      key('ArrowRight');
    });
    expect(within(layer).getByText('Sentence walked')).toBeTruthy();
    expect(within(layer).queryByText(/Recall it/)).toBeNull();
  });

  it('stops the walk with Escape and hides the strip during recall', () => {
    render(<Harness strip rail />);
    act(() => {
      key('w');
    });
    expect(document.querySelector('.mroom-strip__count')).toBeTruthy();

    act(() => {
      key('Escape');
    });
    expect(document.querySelector('.mroom-strip__count')).toBeNull();
    expect(document.querySelector('.mroom-strip')).toBeTruthy();

    act(() => {
      key('r');
    });
    // The chips ARE the answers; recall must not show them.
    expect(document.querySelector('.mroom-strip')).toBeNull();
  });

  it('opens the keyboard sheet on "?" and closes it again', async () => {
    render(<Harness />);
    act(() => {
      fireEvent.keyDown(document, { key: '?', shiftKey: true, bubbles: true });
    });
    const sheet = await screen.findByRole('dialog', { name: /Keyboard/ });
    expect(sheet).toBeTruthy();
    expect(within(sheet).getByText('Walk the room sentence')).toBeTruthy();

    act(() => {
      fireEvent.keyDown(document, { key: '?', shiftKey: true, bubbles: true });
    });
    expect(screen.queryByRole('dialog', { name: /Keyboard/ })).toBeNull();
  });

  it('folds the letters regardless of CapsLock', () => {
    render(<Harness />);
    act(() => {
      // CapsLock produces an uppercase key with no shiftKey.
      fireEvent.keyDown(document, { key: 'A', bubbles: true });
    });
    expect(hotspots().length).toBe(0);
    expect(localStorage.getItem(MEMORY_ROOM_ANNOTATIONS_KEY)).toBe('off');
  });

  it('keeps "r" out of the full-plate layer, which has nowhere to answer', async () => {
    render(<Harness />);
    act(() => {
      key('f');
    });
    await screen.findByRole('dialog', { name: 'Linked List Cycle' });

    act(() => {
      key('r');
    });
    expect(screen.queryByText('Rebuild the room from memory')).toBeNull();
  });

  it('leaves recall before entering the full-plate layer with "f", which has nowhere to answer either', async () => {
    render(<Harness />);
    act(() => {
      key('r');
    });
    expect(screen.getByText('Rebuild the room from memory')).toBeTruthy();

    act(() => {
      key('f');
    });
    await screen.findByRole('dialog', { name: 'Linked List Cycle' });
    expect(screen.queryByText('Rebuild the room from memory')).toBeNull();
  });

  it('pins the cue a code line mentions when that line is clicked', async () => {
    render(<Harness />);
    await waitFor(() => {
      expect(
        document.querySelectorAll('.tal-line[data-mroom-cue-line="true"]').length,
      ).toBeGreaterThan(0);
    });

    const line = document.querySelector<HTMLElement>('.tal-line[data-mroom-cue-line="true"]')!;
    fireEvent.click(line);
    expect(
      screen.getByRole('button', { name: /^Dash, the anchor/ }).getAttribute('aria-pressed'),
    ).toBe('true');
  });

  it('keeps one grading session across a rail tab switch', () => {
    render(<Harness rail />);
    act(() => {
      key('r');
    });
    fireEvent.click(screen.getByRole('button', { name: /Which room did you enter/ }));
    fireEvent.click(screen.getByRole('button', { name: /Had it/ }));

    // Wander off to Cast and come back: the session must survive the tab's
    // unmount — one start time, one record.
    fireEvent.click(screen.getByRole('tab', { name: 'Cast' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Recall' }));
    expect(screen.getByRole('button', { name: /Had it/ }).getAttribute('aria-pressed')).toBe(
      'true',
    );

    fireEvent.click(screen.getByRole('button', { name: /Who was there/ }));
    fireEvent.click(screen.getAllByRole('button', { name: /Missed it/ }).at(-1)!);
    const log = JSON.parse(localStorage.getItem('linear-pad:memory-room:recall-log:v1')!);
    expect(log['linked-list-cycle']).toHaveLength(1);
    expect(log['linked-list-cycle'][0].grades).toEqual(['got', 'missed', null, null]);
  });

  it('refuses to start a walk while the plate is covered for recall', () => {
    render(<Harness strip rail />);
    act(() => {
      key('r');
      key('w');
    });
    expect(document.querySelector('.mroom-strip__count')).toBeNull();
    expect(screen.getByText('Rebuild the room from memory')).toBeTruthy();
  });

  it('uncovers recall and starts the walk from the toolbar Walk control', () => {
    render(
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
      >
        <MemoryRoomStudyPlate />
        <MemoryRoomSentenceStrip offerWalk={false} />
        <MemoryRoomStudyToolbar controls={['walk', 'immersive', 'recall']} label="Room controls" />
      </MemoryRoomStudyProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Recall' }));
    expect(screen.getByText('Rebuild the room from memory')).toBeTruthy();

    const tools = () => screen.getByRole('group', { name: 'Room controls', hidden: true });
    fireEvent.click(within(tools()).getByRole('button', { name: 'Walk', hidden: true }));
    expect(screen.queryByText('Rebuild the room from memory')).toBeNull();
    expect(document.querySelector('.mroom-strip__count')?.textContent).toBe('1 / 3');
    expect(within(tools()).getByRole('button', { name: 'Walk' }).getAttribute('aria-pressed')).toBe(
      'true',
    );
  });

  it('carries a toolbar walk into the full plate, which offers no recall, and keeps it on leaving', async () => {
    render(
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
      >
        <MemoryRoomSentenceStrip offerWalk={false} />
        <MemoryRoomStudyToolbar controls={['walk', 'immersive', 'recall']} label="Room controls" />
      </MemoryRoomStudyProvider>,
    );
    const tools = () => screen.getByRole('group', { name: 'Room controls', hidden: true });
    fireEvent.click(within(tools()).getByRole('button', { name: 'Walk', hidden: true }));
    expect(document.querySelector('.mroom-strip__count')?.textContent).toBe('1 / 3');

    fireEvent.click(within(tools()).getByRole('button', { name: 'Full plate' }));
    const layer = await screen.findByRole('dialog', { name: 'Linked List Cycle' });
    expect(layer.querySelector('.mroom-strip__count')?.textContent).toBe('1 / 3');
    expect(within(layer).getByRole('button', { name: 'Walk' }).getAttribute('aria-pressed')).toBe(
      'true',
    );
    expect(within(layer).queryByRole('button', { name: 'Recall' })).toBeNull();

    fireEvent.click(
      within(tools()).getByRole('button', { name: 'Leave full plate', hidden: true }),
    );
    await waitFor(() => expect(document.querySelector('.mroom-immersive')).toBeNull());
    expect(document.querySelector('.mroom-strip__count')?.textContent).toBe('1 / 3');
    expect(within(tools()).getByRole('button', { name: 'Walk' }).getAttribute('aria-pressed')).toBe(
      'true',
    );
  });

  it('ignores study keys while typing and when the host is inactive', () => {
    const { unmount } = render(
      <>
        <input aria-label="note" />
        <Harness />
      </>,
    );
    act(() => {
      key('a', screen.getByRole('textbox', { name: 'note' }));
    });
    expect(hotspots().length).toBe(2);
    expect(localStorage.getItem(MEMORY_ROOM_ANNOTATIONS_KEY)).toBeNull();
    unmount();

    render(<Harness active={false} />);
    act(() => {
      key('a');
      key('f');
    });
    expect(hotspots().length).toBe(2);
    expect(document.querySelector('.mroom-immersive')).toBeNull();
  });
});

function renderSpatialStudy() {
  return render(
    <MemoryRoomStudyProvider
      subject={subject}
      rooms={[room]}
      room={room}
      roomIndex={0}
      scene={scene}
      controls={['language', 'recall']}
    >
      <MemoryRoomStudyToolbar controls={['language', 'recall']} />
    </MemoryRoomStudyProvider>,
  );
}

describe('the Spatial control (City Decoder quiz)', () => {
  it('keeps the quiz closed until Spatial opens it, then holds the study keys', async () => {
    renderSpatialStudy();
    expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Spatial' }));
    const scrim = await screen.findByTestId('memory-language-quiz-dialog');
    const dialog = scrim.querySelector('[role="dialog"]') as HTMLElement;
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    // Two picture quizzes to a spread, straight from the shared bank.
    expect(dialog.querySelectorAll('article.mlbible-quiz-card')).toHaveLength(2);
    expect(screen.getByRole('button', { name: "Don't show the dialog today" })).toBeTruthy();

    // The quiz is a foreign modal to the study surface: its hotkeys go quiet.
    const recall = () => screen.getByRole('button', { name: 'Recall', hidden: true });
    key('r');
    expect(recall().getAttribute('aria-pressed')).toBe('false');

    // One Escape closes only the quiz; the study keys come back.
    key('Escape');
    await waitFor(() => expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull());
    key('r');
    expect(recall().getAttribute('aria-pressed')).toBe('true');
  });

  it('keeps the open quiz in the URL so a refresh reopens it over the room', async () => {
    window.history.replaceState(null, '', '/learn/studio?item=two-sum&memroom=two-sum');
    const { unmount } = renderSpatialStudy();
    fireEvent.click(screen.getByRole('button', { name: 'Spatial' }));
    await screen.findByTestId('memory-language-quiz-dialog');
    expect(new URLSearchParams(location.search).get('quiz')).toBe('spatial');
    unmount();

    renderSpatialStudy();
    await screen.findByTestId('memory-language-quiz-dialog');
    key('Escape');
    await waitFor(() => expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull());
    expect(location.search).toBe('?item=two-sum&memroom=two-sum');
  });

  it('asks again on the next visit when a host that auto-opens was only closed', async () => {
    const { unmount } = render(
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
        controls={['language', 'recall']}
        autoOpenLanguageQuiz
      >
        <MemoryRoomStudyToolbar controls={['language', 'recall']} />
      </MemoryRoomStudyProvider>,
    );
    await screen.findByTestId('memory-language-quiz-dialog');
    key('Escape');
    await waitFor(() => expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull());
    unmount();

    render(
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
        controls={['language', 'recall']}
        autoOpenLanguageQuiz
      >
        <MemoryRoomStudyToolbar controls={['language', 'recall']} />
      </MemoryRoomStudyProvider>,
    );
    expect(await screen.findByTestId('memory-language-quiz-dialog')).toBeTruthy();
  });

  it('does not auto-open when the host opts out, but Spatial still opens it', async () => {
    render(
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
        controls={['language', 'recall']}
        autoOpenLanguageQuiz={false}
      >
        <MemoryRoomStudyToolbar controls={['language', 'recall']} />
      </MemoryRoomStudyProvider>,
    );
    expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Spatial' }));
    expect(await screen.findByTestId('memory-language-quiz-dialog')).toBeTruthy();
  });

  it('does not auto-open when the host does not offer Spatial', () => {
    render(
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
        controls={['recall']}
      >
        <MemoryRoomStudyToolbar controls={['recall']} />
      </MemoryRoomStudyProvider>,
    );
    expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Spatial' })).toBeNull();
  });

  it('keeps a hide-today preference so the next visit stays on the room', async () => {
    const { unmount } = render(
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
        controls={['language', 'recall']}
        autoOpenLanguageQuiz
      >
        <MemoryRoomStudyToolbar controls={['language', 'recall']} />
      </MemoryRoomStudyProvider>,
    );
    fireEvent.click(await screen.findByRole('button', { name: "Don't show the dialog today" }));
    await waitFor(() => expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull());
    unmount();

    render(
      <MemoryRoomStudyProvider
        subject={subject}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
        controls={['language', 'recall']}
        autoOpenLanguageQuiz
      >
        <MemoryRoomStudyToolbar controls={['language', 'recall']} />
      </MemoryRoomStudyProvider>,
    );
    expect(screen.queryByTestId('memory-language-quiz-dialog')).toBeNull();
    // Spatial still opens it on demand while the day is snoozed.
    fireEvent.click(screen.getByRole('button', { name: 'Spatial' }));
    expect(await screen.findByTestId('memory-language-quiz-dialog')).toBeTruthy();
  });

  describe('the place-the-dots drill', () => {
    it('seals every dot while it runs, and gives the preference straight back', async () => {
      render(<Harness strip spec={measuredScene} />);
      expect(hotspots().length).toBeGreaterThan(0);

      key('d');

      // Sealed, not merely switched off: a cue pointed at in the strip must
      // not ghost its dot back onto the plate, which is the answer.
      await waitFor(() => expect(hotspots().length).toBe(0));
      const chip = document.querySelector('.mroom-strip__chips button');
      if (chip) fireEvent.pointerEnter(chip);
      expect(hotspots().length).toBe(0);

      // The annotations preference is the learner's, and the drill never
      // touched it — a drill that silently rewrote a setting would be worse
      // than one that leaked.
      expect(localStorage.getItem('linear-pad:memory-room:annotations')).toBeNull();

      key('d');
      await waitFor(() => expect(hotspots().length).toBeGreaterThan(0));
    });

    it('keeps the cue popover off the plate too — it is a dot-position renderer', async () => {
      // The seal's first version only reached the hotspot BUTTONS. The popover
      // anchors itself to the same coordinates and paints above them, so
      // hovering a clue in the rail drew a card sitting exactly on the dot the
      // drill was asking the learner to find. The rail is the route that
      // matters: it survives the seal, it names every cue, and it is right
      // next to the plate.
      render(<Harness rail spec={measuredScene} />);
      fireEvent.click(screen.getByRole('tab', { name: 'Clues' }));
      const clue = () => document.querySelector('.mroom-rail__clue-button')!;
      fireEvent.pointerEnter(clue());
      expect(document.querySelector('.mroom-cue')).toBeTruthy();
      fireEvent.pointerLeave(clue());

      key('d');
      await waitFor(() => expect(hotspots().length).toBe(0));

      // Hovering the SAME clue mid-drill must draw nothing. The one-shot
      // `clearFocus()` on entry does not cover this; the focus has to be
      // refused at the source.
      fireEvent.pointerEnter(clue());
      expect(document.querySelector('.mroom-cue')).toBeNull();
      expect(hotspots().length).toBe(0);

      // And clicking it — a pin survives pointerleave, so it would sit on the
      // answer for the rest of the round.
      fireEvent.click(clue());
      expect(document.querySelector('.mroom-cue')).toBeNull();
      expect(hotspots().length).toBe(0);
    });

    it('refuses to start a walk or narration underneath itself', async () => {
      render(<Harness strip spec={measuredScene} />);
      key('d');
      await waitFor(() => expect(hotspots().length).toBe(0));

      // A walk pins each step's dot — the answer key, read out one at a time.
      key('w');
      expect(hotspots().length).toBe(0);
      expect(document.querySelector('.mroom-cue')).toBeNull();
      key('n');
      expect(hotspots().length).toBe(0);
      expect(document.querySelector('.mroom-cue')).toBeNull();
    });

    it('refuses the strip walk chip too, not only the key', async () => {
      render(<Harness strip spec={measuredScene} />);
      key('d');
      await waitFor(() => expect(hotspots().length).toBe(0));

      const walk = document.querySelector<HTMLButtonElement>('.mroom-strip__walk');
      expect(walk).toBeTruthy();
      fireEvent.click(walk!);
      expect(document.querySelector('.mroom-strip__count')).toBeNull();
      expect(document.querySelector('.mroom-cue')).toBeNull();
    });

    it('keeps the arrows from the house pager once focus leaves the drill field', async () => {
      render(<Harness strip spec={measuredScene} />);
      key('d');
      await waitFor(() => expect(hotspots().length).toBe(0));

      // Focus on <body> (a click on the prompt text): the page pager yields to
      // a defaultPrevented arrow, so the round must claim it.
      const allowed = fireEvent.keyDown(document.body, {
        key: 'ArrowRight',
        bubbles: true,
        cancelable: true,
      });
      expect(allowed).toBe(false);
      expect(hotspots().length).toBe(0);
    });

    it('does not offer itself on a plate whose dots were never measured', () => {
      // The default fixture's hotspots carry no `placement`, so nothing on it
      // can be scored. The key must no-op rather than blank the plate.
      render(<Harness />);
      const before = hotspots().length;
      expect(before).toBeGreaterThan(0);
      key('d');
      expect(hotspots().length).toBe(before);
    });

    it('lets the plate keep its dots on the way out of a covered room', async () => {
      render(<Harness rail spec={measuredScene} />);
      key('d');
      await waitFor(() => expect(hotspots().length).toBe(0));
      // Recall covers the plate; the drill has nothing left to ask about and
      // must not survive into a mode with no picture.
      key('r');
      key('r');
      await waitFor(() => expect(hotspots().length).toBeGreaterThan(0));
    });
  });

  it('resets recall grades cleanly when switching rooms in recall mode', () => {
    const { rerender } = render(
      <MemoryRoomStudyProvider
        subject={{ itemId: 'room-a', title: 'Room A' }}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
      >
        <MemoryRoomStudyRail defaultTab="recall" />
      </MemoryRoomStudyProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Cover the plate and recall' }));
    fireEvent.click(screen.getByRole('button', { name: /Which room did you enter/ }));
    fireEvent.click(
      within(screen.getByRole('group', { name: 'Grade your answer to question 1' })).getByRole(
        'button',
        { name: /Had it/ },
      ),
    );
    expect(
      within(screen.getByRole('group', { name: 'Grade your answer to question 1' }))
        .getByRole('button', { name: /Had it/ })
        .getAttribute('aria-pressed'),
    ).toBe('true');

    rerender(
      <MemoryRoomStudyProvider
        subject={{ itemId: 'room-b', title: 'Room B' }}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={{ ...scene, key: 'room-b:primary' }}
      >
        <MemoryRoomStudyRail defaultTab="recall" />
      </MemoryRoomStudyProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Cover the plate and recall' }));
    fireEvent.click(screen.getByRole('button', { name: /Which room did you enter/ }));
    expect(
      within(screen.getByRole('group', { name: 'Grade your answer to question 1' }))
        .getByRole('button', { name: /Had it/ })
        .getAttribute('aria-pressed'),
    ).toBe('false');
  });
});
