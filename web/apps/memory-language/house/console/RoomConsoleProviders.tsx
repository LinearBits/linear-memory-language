import { useMemo, type ReactNode } from 'react';
import type { SignLane } from '../signs/lanes';
import {
  RoomConsoleContext,
  RoomConsoleLaneFocusContext,
  type RoomConsoleLaneFocusValue,
  type RoomConsoleValue,
} from './consoleContext';

/**
 * Provides both the stable room console value and the split hover-driven lane
 * focus context so pointer hover across signs only re-renders focus readers.
 */
export function RoomConsoleProviders({
  value,
  laneFocus,
  setLaneFocus,
  children,
}: {
  value: RoomConsoleValue;
  laneFocus: SignLane | null;
  setLaneFocus: (lane: SignLane | null) => void;
  children: ReactNode;
}) {
  const laneFocusValue = useMemo<RoomConsoleLaneFocusValue>(
    () => ({ laneFocus, setLaneFocus }),
    [laneFocus, setLaneFocus],
  );
  return (
    <RoomConsoleContext.Provider value={value}>
      <RoomConsoleLaneFocusContext.Provider value={laneFocusValue}>
        {children}
      </RoomConsoleLaneFocusContext.Provider>
    </RoomConsoleContext.Provider>
  );
}
