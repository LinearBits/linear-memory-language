import { useCallback, useSyncExternalStore } from 'react';

const PREFIX = 'lb.memory.view.';
const listeners = new Set<() => void>();
/** Choices this visit could not store (private mode). */
const unstored = new Map<string, string>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(PREFIX + key);
  } catch {
    return unstored.get(key) ?? null;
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
  const raw = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  );
  const setValue = useCallback(
    (next: T) => {
      try {
        window.localStorage.setItem(PREFIX + key, String(next));
      } catch {
        unstored.set(key, String(next));
      }
      for (const listener of listeners) listener();
    },
    [key],
  );
  return [parse(raw, fallback, allowed), setValue] as const;
}
