import { describe, expect, it } from 'vitest';
import type { MemoryRoomStudyControl } from '../../rooms/house';
import { CONSOLE_FACES } from './consoleContext';
import {
  COMPARE_CONTROLS,
  CONSOLE_CONTROL_GROUPS,
  DOSSIER_OMIT_TAB_IDS,
  FACE_KEY,
  FACE_LABEL,
  NO_LEADING_TABS,
  PAGE_KEY_ROWS,
  PAGE_STUDY_CONTROLS,
  PLATE_CONTROLS,
  PRACTICE_CONTROLS,
} from './consoleControls';

/** The letters and the `?` the study provider answers on its own. */
const PROVIDER_KEYS = ['a', 'r', 'f', 'c', 'w', 'n', 'd', '?', ...'123456789'];

describe('console controls', () => {
  it('gates the keys with exactly the union of the button groups', () => {
    expect(PAGE_STUDY_CONTROLS).toEqual([
      ...CONSOLE_CONTROL_GROUPS.plate,
      ...CONSOLE_CONTROL_GROUPS.practice,
      ...CONSOLE_CONTROL_GROUPS.console,
    ]);
    expect(PLATE_CONTROLS).toEqual(['annotations', 'immersive']);
    expect(PRACTICE_CONTROLS).toEqual(['walk', 'narrate', 'dots-drill', 'recall']);
  });

  it('offers no control the page has no home for', () => {
    for (const absent of ['language', 'clues', 'page'] as const) {
      expect(PAGE_STUDY_CONTROLS).not.toContain(absent);
    }
    expect(COMPARE_CONTROLS).toEqual([]);
  });

  it('gives every key-bearing control exactly one visible home', () => {
    const homes: readonly (readonly MemoryRoomStudyControl[])[] =
      Object.values(CONSOLE_CONTROL_GROUPS);
    for (const control of [
      'annotations',
      'immersive',
      'walk',
      'narrate',
      'dots-drill',
      'recall',
      'code',
    ] as const) {
      expect(homes.filter((group) => group.includes(control))).toHaveLength(1);
    }
    expect(new Set(PAGE_STUDY_CONTROLS).size).toBe(PAGE_STUDY_CONTROLS.length);
  });

  it("keeps the page's own keys clear of the provider's", () => {
    const keys = PAGE_KEY_ROWS.flatMap((row) =>
      row.keys
        .split(/\s+or\s+|\s+/)
        .filter(Boolean)
        .map((key) => key.toLowerCase()),
    );
    expect(keys).toEqual(expect.arrayContaining(['e', 'l', 's', '/', 'g']));
    for (const key of keys) expect(PROVIDER_KEYS).not.toContain(key);
  });

  it('names and keys every face, with the Dossier keyless', () => {
    expect(CONSOLE_FACES.map((face) => FACE_LABEL[face])).toEqual([
      'Code',
      'Depth',
      'Spatial',
      'Similar',
      'Dossier',
    ]);
    expect(FACE_KEY).toEqual({ code: 'C', depth: 'E', spatial: 'L', similar: 'S' });
  });

  it('builds the Dossier from the rail with nothing leading and clues and cast omitted', () => {
    expect(NO_LEADING_TABS).toEqual([]);
    expect(DOSSIER_OMIT_TAB_IDS).toEqual(['clues', 'cast']);
  });
});
