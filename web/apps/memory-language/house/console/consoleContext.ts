import { createContext, useContext, type Context } from 'react';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import type { SignLane } from '../signs/lanes';

/** The console's five faces, in tab order. */
export type ConsoleFace = 'code' | 'depth' | 'spatial' | 'similar' | 'dossier';

export const CONSOLE_FACES: readonly ConsoleFace[] = [
  'code',
  'depth',
  'spatial',
  'similar',
  'dossier',
];

/**
 * What the room console shares with its faces: the door it shows, the room's
 * payload, which face is up, the lane being pointed at, and the two practice
 * hand-offs (the City Decoder on a sign, the confusion pairs drill).
 *
 * Scene state (focus, mode, dots) is NOT in here; it changes on every hover,
 * and faces read it through their own leaves.
 */
export type RoomConsoleValue = Readonly<{
  door: MemoryRoomDoor;
  payload: MemoryRoomPayload | null;
  payloadLoading: boolean;
  face: ConsoleFace;
  setFace: (face: ConsoleFace, options?: Readonly<{ reveal?: boolean }>) => void;
  laneFocus: SignLane | null;
  setLaneFocus: (lane: SignLane | null) => void;
  /**
   * Open the City Decoder on this sign's question (train key), or null = the
   * room's first unmastered sign. Null itself when `memory_language` is off:
   * every Train control hides rather than opening a quiz that is switched off.
   */
  trainSign: ((artKey: string | null) => void) | null;
  pairsOpen: boolean;
  /**
   * The room the open drill was asked to pair this one with ("Drill as a pair
   * with X"); its first round is that pair. Absent or null deals any kin.
   */
  pairsDecoyId?: string | null;
  openPairs: (decoyId?: string) => void;
  closePairs: () => void;
}>;

export type RoomConsoleLaneFocusValue = Readonly<{
  laneFocus: SignLane | null;
  setLaneFocus: (lane: SignLane | null) => void;
}>;

export const RoomConsoleContext: Context<RoomConsoleValue | null> =
  createContext<RoomConsoleValue | null>(null);

export const RoomConsoleLaneFocusContext: Context<RoomConsoleLaneFocusValue | null> =
  createContext<RoomConsoleLaneFocusValue | null>(null);

export function useRoomConsole(): RoomConsoleValue {
  const context = useContext(RoomConsoleContext);
  if (!context) {
    throw new Error('Room console faces must be inside the RoomConsole provider.');
  }
  return context;
}

/**
 * Subscribe only to hover-driven sign lane focus without forcing all faces to
 * re-render on pointer hover. Falls back to `RoomConsoleContext` for unit
 * tests that provide only `RoomConsoleContext.Provider`.
 */
export function useRoomConsoleLaneFocus(): RoomConsoleLaneFocusValue {
  const dedicated = useContext(RoomConsoleLaneFocusContext);
  const consoleCtx = useContext(RoomConsoleContext);
  if (dedicated) return dedicated;
  if (!consoleCtx) {
    throw new Error('Room console faces must be inside the RoomConsole provider.');
  }
  return { laneFocus: consoleCtx.laneFocus, setLaneFocus: consoleCtx.setLaneFocus };
}

export function useOptionalRoomConsole(): RoomConsoleValue | null {
  return useContext(RoomConsoleContext);
}

export function consoleTabId(face: ConsoleFace): string {
  return `mroom-console-tab-${face}`;
}

export function consolePanelId(face: ConsoleFace): string {
  return `mroom-console-panel-${face}`;
}
