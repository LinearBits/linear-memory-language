/**
 * What the Memory Rooms console may take from a single room's study engine.
 *
 * `house.ts` stays the house's entry for whole surfaces (the host, the payload
 * hook, plate URLs); this one hands out the leaves the console lays out
 * itself. Leaf modules only, never the `study/` or `decoder/` barrels.
 */
export { MemoryRoomPlateAsides, MemoryRoomStudyPlate } from './study/MemoryRoomStudyPlate';
export { MemoryRoomStudyCode } from './study/MemoryRoomStudyCode';
export { MemoryRoomStudyRail, CastTab } from './study/MemoryRoomStudyRail';
export { MemoryRoomStudyToolbar } from './study/MemoryRoomStudyToolbar';
export { MemoryRoomDepth } from './study/MemoryRoomDepth';
export { useMemoryRoomStudyActivity } from './study/MemoryRoomStudyContext';
export { useMemoryRoomScene, type MemoryRoomSceneFocus } from './decoder/MemoryRoomSceneProvider';
export {
  orderedFacts,
  focusFor,
  focusMatches,
  relatedHotspot,
  humanizeSlot,
} from './study/studyFocus';
export {
  cueCodeBlock,
  type CueLineMatch,
} from '@/surfaces/learning/learn/memory-room/study/inferredCode';
export { memoryRoomPlateClaim } from './decoder/plateClaim';
export {
  MemoryRoomStudySlotsContext,
  type MemoryRoomStudySlots,
  type MemoryRoomHelpExtraRow,
} from './study/MemoryRoomStudySlots';
export type {
  MemoryRoomSceneSpec,
  MemoryRoomSceneFact,
  MemoryRoomGrammarSlot,
} from '@/surfaces/learning/learn/memory-room/decoder/types';
