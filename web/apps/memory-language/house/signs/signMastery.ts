import { useSyncExternalStore } from 'react';
import {
  MEMORY_LANGUAGE_PROGRESS_STORAGE_KEY,
  memoryLanguageGuestProgressSnapshot,
} from '@/store/persistence/memoryLanguageGuestProgress';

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
const listeners = new Set<Listener>();
let version = 0;
let cached: Readonly<{ version: number; value: SignMastery }> | null = null;

function snapshot(): SignMastery {
  if (cached?.version !== version) {
    const progress = memoryLanguageGuestProgressSnapshot();
    cached = { version, value: { mastered: new Set(progress?.completedQuestionIds ?? []) } };
  }
  return cached.value;
}

function bump() {
  version += 1;
  for (const listener of listeners) listener();
}

/** The storage event last counted: every subscriber's handler receives the same one. */
let countedStorageEvent: StorageEvent | null = null;

function subscribe(listener: Listener) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== MEMORY_LANGUAGE_PROGRESS_STORAGE_KEY && event.key !== null) return;
    // One write is one change. Bumping per handler notified every subscriber
    // once per subscriber and minted a fresh Set between each round.
    if (event !== countedStorageEvent) {
      countedStorageEvent = event;
      version += 1;
    }
    listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

const NOTHING_MASTERED: SignMastery = { mastered: new Set() };

export function useSignMastery(): SignMastery {
  return useSyncExternalStore(subscribe, snapshot, () => NOTHING_MASTERED);
}

/** Re-read the passport, e.g. after the City Decoder closes. */
export function refreshSignMastery(): void {
  bump();
}
