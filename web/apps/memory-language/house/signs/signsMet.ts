/**
 * Which cipher signs this learner has already stood in front of, and in which
 * rooms — so a room can say how much of it is new.
 *
 * The memory language pays off by reuse: the second room built on the same
 * beacon costs one new sign, not twelve. Saying so is the point of this log.
 * It holds public art keys and the viewer's own item ids only, browser-local,
 * and capped so a long walk through the house cannot grow it without bound.
 */
import { useCallback, useSyncExternalStore } from 'react';
import { createRuntimeToken, type AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import {
  readStorageText,
  removeStorageValue,
  STORAGE_KEYS,
  usePersonalizationAccess,
  writeStorageText,
} from '@/shell/memoryLanguageHostSeam';
import { onAccountStateCleared } from '@/lib/session/accountStateCleared';

const KEY = STORAGE_KEYS.MEMORY_ROOMS_SIGNS_MET;
const VERSION = 1;
/** Rooms remembered per sign; enough to know it is familiar. */
const ROOMS_PER_SIGN = 50;
/** Signs remembered at all, least recently met dropped first. */
const MAX_SIGNS = 400;

export type SignsMetLog = Readonly<Record<string, readonly string[]>>;

const EMPTY_LOG: SignsMetLog = {};

type Listener = () => void;

interface SignsMetStore {
  readonly listeners: Set<Listener>;
  /** Identity-stable: useSyncExternalStore re-renders forever on a fresh object per read. */
  cacheRaw: string | null;
  cacheLog: SignsMetLog;
  temporaryLog: SignsMetLog;
  readonly emit: () => void;
  readonly subscribe: (listener: Listener) => () => void;
  readonly snapshot: () => SignsMetLog;
}

const SIGNS_MET_TOKEN = createRuntimeToken<SignsMetStore>('memory-language/signsMet');

function readRaw(): string | null {
  try {
    return readStorageText(KEY);
  } catch {
    return null;
  }
}

/** Garbage in storage must not reach state — normalise on read. */
function parse(raw: string | null): SignsMetLog {
  if (!raw) return EMPTY_LOG;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return EMPTY_LOG;
    const { version, keys } = parsed as { version?: unknown; keys?: unknown };
    if (version !== VERSION || typeof keys !== 'object' || keys === null || Array.isArray(keys)) {
      return EMPTY_LOG;
    }
    const log: Record<string, readonly string[]> = {};
    for (const [artKey, itemIds] of Object.entries(keys)) {
      if (!Array.isArray(itemIds)) continue;
      const clean = itemIds.filter((id): id is string => typeof id === 'string' && id.length > 0);
      if (clean.length) log[artKey] = clean.slice(-ROOMS_PER_SIGN);
    }
    return log;
  } catch {
    return EMPTY_LOG;
  }
}

function signsMetStore(runtime: AppRuntime): SignsMetStore {
  return runtime.get(SIGNS_MET_TOKEN, (rt) => {
    const onStorageEvent = (event: StorageEvent) => {
      if (event.key === KEY || event.key === null) store.emit();
    };
    const store: SignsMetStore = {
      listeners: new Set<Listener>(),
      cacheRaw: null,
      cacheLog: EMPTY_LOG,
      temporaryLog: EMPTY_LOG,
      emit() {
        for (const listener of store.listeners) listener();
      },
      subscribe(listener: Listener) {
        if (store.listeners.size === 0) window.addEventListener('storage', onStorageEvent);
        store.listeners.add(listener);
        return () => {
          store.listeners.delete(listener);
          if (store.listeners.size === 0) window.removeEventListener('storage', onStorageEvent);
        };
      },
      snapshot() {
        const raw = readRaw();
        if (raw !== store.cacheRaw) {
          store.cacheRaw = raw;
          store.cacheLog = parse(raw);
        }
        return store.cacheLog;
      },
    };
    const clear = () => {
      store.cacheRaw = null;
      store.cacheLog = EMPTY_LOG;
      store.temporaryLog = EMPTY_LOG;
      store.emit();
    };
    rt.onAccountReset(clear);
    onAccountStateCleared(clear);
    return store;
  });
}

export function recordSignsMet(
  runtime: AppRuntime,
  itemId: string,
  artKeys: readonly string[],
  savePersonalization = true,
): void {
  if (!itemId || !artKeys.length) return;
  const store = signsMetStore(runtime);
  const log = savePersonalization ? store.snapshot() : store.temporaryLog;
  // A room already logged as the latest visit of every one of its signs has
  // nothing to add; rewriting it on every remount would churn other tabs.
  if (artKeys.every((artKey) => log[artKey]?.at(-1) === itemId)) return;

  const next = new Map(Object.entries(log));
  for (const artKey of new Set(artKeys)) {
    const rooms = (next.get(artKey) ?? []).filter((id) => id !== itemId);
    // Re-inserting moves the sign to the newest end, which is the end kept.
    next.delete(artKey);
    next.set(artKey, [...rooms, itemId].slice(-ROOMS_PER_SIGN));
  }
  const keys = Object.fromEntries([...next].slice(-MAX_SIGNS));
  if (savePersonalization) {
    try {
      writeStorageText(KEY, JSON.stringify({ version: VERSION, keys }));
    } catch {
      // Private mode or a full store: the room simply is not remembered.
    }
  } else {
    store.temporaryLog = keys;
  }
  store.emit();
}

export function useSignsMetLog(): SignsMetLog {
  const store = signsMetStore(useAppRuntime());
  const { canMark } = usePersonalizationAccess();
  const read = useCallback(() => (canMark ? store.snapshot() : store.temporaryLog), [canMark, store]);
  return useSyncExternalStore(store.subscribe, read, () => EMPTY_LOG);
}

/**
 * How much of this room the learner has met elsewhere. The room itself never
 * counts: walking into it is not having met its signs before.
 */
export function signsMetSummary(
  log: SignsMetLog,
  itemId: string,
  artKeys: readonly string[],
): Readonly<{ total: number; met: number; fresh: number }> {
  const keys = [...new Set(artKeys)];
  const met = keys.filter((artKey) => log[artKey]?.some((id) => id !== itemId)).length;
  return { total: keys.length, met, fresh: keys.length - met };
}

export function resetSignsMetForTests(runtime: AppRuntime): void {
  try {
    removeStorageValue(KEY);
  } catch {
    // Nothing to clear.
  }
  const store = signsMetStore(runtime);
  store.cacheRaw = null;
  store.cacheLog = EMPTY_LOG;
  store.temporaryLog = EMPTY_LOG;
  store.emit();
}
