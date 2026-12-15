import { describe, expect, it } from 'vitest';
import { libraryTotals, paletteStyle } from './library';
import { PALACES } from './palaces';

describe('library totals', () => {
  it('adds up worlds, rooms, and scenes', () => {
    const totals = libraryTotals(PALACES, {});
    expect(totals.worlds).toBe(PALACES.length);
    expect(totals.rooms).toBe(PALACES.reduce((sum, palace) => sum + palace.rooms.length, 0));
    expect(totals.scenes).toBe(65);
    expect(totals.remembered).toBe(0);
  });

  it('counts remembered scenes only for palaces in the library', () => {
    const [first, second] = PALACES;
    const totals = libraryTotals(PALACES, { [first!.id]: 3, [second!.id]: 2, retired: 9 });
    expect(totals.remembered).toBe(5);
  });

  it('is empty for an empty library', () => {
    expect(libraryTotals([], { anything: 4 })).toEqual({
      worlds: 0,
      rooms: 0,
      scenes: 0,
      remembered: 0,
    });
  });
});

describe('palette style', () => {
  it('exposes the palace colours as custom properties', () => {
    const palace = PALACES[0]!;
    expect(paletteStyle(palace)).toEqual({
      '--palace-accent': palace.palette.accent,
      '--palace-glow': palace.palette.glow,
      '--palace-surface': palace.palette.surface,
    });
  });
});
