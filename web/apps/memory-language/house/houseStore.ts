import { useSyncExternalStore } from 'react';
import { onAccountStateCleared } from '@/lib/session/accountStateCleared';

interface HouseStorage {
  readStorageText: (key: string) => string | null;
  writeStorageText: (key: string, value: string) => void;
  removeStorageValue: (key: string) => void;
}

export function createHouseStore<T>(
  key: string,
  empty: T,
  parse: (value: unknown) => T,
  storage: HouseStorage,
) {
  const listeners = new Set<() => void>();
  let temporary = empty;
  let cachedRaw: string | null | undefined;
  let cached = empty;

  function emit() {
    for (const listener of listeners) listener();
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) listener();
    };
    window.addEventListener('storage', onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener('storage', onStorage);
    };
  }

  function readSaved() {
    let raw: string | null;
    try {
      raw = storage.readStorageText(key);
    } catch {
      raw = null;
    }
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      try {
        cached = raw ? parse(JSON.parse(raw)) : empty;
      } catch {
        cached = empty;
      }
    }
    return cached;
  }

  function write(value: T, persist: boolean) {
    if (persist) {
      try {
        if (value === null) storage.removeStorageValue(key);
        else storage.writeStorageText(key, JSON.stringify(value));
      } catch {
        // A denied device write must not interrupt the current study session.
      }
    } else {
      temporary = value;
    }
    emit();
  }

  function clearAccount() {
    temporary = cached = empty;
    cachedRaw = undefined;
    emit();
  }
  onAccountStateCleared(clearAccount);

  const readTemporary = () => temporary;
  const readEmpty = () => empty;

  return {
    read(persist = true) {
      return persist ? readSaved() : temporary;
    },
    write,
    useSnapshot(persist: boolean) {
      return useSyncExternalStore(subscribe, persist ? readSaved : readTemporary, readEmpty);
    },
    resetForTests() {
      try {
        storage.removeStorageValue(key);
      } catch {
        // Storage can be unavailable.
      }
      clearAccount();
    },
  };
}
