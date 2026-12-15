import { createContext, useContext, type ReactNode } from 'react';
import type { MemoryRoomSceneMode } from '../decoder/MemoryRoomSceneProvider';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';

/**
 * Lifted out of MemoryRoomStudyRail so the toolbar can read the hosted tab
 * model without importing the rail module. The study provider mounts the
 * immersive layer, which mounts the toolbar, so a hook export on the rail
 * file is an ESM cycle.
 */

export type MemoryRoomStudyRailTab = Readonly<{
  id: string;
  label: string;
  content: ReactNode;
  /** Overrides the default Lucide mark for this tab id. */
  icon?: ReactNode;
  /**
   * A sheet overlays the last panel instead of replacing it — Similar is a
   * picker you dismiss, not another study surface.
   */
  presentation?: 'panel' | 'sheet';
}>;

export type MemoryRoomStudyRailState = Readonly<{
  spec: MemoryRoomSceneSpec | null;
  tabs: readonly MemoryRoomStudyRailTab[];
  roomTabs: readonly MemoryRoomStudyRailTab[];
  houseTabs: readonly MemoryRoomStudyRailTab[];
  extraIds: ReadonlySet<string>;
  dockedIds: ReadonlySet<string>;
  railDockIds: ReadonlySet<string>;
  railDockTabs: readonly MemoryRoomStudyRailTab[];
  current: MemoryRoomStudyRailTab | undefined;
  panelTab: MemoryRoomStudyRailTab | undefined;
  sheetOpen: boolean;
  tab: string;
  mode: MemoryRoomSceneMode;
  selectTab: (id: string) => void;
  closeSheet: () => void;
  panelId: string;
  sheetId: string;
  activePanelId: string;
  domId: (kind: 'hotspot' | 'character' | 'fact' | 'panel', id: string) => string;
}>;

export const MemoryRoomStudyRailStateContext = createContext<MemoryRoomStudyRailState | null>(null);

/** The hosted rail — null when the toolbar or page is outside a rail provider. */
export function useMemoryRoomStudyRail(): MemoryRoomStudyRailState | null {
  return useContext(MemoryRoomStudyRailStateContext);
}
