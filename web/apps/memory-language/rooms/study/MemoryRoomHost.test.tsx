/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ProblemMemoryRoom } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { MemoryRoomHost } from './MemoryRoomHost';
import { MemoryRoomStudyPlate } from './MemoryRoomStudyPlate';
import { MemoryRoomStudyRail } from './MemoryRoomStudyRail';
import { resetMemoryRoomRecallLogForTests } from '@/surfaces/learning/learn/memory-room/study/recallGrades';
import { resetMemoryRoomStudyPrefsForTests } from './studyPrefs';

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

const scene = {
  key: 'n-queens:primary',
  assetPath: 'memory-scenes/problems/backtracking/n-queens.webp',
  grammar: 'v2.0',
  verification: 'authored',
  status: 'verified',
  title: 'N-Queens',
  roomName: 'The Pruning Conservatory',
  kindLabel: 'Problem room',
  encoding: 'Ness places queens and cuts unsafe branches.',
  characters: [
    {
      id: 'ness',
      role: 'anchor',
      mode: 'detective',
      action: 'places a queen and closes every unsafe route',
    },
  ],
  facts: [
    { id: 'setting', slot: 'setting', label: 'Room', value: 'The Pruning Conservatory' },
    { id: 'anchor', slot: 'anchor', label: 'Anchor', value: 'Ness closes unsafe routes' },
  ],
  hotspots: [
    {
      id: 'ness-anchor',
      label: 'Ness, the anchor',
      x: 44,
      y: 52,
      factId: 'anchor',
      characterId: 'ness',
      detail: 'She places one queen and closes every unsafe route.',
    },
  ],
} satisfies MemoryRoomSceneSpec;

const room: ProblemMemoryRoom = {
  id: 'n-queens',
  kind: 'problem',
  sceneId: 'problem',
  name: 'The Pruning Conservatory',
  variant: null,
  blurb: 'Ness places queens and cuts unsafe branches.',
  imageLogicalPath: 'memory-scenes/problems/backtracking/n-queens.webp',
  imageAssetKey: 'n-queens-v1',
  imageWidth: 1600,
  imageHeight: 900,
  imageUrl: '/n-queens.webp',
  gifUrl: null,
  videoUrl: null,
};

function renderHost(omitTabIds?: readonly string[]) {
  const view = render(
    <MemoryRoomHost
      subject={{ itemId: 'n-queens', title: 'N-Queens', difficulty: 'hard' }}
      rooms={[room]}
      room={room}
      roomIndex={0}
      scene={scene}
      withSolution="never"
      {...(omitTabIds ? { omitTabIds } : {})}
    >
      <MemoryRoomStudyPlate />
      <MemoryRoomStudyRail />
    </MemoryRoomHost>,
  );
  // The page opens each door on a clean painting; these tests are about the
  // dots, so they ask for them the way a learner would.
  fireEvent.click(
    screen.getByRole('button', { name: /^Show the \d+ annotations? in this painting$/ }),
  );
  return view;
}

const dot = () => document.querySelector<HTMLButtonElement>('.memory-room-photo-stage__hotspot')!;

const named = () => dot().getAttribute('aria-controls')?.split(' ') ?? [];

afterEach(() => {
  cleanup();
  resetMemoryRoomStudyPrefsForTests();
  resetMemoryRoomRecallLogForTests();
});

describe('MemoryRoomHost focus targets', () => {
  it('opens on a clean painting every time, whatever was chosen last', () => {
    const host = () => (
      <MemoryRoomHost
        subject={{ itemId: 'n-queens', title: 'N-Queens', difficulty: 'hard' }}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
        withSolution="never"
      >
        <MemoryRoomStudyPlate />
      </MemoryRoomHost>
    );
    const first = render(host());
    expect(document.querySelector('.memory-room-photo-stage__hotspot')).toBeNull();
    fireEvent.click(
      screen.getByRole('button', { name: /^Show the \d+ annotations? in this painting$/ }),
    );
    expect(dot()).toBeTruthy();
    // The learner turned them on, and that choice is kept as their preference
    // — yet the next open of a room still starts on the painting alone.
    first.unmount();
    render(host());
    expect(document.querySelector('.memory-room-photo-stage__hotspot')).toBeNull();
    expect(
      screen.getByRole('button', { name: /^Show the \d+ annotations? in this painting$/ }),
    ).toBeTruthy();
  });

  it('opens a comparison on the preference the learner last chose', () => {
    const host = (annotationsOnOpen: 'hidden' | 'remembered') => (
      <MemoryRoomHost
        subject={{ itemId: 'n-queens', title: 'N-Queens', difficulty: 'hard' }}
        rooms={[room]}
        room={room}
        roomIndex={0}
        scene={scene}
        withSolution="never"
        annotationsOnOpen={annotationsOnOpen}
      >
        <MemoryRoomStudyPlate />
      </MemoryRoomHost>
    );
    const view = render(host('hidden'));
    // A pointer press (detail 1): a keyboard one would focus dot 1, which
    // then stays drawn as the focused ghost — right, but not this test.
    fireEvent.click(
      screen.getByRole('button', { name: /^Show the \d+ annotations? in this painting$/ }),
      { detail: 1 },
    );
    // Off again from the keyboard: the comparison, which has no toggle of its
    // own, must follow that, not a stale default.
    fireEvent.keyDown(document, { key: 'a' });
    expect(document.querySelector('.memory-room-photo-stage__hotspot')).toBeNull();
    view.rerender(host('remembered'));
    expect(document.querySelector('.memory-room-photo-stage__hotspot')).toBeNull();
    view.rerender(host('hidden'));
    fireEvent.click(
      screen.getByRole('button', { name: /^Show the \d+ annotations? in this painting$/ }),
      { detail: 1 },
    );
    view.rerender(host('remembered'));
    expect(dot()).toBeTruthy();
  });

  it('names no clue or cast card when the rail omits both', () => {
    renderHost(['clues', 'cast']);
    expect(dot()).toBeTruthy();
    expect(named().filter((id) => !document.getElementById(id))).toEqual([]);
    expect(named().some((id) => /-(fact|character)-/.test(id))).toBe(false);
  });

  it('names the card the rail has on screen, and only that one', () => {
    renderHost();
    fireEvent.click(screen.getByRole('tab', { name: 'Clues' }));
    expect(named().filter((id) => !document.getElementById(id))).toEqual([]);
    expect(named().some((id) => id.endsWith('-fact-anchor'))).toBe(true);

    fireEvent.click(screen.getByRole('tab', { name: 'Cast' }));
    expect(named().filter((id) => !document.getElementById(id))).toEqual([]);
    expect(named().some((id) => id.endsWith('-character-ness'))).toBe(true);
    expect(named().some((id) => id.endsWith('-fact-anchor'))).toBe(false);
  });

  it('still names the cue popover a pinned dot opens', () => {
    renderHost(['clues', 'cast']);
    fireEvent.click(dot());
    const cue = named().find((id) => id.endsWith('-panel-cue'));
    expect(cue).toBeDefined();
    expect(document.getElementById(cue!)?.classList.contains('mroom-cue')).toBe(true);
  });
});
