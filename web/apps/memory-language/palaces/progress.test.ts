// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PALACES } from './palaces';
import {
  progressKey,
  readCompletedScenes,
  readLastPalace,
  readPalaceProgress,
  rememberLastPalace,
  sceneIdsOf,
  subscribePalaceProgressHydration,
  subscribeSceneHydration,
  writeCompletedScenes,
} from './progress';

const cloud = vi.hoisted(() => ({
  write: vi.fn(),
  arrive: (_remote: unknown, _account: string): void => undefined,
  handlers: new Map<string, (remote: unknown, accountId: string) => void>(),
}));

vi.mock('@/lib/persistence/moduleState', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/persistence/moduleState')>()),
  createModuleStateStore: () => ({
    scheduleWrite: cloud.write,
    hydrate: (key: string, applyRemote: typeof cloud.arrive) => {
      cloud.arrive = applyRemote;
      cloud.handlers.set(key, applyRemote);
      return () => void cloud.handlers.delete(key);
    },
  }),
}));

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

  it('queues account progress even when this device cannot save it', () => {
    const write = vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new Error('Storage is full');
    });
    cloud.write.mockClear();
    try {
      expect(writeCompletedScenes(palace.id, ['scene-1'])).toBe(false);
      expect(rememberLastPalace(palace.id)).toBe(false);
      expect(cloud.write.mock.calls).toEqual([
        ['progress.' + palace.id, ['scene-1']],
        ['last-palace', palace.id],
      ]);
    } finally {
      write.mockRestore();
    }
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

it('hydrates valid scenes only for the account that requested them', () => {
  window.localStorage.clear();
  const [first, second] = sceneIdsOf(palace);
  const refreshed = vi.fn();
  const stop = subscribeSceneHydration(palace, refreshed);
  cloud.arrive([first, first, 'unknown-scene'], 'one');
  cloud.arrive(JSON.stringify([first]), 'one');
  cloud.arrive([second], 'two');
  expect([...readCompletedScenes(palace, 'one')]).toEqual([first]);
  expect([...readCompletedScenes(palace, 'two')]).toEqual([second]);
  expect(refreshed).toHaveBeenCalledTimes(2);
  stop();
});

it('ignores blocked localStorage while hydrating last-palace without throwing', () => {
  const refreshed = vi.fn();
  const stop = subscribePalaceProgressHydration(PALACES, refreshed);
  const blocked = vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
    throw new Error('storage blocked');
  });
  try {
    expect(() => cloud.handlers.get('last-palace')?.(palace.id, 'one')).not.toThrow();
    expect(refreshed).not.toHaveBeenCalled();
  } finally {
    blocked.mockRestore();
    stop();
  }
});
