import type { CSSProperties } from 'react';
import type { PalaceDefinition } from './palaces';

export interface LibraryTotals {
  readonly worlds: number;
  readonly rooms: number;
  readonly scenes: number;
  /** Scenes remembered on this device across every palace. */
  readonly remembered: number;
}

/** The whole library at a glance, counting only progress for palaces it still has. */
export function libraryTotals(
  palaces: readonly PalaceDefinition[],
  remembered: Readonly<Record<string, number>>,
): LibraryTotals {
  let rooms = 0;
  let scenes = 0;
  let done = 0;
  for (const palace of palaces) {
    rooms += palace.rooms.length;
    scenes += palace.sceneCount;
    done += remembered[palace.id] ?? 0;
  }
  return { worlds: palaces.length, rooms, scenes, remembered: done };
}

/** Hands a palace's own colours to the card, banner, and list styles. */
export function paletteStyle(palace: PalaceDefinition): CSSProperties {
  return {
    '--palace-accent': palace.palette.accent,
    '--palace-glow': palace.palette.glow,
    '--palace-surface': palace.palette.surface,
  } as CSSProperties;
}
