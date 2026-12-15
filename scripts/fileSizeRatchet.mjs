export const MAX_PRODUCTION_FILE_LINES = 600;

/**
 * Grandfathered oversized production files in memory-language/web.
 * Shrink-only ratchet: existing entries may stay at or below their recorded
 * line counts while net-new >600 LOC files fail check-arch.mjs.
 */
export const FILE_SIZE_RATCHET = {
  'apps/memory-language/house/BlitzSweep.tsx': 604,
  'apps/memory-language/house/CodeSplit.tsx': 1165,
  'apps/memory-language/house/MemoryRoomsWorkspace.tsx': 694,
  'apps/memory-language/house/foyer/MemoryRoomsFoyer.tsx': 607,
  'apps/memory-language/house/useMemoryRoomsPageState.ts': 670,
  'apps/memory-language/palaces/game/hallwayRenderer.ts': 1301,
  'apps/memory-language/palaces/game/renderer/roomArchitecture.ts': 970,
  'apps/memory-language/palaces/game/renderer/roomResident.ts': 996,
  'apps/memory-language/palaces/game/roomArt.ts': 1179,
  'apps/memory-language/palaces/game/roomIdentity.ts': 842,
  'apps/memory-language/palaces/palaces.ts': 2161,
  'apps/memory-language/reader/MemoryLanguageQuizDialog.tsx': 635,
  'apps/memory-language/reader/memoryLanguageCodeGuideData.ts': 1465,
  'apps/memory-language/reader/memoryLanguageQuizExpansion.ts': 1270,
  'apps/memory-language/rooms/study/MemoryRoomStudyProvider.tsx': 1109,
  'apps/memory-language/rooms/study/MemoryRoomStudyRail.tsx': 1054,
  'apps/memory-language/similar/ProblemSimilarDialog.tsx': 691,
};
