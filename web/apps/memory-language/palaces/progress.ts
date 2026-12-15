import {
  accountLocalKey,
  createModuleStateStore,
  readAccountLocalItem,
} from '@/lib/persistence/moduleState';
import { subscribeAccountSession } from '@/lib/session/accountSession';
import type { PalaceDefinition } from './palaces';
import { parseCompletedSceneIds } from './game/roomState';

const PALACES_CLOUD_EXTENSION = 'erp-palaces';
const PREFIX = 'lb.erp.palaces.';
const LAST_PALACE_KEY = `${PREFIX}last-palace`;
const stateStore = createModuleStateStore(PALACES_CLOUD_EXTENSION, { localPrefix: PREFIX });

export const progressKey = (palaceId: string) => `${PREFIX}progress.${palaceId}`;

export const sceneIdsOf = (palace: PalaceDefinition) =>
  palace.rooms.flatMap((room) => room.scenes.map((scene) => scene.id));

/** Scenes marked remembered on this device, limited to scenes the palace still has. */
export function readCompletedScenes(
  palace: PalaceDefinition,
  accountId?: string | null,
): Set<string> {
  try {
    return parseCompletedSceneIds(
      readAccountLocalItem(window.localStorage, progressKey(palace.id), accountId),
      sceneIdsOf(palace),
    );
  } catch {
    return new Set();
  }
}

export function writeCompletedScenes(palaceId: string, completed: Iterable<string>): boolean {
  const list = Array.from(completed);
  try {
    window.localStorage.setItem(accountLocalKey(progressKey(palaceId)), JSON.stringify(list));
    stateStore.scheduleWrite(`progress.${palaceId}`, list);
    return true;
  } catch {
    return false;
  }
}

export function readLastPalace(): string | null {
  try {
    return readAccountLocalItem(window.localStorage, LAST_PALACE_KEY);
  } catch {
    return null;
  }
}

export interface PalaceProgressSnapshot {
  /** The palace walked last on this device, while it still exists. */
  readonly lastPalaceId: string | null;
  /** Scenes remembered per palace id. */
  readonly remembered: Readonly<Record<string, number>>;
}

/** Everything the world picker shows of this device's progress, read in one pass. */
export function readPalaceProgress(palaces: readonly PalaceDefinition[]): PalaceProgressSnapshot {
  const saved = readLastPalace();
  return {
    lastPalaceId: saved && palaces.some((palace) => palace.id === saved) ? saved : null,
    remembered: Object.fromEntries(
      palaces.map((palace) => [palace.id, readCompletedScenes(palace).size]),
    ),
  };
}

export function rememberLastPalace(palaceId: string): boolean {
  try {
    window.localStorage.setItem(accountLocalKey(LAST_PALACE_KEY), palaceId);
    stateStore.scheduleWrite('last-palace', palaceId);
    return true;
  } catch {
    return false;
  }
}

/** Merges one palace's remembered scenes from PostgreSQL into this device's progress. */
export function subscribeSceneHydration(
  palace: PalaceDefinition,
  onHydrated: () => void,
): () => void {
  return stateStore.hydrate<unknown>(`progress.${palace.id}`, (remote, accountId) => {
    const validRemote = parseCompletedSceneIds(
      typeof remote === 'string' ? remote : JSON.stringify(remote),
      sceneIdsOf(palace),
    );
    if (validRemote.size === 0) return;
    const local = readCompletedScenes(palace, accountId);
    const merged = new Set([...local, ...validRemote]);
    if (merged.size === local.size) return;
    try {
      window.localStorage.setItem(
        accountLocalKey(progressKey(palace.id), accountId),
        JSON.stringify(Array.from(merged)),
      );
      onHydrated();
    } catch {
      // Ignore private mode storage errors.
    }
  });
}

/**
 * Hydrates palace progress and last-visited palace from PostgreSQL for signed-in accounts,
 * merging remembered scenes with any local progress on this device.
 */
export function subscribePalaceProgressHydration(
  palaces: readonly PalaceDefinition[],
  onHydrated: () => void,
): () => void {
  const cleanups: Array<() => void> = [];
  cleanups.push(
    stateStore.hydrate<unknown>('last-palace', (remote, accountId) => {
      if (typeof remote !== 'string' || !palaces.some((p) => p.id === remote)) return;
      const key = accountLocalKey(LAST_PALACE_KEY, accountId);
      if (!window.localStorage.getItem(key)) {
        try {
          window.localStorage.setItem(key, remote);
          onHydrated();
        } catch {
          // Ignore private mode storage errors.
        }
      }
    }),
  );

  for (const palace of palaces) cleanups.push(subscribeSceneHydration(palace, onHydrated));
  cleanups.push(subscribeAccountSession(() => onHydrated()));

  return () => {
    for (const stop of cleanups) stop();
  };
}
