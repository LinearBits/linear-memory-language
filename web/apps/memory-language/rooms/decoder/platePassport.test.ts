import { describe, expect, it } from 'vitest';
import { platePassportRows, plateFileName } from './platePassport';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';

const base = {
  key: 'n-queens:primary',
  assetPath: 'memory-scenes/problems/backtracking/n-queens.webp',
  title: 'N-Queens',
  roomName: 'The Pruning Conservatory',
  kindLabel: 'Problem room',
  encoding: 'Ness places queens and cuts unsafe branches.',
  grammar: 'v2.0',
  verification: 'authored',
  status: 'verified',
  hasMotion: false,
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
    { id: 'rug', slot: 'rug', label: 'Rug', value: 'Hard red rug' },
  ],
  hotspots: [],
} satisfies MemoryRoomSceneSpec;

describe('platePassportRows', () => {
  it('prints the room facts by slot, with the cast and provenance beside them', () => {
    const passport = platePassportRows(base, true);
    expect(Object.fromEntries(passport.facts)).toMatchObject({
      Setting: 'The Pruning Conservatory',
      Action: 'Ness closes unsafe routes',
      Data: 'Not authored',
      'Difficulty rug': 'Hard red rug',
    });
    expect(passport.cast).toEqual(['Cast', 'Ness']);
    expect(passport.route).toEqual([
      'Route',
      'Memory House / Problem room / The Pruning Conservatory',
    ]);
    expect(passport.plate).toEqual(['Plate', 'n-queens.webp']);
    expect(passport.media).toEqual(['Media', 'Still image']);
    expect(passport.grammar).toEqual(['Grammar', 'v2.0']);
  });

  it('falls back to the catalog card for an unverified plate', () => {
    expect(platePassportRows(base, false).facts).toEqual([
      ['Room', 'The Pruning Conservatory'],
      ['Kind', 'Problem room'],
      ['Encoding', 'Ness places queens and cuts unsafe branches.'],
    ]);
  });

  it('names the plate by its variant, then its place in the set, then its file', () => {
    expect(platePassportRows({ ...base, variantLabel: 'Night plate' }, true).plate[1]).toBe(
      'Night plate',
    );
    expect(platePassportRows({ ...base, ordinal: 2, total: 3 }, true).plate[1]).toBe('2 of 3');
    expect(plateFileName('a/b/c.webp')).toBe('c.webp');
  });
});
