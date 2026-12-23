import { useCallback, useSyncExternalStore } from 'react';
import { createRuntimeToken, type AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';

const PREFIX = 'lb.memory.view.';

interface PrefStore {
  readonly listeners: Set<() => void>;
  /** Choices this visit could not store (private mode). */
  readonly unstored: Map<string, string>;
  readonly subscribe: (listener: () => void) => () => void;
  readonly emit: () => void;
}

const PREF_STORE_TOKEN = createRuntimeToken<PrefStore>('memory-language/viewPrefs');

function prefStore(runtime: AppRuntime): PrefStore {
  return runtime.get(PREF_STORE_TOKEN, () => {
    const listeners = new Set<() => void>();
    const unstored = new Map<string, string>();
    const emit = () => {
      for (const listener of listeners) listener();
    };
    const onStorage = (event: StorageEvent) => {
      if (event.storageArea && event.storageArea !== window.localStorage) return;
      if (event.key !== null && !event.key.startsWith(PREFIX)) return;
      if (event.key === null) unstored.clear();
      else unstored.delete(event.key.slice(PREFIX.length));
      emit();
    };
    const subscribe = (listener: () => void): (() => void) => {
      listeners.add(listener);
      if (listeners.size === 1) window.addEventListener('storage', onStorage);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener('storage', onStorage);
      };
    };
    return { listeners, unstored, subscribe, emit };
  });
}

function read(store: PrefStore, key: string): string | null {
  const pending = store.unstored.get(key);
  if (pending !== undefined) return pending;
  try {
    return window.localStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

function parse<T extends string | boolean>(
  raw: string | null,
  fallback: T,
  allowed: readonly T[] | undefined,
): T {
  if (raw === null) return fallback;
  if (typeof fallback === 'boolean') {
    return raw === 'true' || raw === 'false' ? ((raw === 'true') as T) : fallback;
  }
  return !allowed || (allowed as readonly string[]).includes(raw) ? (raw as T) : fallback;
}

/**
 * A view choice kept on this device (`lb.memory.view.<key>`): a layout, a
 * shown panel. A stored value outside `allowed` reads as the fallback.
 */
export function usePref<T extends string | boolean>(
  key: string,
  fallback: T,
  allowed?: readonly T[],
): readonly [T, (next: T) => void] {
  const store = prefStore(useAppRuntime());
  const raw = useSyncExternalStore(
    store.subscribe,
    () => read(store, key),
    () => null,
  );
  const setValue = useCallback(
    (next: T) => {
      try {
        window.localStorage.setItem(PREFIX + key, String(next));
        store.unstored.delete(key);
      } catch {
        store.unstored.set(key, String(next));
      }
      store.emit();
    },
    [key, store],
  );
  return [parse(raw, fallback, allowed), setValue] as const;
}
