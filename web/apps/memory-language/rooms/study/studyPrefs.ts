/**
 * The two choices a learner makes about HOW they look at rooms, remembered
 * across rooms and sessions: whether the plate carries its annotations, and
 * which language the solution reads in.
 *
 * Viewing choices are saved in this browser for everyone who can save (guests
 * and Free included); they stay temporary only while identity is settling.
 */
import { useCallback, useSyncExternalStore } from 'react';
import { normalizeProgrammingLanguage, type ProgrammingLanguage } from '@/lib/programmingLanguage';
import { createRuntimeToken, type AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { currentAppRuntime } from '@/lib/runtime/currentAppRuntime';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import {
  readStorageText,
  removeStorageValue,
  usePersonalizationAccess,
  writeStorageText,
} from '@/shell/memoryLanguageHostSeam';

export const MEMORY_ROOM_ANNOTATIONS_KEY = 'linear-pad:memory-room:annotations';
export const MEMORY_ROOM_CODE_LANGUAGE_KEY = 'linear-pad:memory-room:code-language';

type Listener = () => void;

interface StudyPrefsStore {
  readonly listeners: Set<Listener>;
  temporaryAnnotations: boolean;
  temporaryCodeLanguage: ProgrammingLanguage | null;
  readonly emit: () => void;
  readonly subscribe: (listener: Listener) => () => void;
}

const STUDY_PREFS_TOKEN = createRuntimeToken<StudyPrefsStore>('memory-language/studyPrefs');

function studyPrefsStore(runtime: AppRuntime): StudyPrefsStore {
  return runtime.get(STUDY_PREFS_TOKEN, (rt) => {
    const onStorageEvent = (event: StorageEvent) => {
      if (
        event.key === MEMORY_ROOM_ANNOTATIONS_KEY ||
        event.key === MEMORY_ROOM_CODE_LANGUAGE_KEY ||
        event.key === null
      ) {
        store.emit();
      }
    };
    const store: StudyPrefsStore = {
      listeners: new Set<Listener>(),
      temporaryAnnotations: true,
      temporaryCodeLanguage: null,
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
    };
    rt.onAccountReset(() => {
      store.temporaryAnnotations = true;
      store.temporaryCodeLanguage = null;
      store.emit();
    });
    return store;
  });
}

// Through the storage layer, not bare `localStorage`: a blocked or full write
// used to be swallowed here, so the learner saw a preference silently refuse to
// stick with nothing to explain it. `writeStorageText` records the failure so
// `StorageWriteFailureNotice` can say so. The keys and the raw-string format are
// unchanged — existing saved choices still load.
function read(key: string): string | null {
  return readStorageText(key);
}

function write(key: string, value: string | null, runtime: AppRuntime = currentAppRuntime()) {
  if (value === null) removeStorageValue(key);
  else writeStorageText(key, value);
  if (runtime) studyPrefsStore(runtime).emit();
}

export function readAnnotationsPref(): boolean {
  // Annotations default ON: a first visit should show what the room encodes.
  return read(MEMORY_ROOM_ANNOTATIONS_KEY) !== 'off';
}

export function writeAnnotationsPref(on: boolean, runtime: AppRuntime = currentAppRuntime()): void {
  write(MEMORY_ROOM_ANNOTATIONS_KEY, on ? null : 'off', runtime);
}

export function readCodeLanguagePref(): ProgrammingLanguage | null {
  return normalizeProgrammingLanguage(read(MEMORY_ROOM_CODE_LANGUAGE_KEY));
}

export function writeCodeLanguagePref(
  lang: string | null,
  runtime: AppRuntime = currentAppRuntime(),
): void {
  write(MEMORY_ROOM_CODE_LANGUAGE_KEY, normalizeProgrammingLanguage(lang), runtime);
}

export function useAnnotationsPref(): [boolean, (on: boolean) => void] {
  const runtime = useAppRuntime();
  const store = studyPrefsStore(runtime);
  const { canSave } = usePersonalizationAccess();
  const readValue = useCallback(
    () => (canSave ? readAnnotationsPref() : store.temporaryAnnotations),
    [canSave, store],
  );
  const on = useSyncExternalStore(store.subscribe, readValue, () => true);
  const set = useCallback(
    (next: boolean) => {
      if (canSave) writeAnnotationsPref(next, runtime);
      else {
        store.temporaryAnnotations = next;
        store.emit();
      }
    },
    [canSave, runtime, store],
  );
  return [on, set];
}

export function useCodeLanguagePref(): [ProgrammingLanguage | null, (lang: string | null) => void] {
  const runtime = useAppRuntime();
  const store = studyPrefsStore(runtime);
  const { canSave } = usePersonalizationAccess();
  const readValue = useCallback(
    () => (canSave ? readCodeLanguagePref() : store.temporaryCodeLanguage),
    [canSave, store],
  );
  const lang = useSyncExternalStore(store.subscribe, readValue, () => null);
  const set = useCallback(
    (next: string | null) => {
      if (canSave) writeCodeLanguagePref(next, runtime);
      else {
        store.temporaryCodeLanguage = normalizeProgrammingLanguage(next);
        store.emit();
      }
    },
    [canSave, runtime, store],
  );
  return [lang, set];
}

/** Test hygiene: clear both choices. */
export function resetMemoryRoomStudyPrefsForTests(runtime: AppRuntime = currentAppRuntime()): void {
  write(MEMORY_ROOM_ANNOTATIONS_KEY, null);
  write(MEMORY_ROOM_CODE_LANGUAGE_KEY, null);
  if (runtime) {
    const store = studyPrefsStore(runtime);
    store.temporaryAnnotations = true;
    store.temporaryCodeLanguage = null;
    store.emit();
  }
}
