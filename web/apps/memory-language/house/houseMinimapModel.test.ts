import { describe, expect, it } from 'vitest';
import {
  countWalkedDoors,
  doorCountLabel,
  groupHouse,
  houseWalkedLabel,
  minimapDoorState,
  walkedRoomIds,
} from './houseMinimapModel';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

function door(
  itemId: string,
  courseId: string,
  topicId: string,
  overrides: Partial<MemoryRoomDoor> = {},
): MemoryRoomDoor {
  return {
    itemId,
    pluginId: undefined,
    title: itemId,
    difficulty: 'Easy',
    courseId,
    courseTitle: courseId.toUpperCase(),
    topicId,
    topicTitle: topicId.toUpperCase(),
    ordinal: 0,
    roomKey: itemId,
    ...overrides,
  };
}

const HOUSE = buildMemoryRoomWalk([
  door('a1', 'arrays', 'scanning'),
  door('a2', 'arrays', 'scanning'),
  door('a3', 'arrays', 'searching'),
  door('g1', 'graphs', 'traversal'),
]).doors;

describe('groupHouse', () => {
  it('groups the walk into wings and floors in house order', () => {
    const model = groupHouse(HOUSE);

    expect(model.wings.map((wing) => wing.courseId)).toEqual(['arrays', 'graphs']);
    expect(model.wings[0]!.floors.map((floor) => floor.topicId)).toEqual(['scanning', 'searching']);
    expect(model.wings[0]!.floors[0]!.doors.map((entry) => entry.door.itemId)).toEqual([
      'a1',
      'a2',
    ]);
    expect(model.doors).toBe(4);
    expect(model.open).toBe(4);
    expect(model.firstOpenId).toBe('a1');
  });

  it('draws the whole house but marks the doors outside the walk closed', () => {
    // The entitled walk is two doors; the map still has to describe a
    // four-door building or it is not a map of this house.
    const walk = buildMemoryRoomWalk([HOUSE[1]!, HOUSE[3]!]).doors;
    const model = groupHouse(walk, HOUSE);

    expect(model.doors).toBe(4);
    expect(model.open).toBe(2);
    expect(model.firstOpenId).toBe('a2');

    const states = model.wings.flatMap((wing) =>
      wing.floors.flatMap((floor) =>
        floor.doors.map((entry) => [entry.door.itemId, entry.open] as const),
      ),
    );
    expect(states).toEqual([
      ['a1', false],
      ['a2', true],
      ['a3', false],
      ['g1', true],
    ]);
  });

  it('carries this viewer’s ordinal on an open door, never the house one', () => {
    // A narrowed walk re-stamps ordinals, and the mark is a link: showing the
    // house number would send the pager to a different room.
    const walk = buildMemoryRoomWalk([HOUSE[3]!]).doors;
    const model = groupHouse(walk, HOUSE);
    const marks = model.wings.flatMap((wing) => wing.floors.flatMap((floor) => floor.doors));

    expect(marks.find((entry) => entry.door.itemId === 'g1')!.door.ordinal).toBe(1);
    // The closed doors keep their house objects, which the component never
    // numbers.
    expect(marks.find((entry) => entry.door.itemId === 'a1')!.open).toBe(false);
  });

  it('matches the walk to the house by room key, not item id', () => {
    // One authored room answers to a curated id and its imported twin's id.
    const twin = door('a1-imported', 'arrays', 'scanning', { roomKey: 'a1' });
    const model = groupHouse(buildMemoryRoomWalk([twin]).doors, HOUSE);

    const scanning = model.wings[0]!.floors[0]!;
    expect(scanning.doors).toHaveLength(2);
    expect(scanning.open).toBe(1);
    expect(scanning.doors[0]!.door.itemId).toBe('a1-imported');
  });

  it('keeps one wing per course even if its doors are not contiguous', () => {
    const scattered = buildMemoryRoomWalk([
      door('a1', 'arrays', 'scanning'),
      door('g1', 'graphs', 'traversal'),
      door('a2', 'arrays', 'scanning'),
    ]).doors;
    const model = groupHouse(scattered);

    expect(model.wings.map((wing) => wing.courseId)).toEqual(['arrays', 'graphs']);
    expect(model.wings[0]!.doors).toBe(2);
  });

  it('falls back to the walk when no house is supplied', () => {
    const model = groupHouse([HOUSE[0]!]);
    expect(model.doors).toBe(1);
    expect(model.open).toBe(1);
  });

  it('is empty for an empty house', () => {
    expect(groupHouse([]).wings).toEqual([]);
    expect(groupHouse([], []).firstOpenId).toBeUndefined();
  });
});

describe('walkedRoomIds', () => {
  it('counts a room walked on either kind of evidence', () => {
    const ids = walkedRoomIds({ a1: [{}], a2: [] }, { a3: [{}, {}] });
    expect([...ids].sort()).toEqual(['a1', 'a3']);
  });
});

describe('minimapDoorState', () => {
  const open = { door: HOUSE[0]!, open: true };
  const shut = { door: HOUSE[1]!, open: false };

  it('reads closed before anything else', () => {
    // A door outside the walk cannot be the open room, and its history is not
    // what the mark is reporting.
    expect(minimapDoorState(shut, 'a2', new Set(['a2']))).toBe('locked');
  });

  it('separates the open room from walked and fresh ones', () => {
    expect(minimapDoorState(open, 'a1', new Set())).toBe('current');
    expect(minimapDoorState(open, 'a2', new Set(['a1']))).toBe('walked');
    expect(minimapDoorState(open, 'a2', new Set())).toBe('fresh');
  });
});

describe('countWalkedDoors', () => {
  it('counts history across the map, whether or not the door still opens', () => {
    const model = groupHouse(buildMemoryRoomWalk([HOUSE[0]!]).doors, HOUSE);
    expect(countWalkedDoors(model, new Set(['a1', 'g1', 'not-a-room']))).toBe(2);
  });
});

describe('a door that carries a legacy alias', () => {
  // The logs fold `imp-26-subsets` into `subsets`; the door is the same room.
  const alias = buildMemoryRoomWalk([door('imp-26-subsets', 'arrays', 'scanning')]).doors;
  const walked = walkedRoomIds({ subsets: [{}] });

  it('reads walked by its canonical log id', () => {
    expect(minimapDoorState({ door: alias[0]!, open: true }, null, walked)).toBe('walked');
  });

  it('is counted by its canonical log id', () => {
    expect(countWalkedDoors(groupHouse(alias, alias), walked)).toBe(1);
  });
});

describe('labels', () => {
  it('says how many doors, and how many of them this viewer may open', () => {
    expect(doorCountLabel(12, 12)).toBe('12 doors');
    expect(doorCountLabel(3, 12)).toBe('3 of 12 doors');
    expect(doorCountLabel(1, 1)).toBe('1 door');
  });

  it('states progress without claiming more than a log row proves', () => {
    expect(houseWalkedLabel(118, 381, 0)).toBe('118 of 381 doors walked');
    expect(houseWalkedLabel(1, 381, 357)).toBe('1 of 381 doors walked · 357 locked');
  });
});
