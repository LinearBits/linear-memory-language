/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// The catalog's kinship graph is not the subject: this suite is about what the
// drill does with the pair it is handed.
const similar = vi.hoisted(() => ({
  list: [] as { itemId: string; relation: string; relationLabel: string }[],
}));
const personalization = vi.hoisted(() => ({
  canMark: true,
  canSave: true,
  savesToAccount: true,
  needsSignIn: true,
  pending: false,
  planUnresolved: false,
  requireAccount: vi.fn(),
}));
vi.mock('@/hooks/usePersonalizationAccess', () => ({
  usePersonalizationAccess: () => personalization,
}));
vi.mock('@/content/similarProblems', () => ({
  similarProblemsFor: () => similar.list,
  useSimilarProblems: () => similar.list,
}));

// The real view assembles paintings from the room payload API. The drill only
// owes the panes a plate and a scene, so both are supplied here — and mocking
// it keeps the round, not the network, in charge of what each pane shows.
vi.mock('./useMemoryRoomView', () => ({
  useMemoryRoomView: (door: MemoryRoomDoor) => viewFor(door),
}));

import type { MemoryRoomSceneSpec } from '../rooms';
import type { ProblemMemoryRoom } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import { drillScoresFor, resetMemoryRoomDrillScoresForTests } from '../rooms/house';
import { ConfusionPairsDrill } from './ConfusionPairsDrill';
import type { MemoryRoomView } from './useMemoryRoomView';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';

function doorAt(itemId: string, title: string, ordinal: number): MemoryRoomDoor {
  return {
    itemId,
    pluginId: undefined,
    title,
    difficulty: 'Medium',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'searching',
    topicTitle: 'Searching',
    ordinal,
    roomKey: itemId,
  };
}

const HERE = doorAt('two-sum-sorted', 'Two sum II (sorted)', 1);
const KIN_A = doorAt('three-sum-core', 'Three sum', 2);
const KIN_B = doorAt('container-water', 'Container with most water', 3);

function roomFor(door: MemoryRoomDoor): ProblemMemoryRoom {
  return {
    id: 'problem',
    kind: 'problem',
    sceneId: 'problem',
    name: `${door.title} room`,
    variant: null,
    blurb: 'A room.',
    imageLogicalPath: `rooms/${door.itemId}.webp`,
    imageAssetKey: `rooms/${door.itemId}.abc.webp`,
    imageWidth: 1024,
    imageHeight: 1024,
    imageUrl: `https://cdn.test/${door.itemId}.webp`,
    gifUrl: null,
    videoUrl: null,
  };
}

function sceneFor(door: MemoryRoomDoor): MemoryRoomSceneSpec {
  return {
    key: door.itemId,
    assetPath: `rooms/${door.itemId}.webp`,
    title: door.title,
    roomName: `${door.title} room`,
    kindLabel: 'Problem room',
    encoding: 'a five word turn',
    grammar: 'v2.0',
    verification: 'catalog',
    status: 'needs-review',
    plateAlignment: 'aligned',
    characters: [],
    facts: [],
    hotspots: [],
  };
}

function viewFor(door: MemoryRoomDoor): MemoryRoomView {
  return {
    door,
    rooms: [roomFor(door)],
    room: roomFor(door),
    roomIndex: 0,
    scene: sceneFor(door),
    payload: null,
    payloadLoading: false,
    payloadError: null,
  };
}

function walkOf(doors: readonly MemoryRoomDoor[], withheld = 0): EntitledMemoryRoomWalk {
  return {
    ...buildMemoryRoomWalk(doors),
    total: doors.length + withheld,
    withheld,
    freeAccountRooms: doors.length,
    freeAccountDoors: doors,
    limit: withheld ? 'plan' : 'none',
  };
}

function renderDrill(walk: EntitledMemoryRoomWalk, onOpen = vi.fn()) {
  render(<ConfusionPairsDrill door={HERE} walk={walk} onOpen={onOpen} />);
  return onOpen;
}

beforeEach(() => {
  similar.list = [
    { itemId: KIN_A.itemId, relation: 'pattern', relationLabel: 'Same pattern' },
    { itemId: KIN_B.itemId, relation: 'technique', relationLabel: 'Same technique' },
  ];
  // Every draw takes the first option: decoy A, the open door on the left, and
  // the open door as the room being named.
  vi.spyOn(Math, 'random').mockReturnValue(0);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  resetMemoryRoomDrillScoresForTests();
  localStorage.clear();
  personalization.canMark = true;
  personalization.canSave = true;
  personalization.savesToAccount = true;
  personalization.needsSignIn = true;
  personalization.pending = false;
  personalization.planUnresolved = false;
  personalization.requireAccount.mockClear();
});

describe('ConfusionPairsDrill', () => {
  it('shows two plates named only A and B, with the decoy title withheld', () => {
    renderDrill(walkOf([HERE, KIN_A, KIN_B]));

    expect(screen.getByRole('figure', { name: 'Room A' })).toBeTruthy();
    expect(screen.getByRole('figure', { name: 'Room B' })).toBeTruthy();
    // The prompt names one room; the other must stay anonymous or the pair is
    // decided by reading rather than by remembering.
    expect(screen.queryByText(KIN_A.title)).toBeNull();
    expect(screen.getByRole('radiogroup')).toBeTruthy();
  });

  it('grades a right answer, reveals both titles and files the score', () => {
    renderDrill(walkOf([HERE, KIN_A, KIN_B]));

    fireEvent.click(screen.getByRole('radio', { name: 'Room A' }));

    expect(screen.getByRole('status').textContent).toContain(`Room A is ${HERE.title}`);
    expect(screen.getByText(KIN_A.title)).toBeTruthy();
    expect(screen.getByText('1 of 1 right on this room.')).toBeTruthy();
    expect(drillScoresFor(HERE.itemId)).toEqual([
      expect.objectContaining({ kind: 'pairs', score: 1, rounds: 1 }),
    ]);
  });

  it('grades a wrong answer against the room that was named', () => {
    renderDrill(walkOf([HERE, KIN_A, KIN_B]));

    fireEvent.click(screen.getByRole('radio', { name: 'Room B' }));

    expect(screen.getByRole('status').textContent).toContain(`${HERE.title} is Room A`);
    expect(screen.getByText('0 of 1 right on this room.')).toBeTruthy();
    // The evidence belongs to the room the round probed, not to the decoy.
    expect(drillScoresFor(HERE.itemId)).toEqual([
      expect.objectContaining({ kind: 'pairs', score: 0 }),
    ]);
    expect(drillScoresFor(KIN_A.itemId)).toEqual([]);
  });

  it('will not re-grade a round whose titles are already showing', () => {
    renderDrill(walkOf([HERE, KIN_A, KIN_B]));

    fireEvent.click(screen.getByRole('radio', { name: 'Room B' }));
    fireEvent.click(screen.getByRole('radio', { name: 'Room A' }));

    expect(screen.getByText('0 of 1 right on this room.')).toBeTruthy();
    expect(drillScoresFor(HERE.itemId)).toHaveLength(1);
    expect(screen.getByRole('radiogroup').getAttribute('aria-readonly')).toBe('true');
  });

  it('opens the room that was named', () => {
    const onOpen = renderDrill(walkOf([HERE, KIN_A, KIN_B]));

    fireEvent.click(screen.getByRole('radio', { name: 'Room A' }));
    fireEvent.click(screen.getByRole('button', { name: `Open ${HERE.title}` }));

    expect(onOpen).toHaveBeenCalledWith(HERE.itemId);
  });

  it('deals a fresh round on Again, keeping the tally for this room', () => {
    renderDrill(walkOf([HERE, KIN_A, KIN_B]));

    fireEvent.click(screen.getByRole('radio', { name: 'Room A' }));
    // The last draw of a round decides which of the pair is named, so a new
    // deal can ask for the decoy instead.
    vi.spyOn(Math, 'random').mockReturnValue(0.9);
    fireEvent.click(screen.getByRole('button', { name: 'Again' }));

    expect(screen.getByRole('status').textContent).toBe('');
    expect(screen.getByText('1 of 1 right on this room.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Again' })).toBeNull();
    // Asked for the decoy this time, so the OPEN door is now the hidden one.
    expect(screen.getByText(KIN_B.title)).toBeTruthy();
    expect(screen.queryByText(HERE.title)).toBeNull();
  });

  it('deals the pair it was asked for first, even from outside its kin window', () => {
    const outside = doorAt('valid-palindrome', 'Valid palindrome', 4);
    // Every random draw would otherwise land on the first kin, Three sum.
    render(
      <ConfusionPairsDrill
        door={HERE}
        walk={walkOf([HERE, KIN_A, KIN_B])}
        decoy={outside}
        onOpen={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole('radio', { name: 'Room A' }));
    expect(screen.getByText(outside.title)).toBeTruthy();
    expect(screen.queryByText(KIN_A.title)).toBeNull();

    // Later rounds draw from the whole pool, the requested room included.
    vi.spyOn(Math, 'random').mockReturnValue(0.4);
    fireEvent.click(screen.getByRole('button', { name: 'Again' }));
    fireEvent.click(screen.getByRole('radio', { name: 'Room A' }));
    expect(screen.getByText(KIN_A.title)).toBeTruthy();
  });

  it('says so honestly when the house holds no pair', () => {
    similar.list = [];
    renderDrill(walkOf([HERE]));

    expect(screen.getByText(/no second plate to mistake it for/)).toBeTruthy();
    expect(screen.queryByRole('radiogroup')).toBeNull();
  });

  it('does not use a curriculum neighbour as a solved-alike decoy', () => {
    similar.list = [{ itemId: KIN_A.itemId, relation: 'curriculum', relationLabel: 'Next up' }];
    renderDrill(walkOf([HERE, KIN_A]));

    expect(screen.getByText(/no second plate to mistake it for/)).toBeTruthy();
    expect(screen.queryByRole('radiogroup')).toBeNull();
  });

  it('deals its first round once a pool that opened empty fills in', () => {
    // The kinship map and the entitled walk both land after mount.
    similar.list = [];
    const { rerender } = render(
      <ConfusionPairsDrill door={HERE} walk={walkOf([HERE])} onOpen={vi.fn()} />,
    );
    expect(screen.getByText(/no second plate to mistake it for/)).toBeTruthy();

    similar.list = [{ itemId: KIN_A.itemId, relation: 'pattern', relationLabel: 'Same pattern' }];
    rerender(<ConfusionPairsDrill door={HERE} walk={walkOf([HERE, KIN_A])} onOpen={vi.fn()} />);
    expect(screen.getByRole('radiogroup')).toBeTruthy();
    expect(screen.getByRole('figure', { name: 'Room B' })).toBeTruthy();
  });

  it('admits that withheld rooms narrowed the pool', () => {
    // The neighbour exists but this viewer's walk does not carry it, and a
    // plate you cannot open cannot be shown as a decoy.
    renderDrill(walkOf([HERE], 2));

    expect(screen.getByText(/Rooms you have not unlocked are left out/)).toBeTruthy();
  });

  it('keeps a guest drill in this browser and offers the account with Pro after answering', () => {
    personalization.canMark = false;
    personalization.savesToAccount = false;
    renderDrill(walkOf([HERE, KIN_A, KIN_B]));
    expect(screen.queryByRole('button', { name: /save drill scores/i })).toBeNull();

    fireEvent.click(screen.getByRole('radio', { name: 'Room A' }));
    expect(drillScoresFor(HERE.itemId)).toHaveLength(1);
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Sign in and get Pro to save drill scores to your account',
      }),
    );
    expect(personalization.requireAccount).toHaveBeenCalledTimes(1);
  });

  it('redeals with the newly requested decoy when the pair changes on the same door', () => {
    const secondDecoy = doorAt('valid-palindrome', 'Valid palindrome', 4);
    const { rerender } = render(
      <ConfusionPairsDrill
        door={HERE}
        walk={walkOf([HERE, KIN_A, KIN_B, secondDecoy])}
        decoy={KIN_A}
        onOpen={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole('radio', { name: 'Room A' }));
    expect(screen.getByText(KIN_A.title)).toBeTruthy();

    rerender(
      <ConfusionPairsDrill
        door={HERE}
        walk={walkOf([HERE, KIN_A, KIN_B, secondDecoy])}
        decoy={secondDecoy}
        onOpen={vi.fn()}
      />,
    );
    expect(screen.getByRole('status').textContent).toBe('');
    fireEvent.click(screen.getByRole('radio', { name: 'Room A' }));
    expect(screen.getByText(secondDecoy.title)).toBeTruthy();
    expect(screen.queryByText(KIN_A.title)).toBeNull();
  });
});
