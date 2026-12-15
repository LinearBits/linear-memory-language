import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import { isEditableTarget } from '@/lib/utils/keyboard';
import {
  readStorageText,
  tryRemoveStorageValue,
  tryWriteStorageText,
} from '@/store/persistence/storage';
import { STORAGE_KEYS } from '@/store/storageKeys';
import type { ConsoleFace } from './consoleContext';

const LETTER_KEYS_KEY = STORAGE_KEYS.MEMORY_ROOMS_LETTER_KEYS;

type Listener = () => void;
const listeners = new Set<Listener>();
let unstored: boolean | undefined;

function subscribe(listener: Listener) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.storageArea && event.storageArea !== window.localStorage) return;
    if (event.key === LETTER_KEYS_KEY || event.key === null) {
      unstored = undefined;
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

/** On unless switched off: a device preference, so it lives in this browser only. */
function readLetterKeysPref(): boolean {
  return unstored ?? readStorageText(LETTER_KEYS_KEY) !== 'off';
}

export function writeLetterKeysPref(on: boolean): void {
  const stored = on
    ? tryRemoveStorageValue(LETTER_KEYS_KEY)
    : tryWriteStorageText(LETTER_KEYS_KEY, 'off');
  unstored = stored ? undefined : on;
  for (const listener of listeners) listener();
}

/** Whether the page's own single-letter keys are live. */
export function useLetterKeysPref(): [boolean, (on: boolean) => void] {
  const on = useSyncExternalStore(subscribe, readLetterKeysPref, () => true);
  const set = useCallback((next: boolean) => writeLetterKeysPref(next), []);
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
      if (!readLetterKeysPref()) return;
      event.preventDefault();
      latest.current(face, { reveal: true });
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
}
