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
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';
import { readStorageText, removeStorageValue, writeStorageText } from '@/store/persistence/storage';
import { STORAGE_KEYS } from '@/store/storageKeys';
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
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

function onStorageEvent(event: StorageEvent) {
  if (event.key === KEY || event.key === null) emit();
}

function subscribe(listener: Listener) {
  if (listeners.size === 0) window.addEventListener('storage', onStorageEvent);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('storage', onStorageEvent);
  };
}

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

/** Identity-stable: useSyncExternalStore re-renders forever on a fresh object per read. */
let cacheRaw: string | null = null;
let cacheLog: SignsMetLog = EMPTY_LOG;
let temporaryLog: SignsMetLog = EMPTY_LOG;

onAccountStateCleared(() => {
  temporaryLog = EMPTY_LOG;
  emit();
});

function snapshot(): SignsMetLog {
  const raw = readRaw();
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    cacheLog = parse(raw);
  }
  return cacheLog;
}

export function recordSignsMet(
  itemId: string,
  artKeys: readonly string[],
  savePersonalization = true,
): void {
  if (!itemId || !artKeys.length) return;
  const log = savePersonalization ? snapshot() : temporaryLog;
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
    temporaryLog = keys;
  }
  emit();
}

export function useSignsMetLog(): SignsMetLog {
  const { canMark } = usePersonalizationAccess();
  const read = useCallback(() => (canMark ? snapshot() : temporaryLog), [canMark]);
  return useSyncExternalStore(subscribe, read, () => EMPTY_LOG);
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

export function resetSignsMetForTests(): void {
  try {
    removeStorageValue(KEY);
  } catch {
    // Nothing to clear.
  }
  cacheRaw = null;
  cacheLog = EMPTY_LOG;
  temporaryLog = EMPTY_LOG;
  emit();
}
