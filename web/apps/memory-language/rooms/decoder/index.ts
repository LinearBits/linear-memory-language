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
  MEMORY_ROOM_CHARACTERS,
  memoryRoomCharacter,
  memoryRoomCharacterId,
  type MemoryRoomCharacterProfile,
} from '@/surfaces/learning/learn/memory-room/decoder/characterRegistry';
export { applyAuthoredHotspots } from '@/surfaces/learning/learn/memory-room/decoder/hotspotPlacement';
export { memoryRoomPlateAlignment } from './plateClaim';
export {
  AUTHORED_MEMORY_ROOM_ASSET_PATHS,
  buildMemoryRoomSceneSpec,
  resolveMemoryRoomScene,
  validateMemoryRoomSceneSpec,
} from '@/surfaces/learning/learn/memory-room/decoder/roomDecodeRegistry';
export {
  MEMORY_ROOM_CHARACTER_IDS,
  type MemoryRoomCharacterId,
  type MemoryRoomCharacterRole,
  type MemoryRoomGrammarSlot,
  type MemoryRoomHotspot,
  type MemoryRoomHotspotOrigin,
  type MemoryRoomProbe,
  type MemoryRoomSceneBase,
  type MemoryRoomSceneCharacter,
  type MemoryRoomSceneFact,
  type MemoryRoomSceneSpec,
} from '@/surfaces/learning/learn/memory-room/decoder/types';
