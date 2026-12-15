import { createContext, useContext, type ReactNode } from 'react';
import type { MemoryRoomSceneFact } from '@/surfaces/learning/learn/memory-room/decoder/types';

export type MemoryRoomHelpExtraRow = Readonly<{ keys: string; label: string }>;

/**
 * What a host may add to the shared study surfaces without forking them.
 *
 * Default-null on purpose: the per-problem dialog never provides it, so every
 * surface renders exactly what it did before the page grew a console.
 */
export type MemoryRoomStudySlots = Readonly<{
  concealIdentity?: boolean;
  /** Rendered as div.mroom-immersive__slot inside .mroom-immersive__body, right after .mroom-immersive__stage. */
  immersiveSlot?: ReactNode;
  /** Sets data-variant on the .mroom-immersive root. */
  immersiveVariant?: 'console';
  /** Extra cheat-sheet rows under h3 'This page' (dl.mroom-help__extras). */
  helpExtras?: readonly MemoryRoomHelpExtraRow[];
  /** Rendered in div.mroom-help__footer after the rows. */
  helpFooter?: ReactNode;
  /** Decorative lead for each sentence-strip chip (span.mroom-strip__lead[aria-hidden]). */
  stripLead?: (fact: MemoryRoomSceneFact) => ReactNode;
}>;

export const MemoryRoomStudySlotsContext = createContext<MemoryRoomStudySlots | null>(null);

export function useMemoryRoomStudySlots(): MemoryRoomStudySlots | null {
  return useContext(MemoryRoomStudySlotsContext);
}
