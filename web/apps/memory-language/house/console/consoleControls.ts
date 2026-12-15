import type { MemoryRoomStudyControl, MemoryRoomStudyRailTab } from '../../rooms/house';
import type { MemoryRoomHelpExtraRow } from '../../rooms/houseConsole';
import type { ConsoleFace } from './consoleContext';

/**
 * Where each study control lives on the page, and so which ones the provider
 * answers keys for. One table on purpose: the keys are gated by the union and
 * the buttons by the groups, so a control can never have a live key and no
 * visible home, or the reverse.
 *
 * - plate: the dock's Plate toolbar (Annotations, Full plate).
 * - practice: the dock's Train fold (Walk, Aloud, Place the dots, Recall).
 * - console: `c` lands on the Code face through `onFocusSolution`.
 */
export const CONSOLE_CONTROL_GROUPS = {
  plate: ['annotations', 'immersive'],
  practice: ['walk', 'narrate', 'dots-drill', 'recall'],
  console: ['code'],
} as const satisfies Record<string, readonly MemoryRoomStudyControl[]>;

export const PLATE_CONTROLS: readonly MemoryRoomStudyControl[] = CONSOLE_CONTROL_GROUPS.plate;

export const PRACTICE_CONTROLS: readonly MemoryRoomStudyControl[] = CONSOLE_CONTROL_GROUPS.practice;

export const PAGE_STUDY_CONTROLS: readonly MemoryRoomStudyControl[] = [
  ...CONSOLE_CONTROL_GROUPS.plate,
  ...CONSOLE_CONTROL_GROUPS.practice,
  ...CONSOLE_CONTROL_GROUPS.console,
];

/** A comparison holds the body: no plate of this room to act on, so no keys. */
export const COMPARE_CONTROLS: readonly MemoryRoomStudyControl[] = [];

// Module constants, not inline literals: the rail memoizes its tab model on
// these arrays' identity.
export const NO_LEADING_TABS: readonly MemoryRoomStudyRailTab[] = [];

/** The Dossier is Recall · Notes · About; clues live in the ribbon, the cast in Spatial. */
export const DOSSIER_OMIT_TAB_IDS: readonly string[] = ['clues', 'cast'];

/**
 * The page's own keys, listed under "This page" in the cheat sheet. The arrows
 * are not repeated here: the provider's sheet already lists them, and while a
 * walk runs they step the walk instead.
 */
export const PAGE_KEY_ROWS: readonly MemoryRoomHelpExtraRow[] = [
  { keys: 'E', label: 'Depth — from the room down to the code' },
  { keys: 'L', label: 'Spatial — the room, decoded' },
  { keys: 'S', label: 'Similar rooms' },
  { keys: '/ or G', label: 'Search the house' },
];

export const FACE_LABEL: Readonly<Record<ConsoleFace, string>> = {
  code: 'Code',
  depth: 'Depth',
  spatial: 'Spatial',
  similar: 'Similar',
  dossier: 'Dossier',
};

export const FACE_KEY: Readonly<Partial<Record<ConsoleFace, string>>> = {
  code: 'C',
  depth: 'E',
  spatial: 'L',
  similar: 'S',
};
