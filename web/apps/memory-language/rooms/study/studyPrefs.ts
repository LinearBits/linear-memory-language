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
import { readStorageText, removeStorageValue, writeStorageText } from '@/store/persistence/storage';
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';

export const MEMORY_ROOM_ANNOTATIONS_KEY = 'linear-pad:memory-room:annotations';
export const MEMORY_ROOM_CODE_LANGUAGE_KEY = 'linear-pad:memory-room:code-language';

type Listener = () => void;
const listeners = new Set<Listener>();
let temporaryAnnotations = true;
let temporaryCodeLanguage: ProgrammingLanguage | null = null;

function emit() {
  for (const listener of listeners) listener();
}

function onStorageEvent(event: StorageEvent) {
  if (
    event.key === MEMORY_ROOM_ANNOTATIONS_KEY ||
    event.key === MEMORY_ROOM_CODE_LANGUAGE_KEY ||
    event.key === null
  ) {
    emit();
  }
}

function subscribe(listener: Listener) {
  if (listeners.size === 0) window.addEventListener('storage', onStorageEvent);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('storage', onStorageEvent);
  };
}

// Through the storage layer, not bare `localStorage`: a blocked or full write
// used to be swallowed here, so the learner saw a preference silently refuse to
// stick with nothing to explain it. `writeStorageText` records the failure so
// `StorageWriteFailureNotice` can say so. The keys and the raw-string format are
// unchanged — existing saved choices still load.
function read(key: string): string | null {
  return readStorageText(key);
}

function write(key: string, value: string | null) {
  if (value === null) removeStorageValue(key);
  else writeStorageText(key, value);
  emit();
}

export function readAnnotationsPref(): boolean {
  // Annotations default ON: a first visit should show what the room encodes.
  return read(MEMORY_ROOM_ANNOTATIONS_KEY) !== 'off';
}

export function writeAnnotationsPref(on: boolean): void {
  write(MEMORY_ROOM_ANNOTATIONS_KEY, on ? null : 'off');
}

export function readCodeLanguagePref(): ProgrammingLanguage | null {
  return normalizeProgrammingLanguage(read(MEMORY_ROOM_CODE_LANGUAGE_KEY));
}

export function writeCodeLanguagePref(lang: string | null): void {
  write(MEMORY_ROOM_CODE_LANGUAGE_KEY, normalizeProgrammingLanguage(lang));
}

export function useAnnotationsPref(): [boolean, (on: boolean) => void] {
  const { canSave } = usePersonalizationAccess();
  const readValue = useCallback(
    () => (canSave ? readAnnotationsPref() : temporaryAnnotations),
    [canSave],
  );
  const on = useSyncExternalStore(subscribe, readValue, () => true);
  const set = useCallback(
    (next: boolean) => {
      if (canSave) writeAnnotationsPref(next);
      else {
        temporaryAnnotations = next;
        emit();
      }
    },
    [canSave],
  );
  return [on, set];
}

export function useCodeLanguagePref(): [ProgrammingLanguage | null, (lang: string | null) => void] {
  const { canSave } = usePersonalizationAccess();
  const readValue = useCallback(
    () => (canSave ? readCodeLanguagePref() : temporaryCodeLanguage),
    [canSave],
  );
  const lang = useSyncExternalStore(subscribe, readValue, () => null);
  const set = useCallback(
    (next: string | null) => {
      if (canSave) writeCodeLanguagePref(next);
      else {
        temporaryCodeLanguage = normalizeProgrammingLanguage(next);
        emit();
      }
    },
    [canSave],
  );
  return [lang, set];
}

/** Test hygiene: clear both choices. */
export function resetMemoryRoomStudyPrefsForTests(): void {
  write(MEMORY_ROOM_ANNOTATIONS_KEY, null);
  write(MEMORY_ROOM_CODE_LANGUAGE_KEY, null);
  temporaryAnnotations = true;
  temporaryCodeLanguage = null;
  emit();
}
