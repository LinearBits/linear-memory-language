import { readStorageText, STORAGE_KEYS, writeStorageText } from '@/shell/memoryLanguageHostSeam';
import { onAccountStateCleared } from '@/lib/session/accountStateCleared';

export const LAST_DOOR_KEY = STORAGE_KEYS.MEMORY_ROOMS_LAST_DOOR;
let temporaryLastDoor: string | null = null;

onAccountStateCleared(() => {
  temporaryLastDoor = null;
});

export function readLastDoor(savePersonalization = true): string | null {
  if (!savePersonalization) return temporaryLastDoor;
  return readStorageText(LAST_DOOR_KEY);
}

export function writeLastDoor(itemId: string, savePersonalization = true): void {
  if (!savePersonalization) {
    temporaryLastDoor = itemId;
    return;
  }
  writeStorageText(LAST_DOOR_KEY, itemId);
}
