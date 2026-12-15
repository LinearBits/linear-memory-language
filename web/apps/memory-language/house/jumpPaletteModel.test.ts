/** @vitest-environment happy-dom */
import { afterEach, describe, expect, it } from 'vitest';
import {
  MEMORY_ROOMS_JUMP_RECENTS_KEY,
  doorMatchesJumpFacets,
  jumpRecents,
  jumpScopeSuggestion,
  parseActionQuery,
  parseJumpQuery,
  rankActions,
  rankJumpDoors,
  recentDoorsFirst,
  rememberJump,
  resetJumpRecentsForTests,
} from './jumpPaletteModel';
import {
  buildMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

function door(over: Partial<MemoryRoomDoor> & Pick<MemoryRoomDoor, 'itemId' | 'title'>) {
  return {
    pluginId: undefined,
    difficulty: 'Easy',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'two-pointers',
    topicTitle: 'Two pointers',
    ordinal: 1,
    roomKey: over.itemId,
    ...over,
  } satisfies MemoryRoomDoor;
}

const TWO_SUM = door({ itemId: 'two-sum', title: 'Two sum', ordinal: 1 });
const REVERSE = door({ itemId: 'reverse-string', title: 'Reverse string', ordinal: 2 });
const CLONE = door({
  itemId: 'clone-graph',
  title: 'Clone graph',
  difficulty: 'Medium',
  courseId: 'graphs',
  courseTitle: 'Graphs',
  topicId: 'traversal',
  topicTitle: 'Traversal',
  ordinal: 3,
});
const ISLANDS = door({
  itemId: 'number-of-islands',
  title: 'Number of islands',
  difficulty: undefined,
  courseId: 'graphs',
  courseTitle: 'Graphs',
  topicId: 'traversal',
  topicTitle: 'Traversal',
  ordinal: 4,
});
const HOUSE = [TWO_SUM, REVERSE, CLONE, ISLANDS];

afterEach(() => {
  resetJumpRecentsForTests();
  localStorage.clear();
});

describe('temporary jump recents', () => {
  it('keeps free recents separate from saved recents', () => {
    rememberJump('saved');
    rememberJump('temporary', false);
    expect(jumpRecents(false)).toEqual(['temporary']);
    expect(jumpRecents()).toEqual(['saved']);
  });
});

describe('parseJumpQuery', () => {
  it('keeps a plain query whole', () => {
    expect(parseJumpQuery('  two sum ')).toEqual({ terms: 'two sum', facets: {} });
  });

  it('reads leading wing, floor and difficulty tokens', () => {
    expect(parseJumpQuery('wing:Graphs floor:Traversal hard clone')).toEqual({
      terms: 'clone',
      facets: { wing: 'graphs', floor: 'traversal', difficulty: 'hard' },
    });
  });

  it('stops at the first token that is not a filter', () => {
    // "hard" here is part of what the learner is searching for, not a filter —
    // the leading-only rule is what keeps that distinction possible.
    const parsed = parseJumpQuery('problems hard');
    expect(parsed.terms).toBe('problems hard');
    expect(parsed.facets).toEqual({});
  });

  it('ignores unknown keys and empty values', () => {
    expect(parseJumpQuery('course:arrays two')).toEqual({
      terms: 'course:arrays two',
      facets: {},
    });
    expect(parseJumpQuery('floor: two')).toEqual({ terms: 'floor: two', facets: {} });
  });
});

describe('doorMatchesJumpFacets', () => {
  it('matches a place on either its name or its id, punctuation aside', () => {
    expect(doorMatchesJumpFacets(TWO_SUM, { floor: 'twopointers' })).toBe(true);
    expect(doorMatchesJumpFacets(TWO_SUM, { wing: 'arr' })).toBe(true);
    expect(doorMatchesJumpFacets(TWO_SUM, { wing: 'graphs' })).toBe(false);
  });

  it('leaves a door with no difficulty out of every difficulty filter', () => {
    expect(doorMatchesJumpFacets(ISLANDS, { difficulty: 'easy' })).toBe(false);
    expect(doorMatchesJumpFacets(TWO_SUM, { difficulty: 'easy' })).toBe(true);
  });
});

describe('rankJumpDoors', () => {
  it('keeps source order when nothing is typed', () => {
    expect(rankJumpDoors(HOUSE, parseJumpQuery('')).doors.map((d) => d.itemId)).toEqual([
      'two-sum',
      'reverse-string',
      'clone-graph',
      'number-of-islands',
    ]);
  });

  it('honours the limit, and still reports how many matched', () => {
    const ranked = rankJumpDoors(HOUSE, parseJumpQuery(''), 2);
    expect(ranked.doors).toHaveLength(2);
    // The cap is a display budget, not an answer about the house — the palette
    // prints "2 of 4" off this, never "2 doors".
    expect(ranked.matched).toBe(HOUSE.length);
  });

  it('reports the true match count when the cap bites on a scored query', () => {
    const ranked = rankJumpDoors(HOUSE, parseJumpQuery('graph'), 1);
    expect(ranked.doors).toHaveLength(1);
    expect(ranked.matched).toBe(2);
  });

  it('ranks a title hit above a place-only hit and drops non-matches', () => {
    const ranked = rankJumpDoors(HOUSE, parseJumpQuery('graph'));
    expect(ranked.doors.map((d) => d.itemId)).toEqual(['clone-graph', 'number-of-islands']);
  });

  it('filters by facet before ranking', () => {
    const ranked = rankJumpDoors(HOUSE, parseJumpQuery('wing:arrays s'));
    expect(ranked.doors.every((d) => d.courseId === 'arrays')).toBe(true);
  });

  it('finds a room across punctuation', () => {
    expect(rankJumpDoors(HOUSE, parseJumpQuery('twosum')).doors.map((d) => d.itemId)).toEqual([
      'two-sum',
    ]);
  });
});

describe('recentDoorsFirst', () => {
  const house = buildMemoryRoomWalk(HOUSE);

  it('is house order when nothing has been jumped to', () => {
    expect(recentDoorsFirst(house, [])).toBe(house.doors);
  });

  it('lifts remembered doors without dropping the rest', () => {
    expect(recentDoorsFirst(house, ['clone-graph', 'reverse-string']).map((d) => d.itemId)).toEqual(
      ['clone-graph', 'reverse-string', 'two-sum', 'number-of-islands'],
    );
  });

  it('ignores ids the house no longer holds', () => {
    expect(recentDoorsFirst(house, ['retired-room']).map((d) => d.itemId)).toEqual(
      house.doors.map((d) => d.itemId),
    );
  });
});

describe('jumpScopeSuggestion', () => {
  it('offers the one wing a filter names, counted house-wide', () => {
    expect(jumpScopeSuggestion(HOUSE, { wing: 'graphs' })).toEqual({
      scope: { kind: 'course', id: 'graphs' },
      label: 'Graphs',
      doors: 2,
    });
  });

  it('offers nothing when the filter names more than one place', () => {
    // "a" is in both wing titles; an offer to walk the wrong wing is worse than
    // no offer at all.
    expect(jumpScopeSuggestion(HOUSE, { wing: 'a' })).toBeNull();
  });

  it('prefers the floor when the query names a wing and a floor', () => {
    expect(jumpScopeSuggestion(HOUSE, { wing: 'graphs', floor: 'traversal' })?.scope).toEqual({
      kind: 'topic',
      id: 'traversal',
    });
  });

  it('offers a difficulty scope, skipping rooms with no difficulty', () => {
    expect(jumpScopeSuggestion(HOUSE, { difficulty: 'medium' })).toEqual({
      scope: { kind: 'difficulty', id: 'medium' },
      label: 'Medium',
      doors: 1,
    });
  });

  it('offers nothing for a place no door is on', () => {
    expect(jumpScopeSuggestion(HOUSE, { floor: 'basement' })).toBeNull();
  });
});

describe('jump recents', () => {
  it('remembers most recent first, promoting a repeat instead of duplicating it', () => {
    rememberJump('two-sum');
    rememberJump('clone-graph');
    rememberJump('two-sum');
    expect(jumpRecents()).toEqual(['two-sum', 'clone-graph']);
  });

  it('caps the list', () => {
    for (let index = 0; index < 10; index += 1) rememberJump(`room-${index}`);
    expect(jumpRecents()).toHaveLength(6);
    expect(jumpRecents()[0]).toBe('room-9');
  });

  it('reads nothing out of garbage', () => {
    localStorage.setItem(MEMORY_ROOMS_JUMP_RECENTS_KEY, '{"not":"an array"}');
    expect(jumpRecents()).toEqual([]);
    localStorage.setItem(MEMORY_ROOMS_JUMP_RECENTS_KEY, '[1, "two-sum", null]');
    expect(jumpRecents()).toEqual(['two-sum']);
  });
});

describe('jump actions', () => {
  const actions = [
    { id: 'blitz', label: 'Blitz sweep', group: 'Practice' },
    { id: 'spatial', label: 'Open Spatial', group: 'Room' },
    { id: 'due', label: 'Walk only rooms due today', group: 'House' },
    { id: 'similar', label: 'Open Similar', group: 'Room' },
    { id: 'house', label: 'Walk the whole house again', group: 'House' },
  ] as const;
  const ids = (list: readonly { id: string }[]) => list.map((action) => action.id);

  it('reads command mode off a leading >, and only a leading one', () => {
    expect(parseActionQuery('>')).toBe('');
    expect(parseActionQuery('  > Blitz  ')).toBe('blitz');
    expect(parseActionQuery('>walk due')).toBe('walk due');
    expect(parseActionQuery('two sum')).toBeNull();
    expect(parseActionQuery('a > b')).toBeNull();
    expect(parseActionQuery('')).toBeNull();
  });

  it('lists everything for a bare >, grouped Room, House, Practice in registration order', () => {
    expect(ids(rankActions(actions, ''))).toEqual(['spatial', 'similar', 'due', 'house', 'blitz']);
  });

  it('matches labels case-insensitively, every word somewhere in the label', () => {
    expect(ids(rankActions(actions, 'BLITZ'))).toEqual(['blitz']);
    expect(ids(rankActions(actions, 'open'))).toEqual(['spatial', 'similar']);
    expect(ids(rankActions(actions, 'walk due'))).toEqual(['due']);
    expect(ids(rankActions(actions, 'walk'))).toEqual(['due', 'house']);
    expect(rankActions(actions, 'teleport')).toEqual([]);
  });
});
