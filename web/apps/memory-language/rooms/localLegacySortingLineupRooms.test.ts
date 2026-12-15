import { describe, expect, it } from 'vitest';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import {
  buildLegacySortingLineupRoom,
  resolveLocalSortingLineupRooms,
  withLegacySortingLineupScene,
} from './localLegacySortingLineupRooms';

const published = [
  { id: 'problem-extended' },
  { id: 'problem-alternate-visual-cue' },
] as ProblemMemoryRoom[];
const depthPreview = { id: 'arrays-insertion-sort-depth-v3-2026-10-27' } as ProblemMemoryRoom;
const base: MemoryRoomSceneSpec = {
  key: 'test',
  assetPath: 'test',
  title: 'test',
  roomName: 'test',
  kindLabel: 'Problem room',
  encoding: 'test',
  grammar: 'v3.1',
  verification: 'authored',
  status: 'verified',
  characters: [],
  facts: [],
  hotspots: [],
};

describe('local legacy sorting lineup previews', () => {
  it.each(['insertion-sort', 'selection-sort'])(
    '%s replaces only the gray extended plate in local rooms',
    (id) => {
      const replacement = buildLegacySortingLineupRoom(id);
      expect(replacement).not.toBeNull();
      const ids = resolveLocalSortingLineupRooms(depthPreview, replacement, published).map(
        (room) => room.id,
      );
      expect(ids).toEqual(['problem-alternate-visual-cue', depthPreview.id, replacement!.id]);
      expect(replacement?.imageUrl).toContain(`/legacy-${id}-lineup-v4-2026-10-28.png`);
    },
  );

  it('leaves public rooms intact when no local revision exists', () => {
    expect(resolveLocalSortingLineupRooms(null, null, published)).toEqual(published);
    expect(resolveLocalSortingLineupRooms(depthPreview, null, published).at(-1)?.id).toBe(
      depthPreview.id,
    );
    expect(buildLegacySortingLineupRoom('bubble-sort')).toBeNull();
  });

  it('keeps the legacy performer and canonical lineup in each scene', () => {
    const insertion = withLegacySortingLineupScene(base, 'insertion-sort');
    const selection = withLegacySortingLineupScene(base, 'selection-sort');
    expect(insertion.characters.map((character) => character.id)).toEqual([
      'bruno',
      'dex',
      'ness',
      'tya',
    ]);
    expect(selection.characters.map((character) => character.id)).toEqual([
      'ness',
      'dex',
      'tya',
      'ben',
    ]);
    expect(insertion.facts.at(-1)?.value).toContain('1,2,5,8,9,3');
    expect(selection.facts.at(-1)?.value).toContain('1,2,8,5,9,3');
  });
});
