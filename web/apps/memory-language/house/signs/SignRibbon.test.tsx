/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { useMemo, useState, type ReactNode } from 'react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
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
import { SIGN_LANE_LABEL, SIGN_LANES, type SignLane } from './lanes';
import { SignRibbon } from './SignRibbon';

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

const ROOM_ID = 'prep-hash-maps-find-top-k-frequent-elements';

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

const DOOR = { itemId: ROOM_ID, title: 'Top K frequent elements' } as MemoryRoomDoor;

let payload: MemoryRoomPayload;
let derivedScene: MemoryRoomSceneSpec;
let measuredScene: MemoryRoomSceneSpec;

beforeAll(async () => {
  const spec = (await loadMemoryRoomSpec(ROOM_ID))!;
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
      title: 'Top K frequent elements',
      roomName: 'The Pantry Run',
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

function LaneProbe({ lane }: Readonly<{ lane: SignLane | null }>) {
  return <output data-testid="lane-focus">{lane ?? ''}</output>;
}

function Harness({
  scene,
  children,
}: Readonly<{ scene: MemoryRoomSceneSpec; children: ReactNode }>) {
  const [laneFocus, setLaneFocus] = useState<SignLane | null>(null);
  const value = useMemo<RoomConsoleValue>(
    () => ({
      door: DOOR,
      payload,
      payloadLoading: false,
      face: 'code',
      setFace: () => {},
      laneFocus,
      setLaneFocus,
      trainSign: () => {},
      pairsOpen: false,
      openPairs: () => {},
      closePairs: () => {},
    }),
    [laneFocus],
  );
  return (
    <RoomConsoleContext.Provider value={value}>
      <MemoryRoomStudyProvider
        subject={{ itemId: ROOM_ID, title: 'Top K frequent elements' }}
        rooms={[ROOM]}
        room={ROOM}
        roomIndex={0}
        scene={scene}
        withSolution="never"
        controls={['annotations', 'walk', 'recall', 'dots-drill']}
      >
        <MemoryRoomStudyPlate />
        {children}
        <LaneProbe lane={laneFocus} />
      </MemoryRoomStudyProvider>
    </RoomConsoleContext.Provider>
  );
}

function renderRibbon(scene = derivedScene) {
  return render(
    <Harness scene={scene}>
      <SignRibbon />
    </Harness>,
  );
}

const options = () => screen.getAllByRole('option');
const hotspot = (id: string) =>
  [...document.querySelectorAll<HTMLElement>('.memory-room-photo-stage__hotspot')].find(
    (candidate) => candidate.id.endsWith(`-hotspot-${id}`),
  )!;
const key = (key: string, target: Element | Document = document) =>
  fireEvent.keyDown(target, { key, bubbles: true });

describe('SignRibbon', () => {
  it('is one listbox of every sign with a single tab stop', () => {
    renderRibbon();
    const list = screen.getByRole('listbox', { name: 'Room signs' });
    expect(list.getAttribute('aria-orientation')).toBe('horizontal');
    expect(list.hasAttribute('data-mroom-scroller')).toBe(true);
    expect(options()).toHaveLength(derivedScene.hotspots.length);
    expect(options().filter((option) => option.tabIndex === 0)).toHaveLength(1);
    expect(document.querySelector('.mroom-sigrib')?.getAttribute('data-tour')).toBe('rooms.key');
  });

  it('names each tile with its whole decode, honestly', () => {
    renderRibbon();
    const anchor = options().find((option) => option.dataset.mroomSlot === 'anchor')!;
    expect(anchor.getAttribute('aria-label')).toMatch(/^\d+\. Act · Anchor: Dex seats value 2 /);
    expect(anchor.getAttribute('aria-label')).toContain('Dex · descending frequency buckets');
    expect(anchor.getAttribute('aria-label')).not.toContain('beacon of ');
    expect(anchor.getAttribute('aria-label')).toContain('Code cue in the room steps.');
    expect(anchor.getAttribute('aria-label')).toMatch(/Position approximate\./);
    expect(anchor.querySelector('.mroom-sigrib__name')?.textContent).toBe(
      'Dex · descending frequency buckets',
    );
    const data = options().find((option) => option.dataset.mroomSlot === 'data')!;
    expect(data.getAttribute('aria-label')).toMatch(/Carries no code\./);
    for (const option of options()) {
      expect(option.getAttribute('aria-label')).not.toMatch(/implement/i);
    }
  });

  it('previews with the arrows and Home/End, and pins with Enter', () => {
    renderRibbon();
    const first = options()[0]!;
    act(() => first.focus());
    expect(first.dataset.mroomSlot).toBe('setting');
    expect(hotspot('setting').dataset.active).toBe('true');

    key('ArrowRight', first);
    const second = options()[1]!;
    expect(document.activeElement).toBe(second);
    expect(second.dataset.active).toBe('true');

    key('End', second);
    const last = options().at(-1)!;
    expect(document.activeElement).toBe(last);
    key('Home', last);
    expect(document.activeElement).toBe(first);

    key('Enter', first);
    expect(hotspot('setting').dataset.pinned).toBe('true');
    expect(first.getAttribute('aria-selected')).toBe('true');
    expect(options().filter((option) => option.tabIndex === 0)).toEqual([first]);
  });

  it('holds the pointer preview across the gaps between tiles', () => {
    renderRibbon();
    const list = screen.getByRole('listbox', { name: 'Room signs' });
    const [first, second] = options();
    fireEvent.pointerEnter(first!);
    expect(first!.dataset.active).toBe('true');
    // Into the gap: the pointer is over the strip, between two tiles.
    fireEvent.pointerOut(first!, { relatedTarget: list });
    expect(first!.dataset.active).toBe('true');
    expect(hotspot('setting').dataset.active).toBe('true');
    fireEvent.pointerOut(list, { relatedTarget: second! });
    expect(second!.dataset.active).toBe('true');
    expect(first!.dataset.active).toBe('false');
    // Off the strip altogether.
    fireEvent.pointerOut(second!, { relatedTarget: document.body });
    expect(options().filter((option) => option.dataset.active === 'true')).toHaveLength(0);
  });

  it('groups the tiles by lane, one label over each run', () => {
    renderRibbon();
    const lanes = options().map((option) => option.dataset.lane as SignLane);
    const runs = SIGN_LANES.filter((lane) => lanes.includes(lane));
    expect(lanes).toEqual(runs.flatMap((lane) => lanes.filter((each) => each === lane)));
    expect(
      [...document.querySelectorAll('.mroom-sigrib__lane')].map((label) => label.textContent),
    ).toEqual(runs.map((lane) => SIGN_LANE_LABEL[lane]));
  });

  it('reaches the cues the number keys cannot', () => {
    const fact = derivedScene.facts[0]!;
    const hotspot = derivedScene.hotspots[0]!;
    const extraFacts = Array.from({ length: 12 }, (_, index) => ({
      ...fact,
      id: `overflow-cue-${index}`,
      label: `Overflow cue ${index}`,
      value: `Overflow value ${index}`,
    }));
    const extraHotspots = extraFacts.map((entry, index) => ({
      ...hotspot,
      id: `overflow-hotspot-${index}`,
      factId: entry.id,
    }));
    renderRibbon({
      ...derivedScene,
      facts: [...derivedScene.facts, ...extraFacts],
      hotspots: [...derivedScene.hotspots, ...extraHotspots],
    });
    expect(options().length).toBeGreaterThanOrEqual(12);
    const beyond = options().find(
      (option) => Number(option.getAttribute('aria-label')!.split('.')[0]) > 9,
    )!;
    fireEvent.click(beyond);
    expect(beyond.getAttribute('aria-selected')).toBe('true');
    const pinned = document.querySelector<HTMLElement>(
      '.memory-room-photo-stage__hotspot[data-pinned="true"]',
    );
    expect(pinned?.dataset.mroomSlot).toBe(beyond.dataset.mroomSlot);
    const number = pinned!.querySelector('small')!.textContent;
    expect(Number(number)).toBeGreaterThan(9);
    expect(beyond.getAttribute('aria-label')).toMatch(new RegExp(`^${number}\\. `));
  });

  it('spotlights a lane from its legend', () => {
    renderRibbon();
    const door = screen.getByRole('button', { name: 'Spotlight the Door lane' });
    expect(door.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(door);
    expect(screen.getByTestId('lane-focus').textContent).toBe('door');
    expect(door.getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(door);
    expect(screen.getByTestId('lane-focus').textContent).toBe('');
  });

  it('scrubs the walk and shows where it is', () => {
    renderRibbon();
    key('w');
    expect(document.querySelector('.mroom-sigrib__count')?.textContent).toMatch(/^1 \/ /);
    expect(options()[0]!.dataset.current).toBe('true');
    // The walk goes in read order; the oddity is its fourth cue, wherever its lane sits.
    const oddity = options().find((option) => option.dataset.mroomSlot === 'oddity')!;
    fireEvent.click(oddity);
    expect(document.querySelector('.mroom-sigrib__count')?.textContent).toMatch(/^4 \/ /);
    expect(oddity.dataset.current).toBe('true');
    expect(oddity.tabIndex).toBe(0);
    expect(options().filter((option) => option.dataset.current === 'true')).toEqual([oddity]);
    fireEvent.click(screen.getByRole('button', { name: 'Stop the walk' }));
    expect(document.querySelector('.mroom-sigrib__count')).toBeNull();
  });

  it('ends the walk on the done beat with the recall handoff', () => {
    renderRibbon();
    key('w');
    const count = options().length;
    for (let step = 0; step < count; step += 1) {
      const next = screen.getByRole('button', {
        name: step + 1 === count ? 'Finish the walk' : 'Next cue',
      });
      act(() => next.focus());
      fireEvent.click(next);
    }
    expect(screen.getByText('Sentence walked')).toBeTruthy();
    // The transport went out from under the focus; the done beat takes it.
    expect(document.activeElement).toBe(screen.getByRole('button', { name: /Recall it/ }));
    const dismiss = screen.getByRole('button', { name: 'Dismiss' });
    act(() => dismiss.focus());
    fireEvent.click(dismiss);
    expect(screen.queryByText('Sentence walked')).toBeNull();
    expect(document.activeElement).toBe(options().find((option) => option.tabIndex === 0));
  });

  it('keeps keyboard focus in the transport when Previous reaches the first cue', () => {
    renderRibbon();
    key('w');
    fireEvent.click(screen.getByRole('button', { name: 'Next cue' }));
    const previous = screen.getByRole('button', { name: 'Previous cue' });
    act(() => previous.focus());
    fireEvent.click(previous);
    expect(document.querySelector('.mroom-sigrib__count')?.textContent).toMatch(/^1 \/ /);
    expect((previous as HTMLButtonElement).disabled).toBe(true);
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Next cue' }));
  });

  it('leaves the focus alone when the walk was run from the keys', () => {
    renderRibbon();
    key('w');
    key('Escape');
    expect(document.querySelector('.mroom-sigrib__count')).toBeNull();
    expect(document.activeElement).toBe(document.body);
  });

  it('hides every sign while the room is recalled', () => {
    renderRibbon();
    key('r');
    expect(screen.getByText('Signs are hidden while you recall.')).toBeTruthy();
    expect(screen.queryAllByRole('option')).toHaveLength(0);
    expect(screen.queryByRole('group', { name: 'Lane spotlight' })).toBeNull();
  });

  it('refuses to preview or pin while the dots are sealed', () => {
    renderRibbon(measuredScene);
    expect(options().length).toBeGreaterThan(0);
    key('d');
    expect(document.querySelectorAll('.memory-room-photo-stage__hotspot')).toHaveLength(0);
    // The tiles would be answers the drill refuses to show: the strip folds
    // to a note rather than offering tiles that do nothing.
    expect(screen.queryAllByRole('option')).toHaveLength(0);
    expect(screen.getByText('Signs return after you place the dots.')).toBeTruthy();
    expect(screen.queryByRole('group', { name: 'Lane spotlight' })).toBeNull();
  });

  it('says a written plate is in review rather than that it has no signs', () => {
    render(
      <Harness scene={{ ...derivedScene, status: 'needs-review' }}>
        <SignRibbon />
      </Harness>,
    );
    expect(screen.getByText('This plate’s signs are written and still in review.')).toBeTruthy();
    expect(within(document.body).queryAllByRole('option')).toHaveLength(0);
  });
});
