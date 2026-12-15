// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { PALACES } from './palaces';
import {
  progressKey,
  readCompletedScenes,
  readLastPalace,
  readPalaceProgress,
  rememberLastPalace,
  sceneIdsOf,
  writeCompletedScenes,
} from './progress';

const palace = PALACES[0]!;

describe('palace progress storage', () => {
  beforeEach(() => window.localStorage.clear());

  it('keeps every key under the module prefix', () => {
    expect(progressKey('array-city')).toBe('lb.erp.palaces.progress.array-city');
    rememberLastPalace('algorithms-house');
    expect(window.localStorage.getItem('lb.erp.palaces.last-palace')).toBe('algorithms-house');
    expect(readLastPalace()).toBe('algorithms-house');
  });

  it('round-trips remembered scenes and drops ids the palace no longer has', () => {
    const [first, second] = sceneIdsOf(palace);
    expect(writeCompletedScenes(palace.id, [first!, second!, 'retired-scene'])).toBe(true);
    expect(readCompletedScenes(palace)).toEqual(new Set([first, second]));
  });

  it('treats corrupt storage as no progress', () => {
    window.localStorage.setItem(progressKey(palace.id), '{not json');
    expect(readCompletedScenes(palace).size).toBe(0);
  });

  it('reads the picker snapshot and forgets a last palace that no longer exists', () => {
    const [first] = sceneIdsOf(palace);
    writeCompletedScenes(palace.id, [first!]);
    rememberLastPalace('atlantis');
    const snapshot = readPalaceProgress(PALACES);
    expect(snapshot.lastPalaceId).toBeNull();
    expect(snapshot.remembered).toEqual(
      Object.fromEntries(PALACES.map((candidate) => [candidate.id, candidate === palace ? 1 : 0])),
    );
    rememberLastPalace(palace.id);
    expect(readPalaceProgress(PALACES).lastPalaceId).toBe(palace.id);
  });

  it('counts each palace scene once', () => {
    for (const candidate of PALACES) {
      const ids = sceneIdsOf(candidate);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids).toHaveLength(candidate.sceneCount);
    }
  });
});
