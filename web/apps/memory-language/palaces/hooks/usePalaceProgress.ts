import { useEffect, useState } from 'react';
import { PALACES } from '../palaces';
import {
  readPalaceProgress,
  subscribePalaceProgressHydration,
  type PalaceProgressSnapshot,
} from '../progress';

/** This device's progress through every palace, refreshed when synced progress arrives. */
export function usePalaceProgress(): PalaceProgressSnapshot {
  const [snapshot, setSnapshot] = useState(() => readPalaceProgress(PALACES));
  useEffect(
    () => subscribePalaceProgressHydration(PALACES, () => setSnapshot(readPalaceProgress(PALACES))),
    [],
  );
  return snapshot;
}
