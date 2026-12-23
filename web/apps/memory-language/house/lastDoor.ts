import { createRuntimeToken, type AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { readStorageText, STORAGE_KEYS, writeStorageText } from '@/shell/memoryLanguageHostSeam';
import { onAccountStateCleared } from '@/lib/session/accountStateCleared';

export const LAST_DOOR_KEY = STORAGE_KEYS.MEMORY_ROOMS_LAST_DOOR;

interface LastDoorState {
  temporaryLastDoor: string | null;
}

const LAST_DOOR_TOKEN = createRuntimeToken<LastDoorState>('memory-language/lastDoor');

function lastDoorState(runtime: AppRuntime): LastDoorState {
  return runtime.get(LAST_DOOR_TOKEN, (rt) => {
    const state: LastDoorState = { temporaryLastDoor: null };
    const clear = () => {
      state.temporaryLastDoor = null;
    };
    rt.onAccountReset(clear);
    onAccountStateCleared(clear);
    return state;
  });
}

export function readLastDoor(runtime: AppRuntime, savePersonalization = true): string | null {
  if (!savePersonalization) return lastDoorState(runtime).temporaryLastDoor;
  return readStorageText(LAST_DOOR_KEY);
}

export function writeLastDoor(
  runtime: AppRuntime,
  itemId: string,
  savePersonalization = true,
): void {
  if (!savePersonalization) {
    lastDoorState(runtime).temporaryLastDoor = itemId;
    return;
  }
  writeStorageText(LAST_DOOR_KEY, itemId);
}
