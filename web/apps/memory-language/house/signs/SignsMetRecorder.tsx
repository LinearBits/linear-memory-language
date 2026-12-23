import { useEffect, useRef } from 'react';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import { useMemoryRoomScene } from '../../rooms/houseConsole';
import { usePersonalizationAccess } from '@/shell/memoryLanguageHostSeam';
import { useRoomConsole } from '../console/consoleContext';
import { signKeysOf, useRoomSigns } from './roomSigns';
import { recordSignsMet } from './signsMet';

/**
 * Logs the room's signs as met, once per room payload. A leaf, so the scene
 * context's per-hover churn re-renders nothing but this.
 *
 * Only a studied, authored room counts: a room still loading, under review,
 * or opened straight into recall has not shown its signs to anyone.
 */
export function SignsMetRecorder(): null {
  const runtime = useAppRuntime();
  const { door, payload } = useRoomConsole();
  const { isVerified, mode } = useMemoryRoomScene();
  const signs = useRoomSigns();
  const { canMark } = usePersonalizationAccess();
  const recorded = useRef<{ payload: object; canMark: boolean } | null>(null);

  useEffect(() => {
    if (
      !payload ||
      !isVerified ||
      mode !== 'study' ||
      (recorded.current?.payload === payload && recorded.current.canMark === canMark)
    )
      return;
    // Stepping rooms renders the new door once over the old payload; logging
    // then would file the last room's signs under this one.
    if (payload.itemId !== door.itemId && payload.itemId !== door.pluginId) return;
    const artKeys = signKeysOf(signs);
    if (!artKeys.length) return;
    recorded.current = { payload, canMark };
    recordSignsMet(runtime, door.itemId, artKeys, canMark);
  }, [canMark, door.itemId, door.pluginId, isVerified, mode, payload, runtime, signs]);

  return null;
}
