import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import { createRuntimeToken, type AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import { isEditableTarget } from '@/lib/utils/keyboard';
import {
  readStorageText,
  STORAGE_KEYS,
  tryRemoveStorageValue,
  tryWriteStorageText,
} from '@/shell/memoryLanguageHostSeam';
import type { ConsoleFace } from './consoleContext';

const LETTER_KEYS_KEY = STORAGE_KEYS.MEMORY_ROOMS_LETTER_KEYS;

type Listener = () => void;

interface LetterKeysStore {
  readonly listeners: Set<Listener>;
  unstored: boolean | undefined;
  readonly subscribe: (listener: Listener) => () => void;
  readonly emit: () => void;
}

const LETTER_KEYS_TOKEN = createRuntimeToken<LetterKeysStore>('memory-language/letterKeysPref');

function letterKeysStore(runtime: AppRuntime): LetterKeysStore {
  return runtime.get(LETTER_KEYS_TOKEN, () => {
    const store: LetterKeysStore = {
      listeners: new Set<Listener>(),
      unstored: undefined,
      emit() {
        for (const listener of store.listeners) listener();
      },
      subscribe(listener: Listener) {
        store.listeners.add(listener);
        const onStorage = (event: StorageEvent) => {
          if (event.storageArea && event.storageArea !== window.localStorage) return;
          if (event.key === LETTER_KEYS_KEY || event.key === null) {
            store.unstored = undefined;
            listener();
          }
        };
        window.addEventListener('storage', onStorage);
        return () => {
          store.listeners.delete(listener);
          window.removeEventListener('storage', onStorage);
        };
      },
    };
    return store;
  });
}

/** On unless switched off: a device preference, so it lives in this browser only. */
function readLetterKeysPref(store: LetterKeysStore): boolean {
  return store.unstored ?? readStorageText(LETTER_KEYS_KEY) !== 'off';
}

export function writeLetterKeysPref(runtime: AppRuntime, on: boolean): void {
  const store = letterKeysStore(runtime);
  const stored = on
    ? tryRemoveStorageValue(LETTER_KEYS_KEY)
    : tryWriteStorageText(LETTER_KEYS_KEY, 'off');
  store.unstored = stored ? undefined : on;
  store.emit();
}

/** Whether the page's own single-letter keys are live. */
export function useLetterKeysPref(): [boolean, (on: boolean) => void] {
  const runtime = useAppRuntime();
  const store = letterKeysStore(runtime);
  const read = useCallback(() => readLetterKeysPref(store), [store]);
  const on = useSyncExternalStore(store.subscribe, read, () => true);
  const set = useCallback((next: boolean) => writeLetterKeysPref(runtime, next), [runtime]);
  return [on, set];
}

const FACE_FOR_KEY: Readonly<Record<string, ConsoleFace>> = {
  e: 'depth',
  l: 'spatial',
  s: 'similar',
};

/**
 * The console's three letters: E for Depth, L for Spatial, S for Similar.
 *
 * One document listener per mount, in the bubble phase, so the study
 * provider's capture listener has already claimed its own keys and marked them
 * handled. It reads the latest setter through a ref, which is why stepping
 * rooms (a new door, the same console) binds nothing new.
 */
export function useConsoleKeys(
  setFace: (face: ConsoleFace, options?: Readonly<{ reveal?: boolean }>) => void,
): void {
  const store = letterKeysStore(useAppRuntime());
  const latest = useRef(setFace);
  latest.current = setFace;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.isComposing) return;
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      // CapsLock sends 'L' with no shiftKey; fold it like the provider does.
      const face = FACE_FOR_KEY[event.key.toLowerCase()];
      if (!face) return;
      if (isEditableTarget(event.target)) return;
      // Any modal above the page owns the keyboard: the full plate, the House,
      // the palette, a rail sheet.
      if (document.querySelector('[aria-modal="true"]')) return;
      // Read at the keystroke, not from a render: the switch may have been
      // flipped in another tab, or in the sheet that just closed.
      if (!readLetterKeysPref(store)) return;
      event.preventDefault();
      latest.current(face, { reveal: true });
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [store]);
}
