/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import { MEMORY_ROOM_LEXICON } from '@/content/_generated/memoryRoomLexicon';
import { loadMemoryRoomSpec, memoryRoomSpecSummary } from '@/content/memoryRoomSpecs';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import { memoryRoomSceneSpecFromRoomSpec } from '@/surfaces/learning/learn/memory-room/decoder/specDecode';
import type { MemoryRoomSceneSpec } from '../../rooms/houseConsole';
import type { ProblemMemoryRoom } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import { MemoryRoomStudyPlate } from '../../rooms/study/MemoryRoomStudyPlate';
import { MemoryRoomStudyProvider } from '../../rooms/study/MemoryRoomStudyProvider';
import { RoomConsoleContext, type RoomConsoleValue } from '../console/consoleContext';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { buildRoomSigns, signKeysOf } from './roomSigns';
import { SignRibbon } from './SignRibbon';
import { recordSignsMet, resetSignsMetForTests } from './signsMet';
import { SpatialFace } from './SpatialFace';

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
let measuredScene: MemoryRoomSceneSpec;
const trainSign = vi.fn();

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
  // Measured, so the place-the-dots drill can run.
  measuredScene = {
    ...scene,
    hotspots: scene.hotspots.map((hotspot) => ({ ...hotspot, placement: 'measured' })),
  };
});

let runtime = createTestRuntime();

beforeEach(() => {
  runtime = createTestRuntime();
  trainSign.mockClear();
  resetSignsMetForTests(runtime);
});

afterEach(() => {
  cleanup();
  runtime.dispose();
  localStorage.clear();
});

function renderFace({
  active = true,
  ribbon = false,
  plate = scene,
  variant = 'console',
  train = true,
}: Readonly<{
  active?: boolean;
  ribbon?: boolean;
  plate?: MemoryRoomSceneSpec;
  variant?: 'console' | 'compare';
  /** False = the host's `memory_language` flag is off, so it hands no trainSign. */
  train?: boolean;
}> = {}) {
  const value: RoomConsoleValue = {
    door: { itemId: ROOM_ID, title: 'Two sum II (sorted)' } as MemoryRoomDoor,
    payload,
    payloadLoading: false,
    face: 'spatial',
    setFace: () => {},
    laneFocus: null,
    setLaneFocus: () => {},
    trainSign: train ? trainSign : null,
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
          scene={plate}
          withSolution="never"
          controls={['annotations', 'walk', 'recall', 'dots-drill']}
        >
          <MemoryRoomStudyPlate />
          {ribbon ? <SignRibbon /> : null}
          <SpatialFace active={active} variant={variant} />
        </MemoryRoomStudyProvider>
      </RoomConsoleContext.Provider>
    </RuntimeProvider>,
  );
}

const region = () => screen.getByRole('region', { name: 'The room, decoded' });

describe('SpatialFace', () => {
  it('rests on the room as one equation, led by its turn', () => {
    renderFace();
    const face = region();
    expect(within(face).getByText('Spatial · the memory language')).toBeTruthy();
    expect(face.querySelector('.mroom-equation__turn')?.textContent).toContain(scene.turn!);
    expect(within(face).getByRole('button', { name: /Decode the room/ })).toBeTruthy();
    expect(within(face).getByText('or pick a sign under the painting')).toBeTruthy();
    // Static: the equation's chips are text, not more tab stops.
    expect(face.querySelectorAll('.mroom-equation__chip button')).toHaveLength(0);
    expect(face.querySelector('.mroom-equation__chip[data-mroom-slot="setting"]')).not.toBeNull();
  });

  it('starts the walk from the top, the keyboard on its transport', () => {
    renderFace({ ribbon: true });
    const start = within(region()).getByRole('button', { name: /Decode the room/ });
    act(() => start.focus());
    fireEvent.click(start);
    // The walk pins its first cue, which turns the face to that sign's decode.
    const lens = () => document.querySelector<HTMLElement>('.mroom-lens');
    expect(lens()?.getAttribute('data-mroom-slot')).toBe('setting');
    // The button went with the equation; focus takes the transport, not the
    // lens — whose scroller would keep the arrows from stepping the walk.
    const next = screen.getByRole('button', { name: 'Next cue' });
    expect(document.activeElement).toBe(next);
    fireEvent.keyDown(next, { key: 'ArrowRight', bubbles: true });
    expect(document.querySelector('.mroom-sigrib__count')?.textContent).toMatch(/^2 \/ /);
    expect(lens()?.getAttribute('data-mroom-slot')).not.toBe('setting');
  });

  it('will not start a walk while the dots are being placed', () => {
    renderFace({ ribbon: true, plate: measuredScene });
    fireEvent.keyDown(document, { key: 'd', bubbles: true });
    expect(document.querySelector('.mroom-dots')).not.toBeNull();
    const start = within(region()).getByRole('button', {
      name: /Decode the room/,
    }) as HTMLButtonElement;
    expect(start.disabled).toBe(true);
    fireEvent.click(start);
    expect(document.querySelector('.mroom-sigrib__count')).toBeNull();
  });

  it('keeps the keyboard in the decode when the sign under it changes or goes', () => {
    renderFace();
    fireEvent.keyDown(document, { key: '1', bubbles: true });
    const first = document.querySelector<HTMLElement>('.mroom-lens')!;
    act(() => first.focus());
    // Another number re-keys the lens; focus follows it to the new sign.
    fireEvent.keyDown(first, { key: '2', bubbles: true });
    const second = document.querySelector<HTMLElement>('.mroom-lens')!;
    expect(second).not.toBe(first);
    expect(document.activeElement).toBe(second);
    // Esc lets the sign go; the equation's own start takes the focus.
    fireEvent.keyDown(second, { key: 'Escape', bubbles: true });
    expect(document.querySelector('.mroom-lens')).toBeNull();
    expect(document.activeElement).toBe(
      within(region()).getByRole('button', { name: /Decode the room/ }),
    );
  });

  it('leaves the focus alone when it was not in the decode', () => {
    renderFace();
    fireEvent.keyDown(document, { key: '1', bubbles: true });
    fireEvent.keyDown(document, { key: 'Escape', bubbles: true });
    expect(document.querySelector('.mroom-equation')).not.toBeNull();
    expect(document.activeElement).toBe(document.body);
  });

  it('says who carries the signs, beacon first', () => {
    renderFace();
    expect(within(region()).getByRole('heading', { name: 'Who carries the signs' })).toBeTruthy();
    expect(region().querySelector('.mroom-rail__characters')).not.toBeNull();
  });

  it('trains the whole room, and links the full cipher', () => {
    renderFace();
    fireEvent.click(within(region()).getByRole('button', { name: 'Train these signs' }));
    expect(trainSign).toHaveBeenCalledWith(null);
    expect(
      within(region())
        .getByRole('link', { name: /Open the full cipher/ })
        .getAttribute('href'),
    ).toMatch(/\/learn\/memory/);
  });

  it('offers neither the trainer nor the cipher link without a trainSign', () => {
    renderFace({ train: false });
    expect(within(region()).queryByRole('button', { name: 'Train these signs' })).toBeNull();
    expect(within(region()).queryByRole('link', { name: /Open the full cipher/ })).toBeNull();
    expect(within(region()).getByRole('heading', { name: 'Who carries the signs' })).toBeTruthy();
  });

  it('counts how much of the room is trained and already met', () => {
    const signs = buildRoomSigns({ spec: scene, payload, cueLines: new Map() });
    const keys = signKeysOf(signs);
    renderFace();
    expect(
      within(region()).getByText(/Trained in your City Decoder passport:/).textContent,
    ).toMatch(/: 0 of \d+ signs/);
    // Met in another room — not "new to you", which the trained count above
    // could contradict.
    expect(
      within(region()).getByText(
        'You have not met these signs in another room yet — the next rooms reuse them.',
      ),
    ).toBeTruthy();

    act(() => recordSignsMet(runtime, 'another-room', keys.slice(0, 2)));
    expect(region().textContent).toMatch(
      new RegExp(
        `2 of ${keys.length} signs already met in other rooms · this room costs ${keys.length - 2} new signs`,
      ),
    );
  });

  it('shows the decode of the sign being pointed at', () => {
    renderFace();
    const dot = document.querySelector<HTMLElement>('.memory-room-photo-stage__hotspot')!;
    fireEvent.click(dot);
    expect(region().querySelector('.mroom-lens[data-variant="full"]')).not.toBeNull();
    expect(region().querySelector('.mroom-equation')).toBeNull();

    // A pinned sign stays until let go, and the face says how.
    const back = within(region()).getByRole('button', { name: 'The whole room' });
    act(() => back.focus());
    fireEvent.click(back);
    expect(region().querySelector('.mroom-lens')).toBeNull();
    expect(region().querySelector('.mroom-equation')).not.toBeNull();
    // The control went with the lens; the keyboard lands on the walk's start.
    expect(document.activeElement).toBe(
      within(region()).getByRole('button', { name: /Decode the room/ }),
    );
  });

  it('beside a comparison, decodes from the equation chips and offers no walk', () => {
    renderFace({ variant: 'compare' });
    const face = region();
    expect(within(face).queryByRole('button', { name: /Decode the room/ })).toBeNull();
    expect(
      within(face).getByText('Pick a sign to light its dot on the first painting.'),
    ).toBeTruthy();

    const chip = face.querySelector<HTMLButtonElement>(
      'button.mroom-equation__chip[data-mroom-slot="setting"]',
    )!;
    act(() => chip.focus());
    fireEvent.click(chip);
    expect(face.querySelector('.mroom-lens')?.getAttribute('data-mroom-slot')).toBe('setting');
    expect(
      document.querySelectorAll('.memory-room-photo-stage__hotspot[data-pinned="true"]'),
    ).toHaveLength(1);
    // No solution pane beside a comparison to send the learner to.
    expect(within(face).queryByRole('button', { name: /Show in code/ })).toBeNull();

    const back = within(face).getByRole('button', { name: 'The whole room' });
    act(() => back.focus());
    fireEvent.click(back);
    expect(
      document.querySelectorAll('.memory-room-photo-stage__hotspot[data-pinned="true"]'),
    ).toHaveLength(0);
    expect(document.activeElement?.matches('button.mroom-equation__chip')).toBe(true);
  });

  it('leaves the decode alone while the face is hidden', () => {
    renderFace({ active: false });
    expect(region().querySelector('.mroom-equation')).toBeNull();
    expect(region().querySelector('.mroom-lens')).toBeNull();
    expect(within(region()).getByRole('heading', { name: 'Who carries the signs' })).toBeTruthy();
  });

  it('hides everything in recall', () => {
    renderFace();
    fireEvent.keyDown(document, { key: 'r', bubbles: true });
    expect(region().textContent).toBe('Signs are hidden while you recall.');
    expect(within(region()).queryByRole('button')).toBeNull();
  });
});
