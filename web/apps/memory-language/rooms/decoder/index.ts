/**
 * Decoder public face for the single-room product (dialog, study plate).
 * The Memory Rooms house must import `@/surfaces/learning/learn/memory-room/house` instead:
 * this barrel also re-exports `roomDecodeRegistry`.
 */
export { MemoryRoomPhotoStage } from './MemoryRoomPhotoStage';
export { MemoryRoomSceneExplorer } from './MemoryRoomSceneExplorer';
export {
  MemoryRoomSceneProvider,
  useMemoryRoomScene,
  type MemoryRoomSceneFocus,
  type MemoryRoomSceneMode,
} from './MemoryRoomSceneProvider';
export {
  applyAuthoredHotspots,
  AUTHORED_MEMORY_ROOM_ASSET_PATHS,
  buildMemoryRoomSceneSpec,
  MEMORY_ROOM_CHARACTER_IDS,
  MEMORY_ROOM_CHARACTERS,
  memoryRoomCharacter,
  memoryRoomCharacterId,
  type MemoryRoomCharacterId,
  type MemoryRoomCharacterProfile,
  type MemoryRoomCharacterRole,
  type MemoryRoomGrammarSlot,
  type MemoryRoomHotspot,
  type MemoryRoomHotspotOrigin,
  type MemoryRoomProbe,
  type MemoryRoomSceneBase,
  type MemoryRoomSceneCharacter,
  type MemoryRoomSceneFact,
  type MemoryRoomSceneSpec,
  resolveMemoryRoomScene,
  validateMemoryRoomSceneSpec,
} from '@/shell/memoryLanguageRoomSeam';
export { memoryRoomPlateAlignment } from './plateClaim';
