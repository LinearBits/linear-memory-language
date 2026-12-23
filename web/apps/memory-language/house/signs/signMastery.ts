import { useCallback, useSyncExternalStore } from 'react';
import { createRuntimeToken, type AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import {
  MEMORY_LANGUAGE_PROGRESS_STORAGE_KEY,
  memoryLanguageGuestProgressSnapshot,
} from '@/shell/memoryLanguageHostSeam';

/**
 * Which City Decoder questions this learner has already passed, so a room can
 * say which of its signs are trained.
 *
 * The passport is owned by the quiz (and synced from the server through its
 * registered reader), so this only re-reads it: when another tab writes it,
 * and when a host that just closed the quiz calls {@link refreshSignMastery}.
 */
type SignMastery = Readonly<{ mastered: ReadonlySet<string> }>;

type Listener = () => void;

interface SignMasteryStore {
  readonly listeners: Set<Listener>;
  version: number;
  cached: Readonly<{ version: number; value: SignMastery }> | null;
  /** The storage event last counted: every subscriber's handler receives the same one. */
  countedStorageEvent: StorageEvent | null;
  readonly snapshot: () => SignMastery;
  readonly bump: () => void;
  readonly subscribe: (listener: Listener) => () => void;
}

const SIGN_MASTERY_TOKEN = createRuntimeToken<SignMasteryStore>('memory-language/signMastery');

const NOTHING_MASTERED: SignMastery = { mastered: new Set() };

function signMasteryStore(runtime: AppRuntime): SignMasteryStore {
  return runtime.get(SIGN_MASTERY_TOKEN, (rt) => {
    const store: SignMasteryStore = {
      listeners: new Set<Listener>(),
      version: 0,
      cached: null,
      countedStorageEvent: null,
      snapshot() {
        if (store.cached?.version !== store.version) {
          const progress = memoryLanguageGuestProgressSnapshot();
          store.cached = {
            version: store.version,
            value: { mastered: new Set(progress?.completedQuestionIds ?? []) },
          };
        }
        return store.cached.value;
      },
      bump() {
        store.version += 1;
        for (const listener of store.listeners) listener();
      },
      subscribe(listener: Listener) {
        store.listeners.add(listener);
        const onStorage = (event: StorageEvent) => {
          if (event.key !== MEMORY_LANGUAGE_PROGRESS_STORAGE_KEY && event.key !== null) return;
          // One write is one change. Bumping per handler notified every subscriber
          // once per subscriber and minted a fresh Set between each round.
          if (event !== store.countedStorageEvent) {
            store.countedStorageEvent = event;
            store.version += 1;
          }
          listener();
        };
        window.addEventListener('storage', onStorage);
        return () => {
          store.listeners.delete(listener);
          window.removeEventListener('storage', onStorage);
        };
      },
    };
    rt.onAccountReset(() => {
      store.cached = null;
      store.countedStorageEvent = null;
      store.bump();
    });
    return store;
  });
}

export function useSignMastery(): SignMastery {
  const store = signMasteryStore(useAppRuntime());
  const read = useCallback(() => store.snapshot(), [store]);
  return useSyncExternalStore(store.subscribe, read, () => NOTHING_MASTERED);
}

/** Re-read the passport, e.g. after the City Decoder closes. */
export function refreshSignMastery(runtime: AppRuntime): void {
  signMasteryStore(runtime).bump();
}
