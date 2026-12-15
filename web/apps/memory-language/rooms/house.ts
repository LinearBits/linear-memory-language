/**
 * What the Memory Rooms house (foyer, workspace, walk) may take from a single
 * room. The house slice is a different product from `memory-room` (one room's
 * decoder and study). Import this entry rather than `decoder/` barrels or the
 * `study/` barrel — those pull registry modules and study CSS into every
 * consumer, including the foyer.
 *
 * Plate alignment is part of this façade (`plateClaim` is not a decoder
 * secret). Problem-plate `.w800.webp` URLs live in `lib/memory/memoryRoomPlate`.
 *
 * The feature-root barrel stays type-only so the dialog shell does not pull
 * decoder CSS into every consumer.
 */
export { MemoryRoomPhotoStage } from './decoder/MemoryRoomPhotoStage';
export { MemoryRoomPlateFooter } from './decoder/MemoryRoomPlateFooter';
export { MemoryRoomSceneProvider } from './decoder/MemoryRoomSceneProvider';
export { memoryRoomPlateAlignment } from './decoder/plateClaim';
export { memoryRoomPlateSrcAttrs } from '@/lib/memory/memoryRoomPlate';
export { useMemoryRoomPayload } from './useMemoryRoomPayload';
export { MemoryRoomHost } from './study/MemoryRoomHost';
export { MemoryRoomStudyRailSheet } from './study/MemoryRoomStudyRail';
export {
  useMemoryRoomStudy,
  type MemoryRoomStudyControl,
  type MemoryRoomStudySubject,
} from './study/MemoryRoomStudyContext';
export { type MemoryRoomStudyRailTab } from './study/MemoryRoomStudyRailContext';
export {
  comparableSolutionVariants,
  pickComparableVariant,
  sharedLanguages,
  useMemoryRoomSolution,
  type MemoryRoomSolution,
} from '@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions';
export {
  MEMORY_ROOM_HOUSE_SCORE_ID,
  drillScoresFor,
  drillWeakness,
  recordDrillScore,
  resetMemoryRoomDrillScoresForTests,
  useDrillLog,
  type MemoryRoomDrillScore,
} from '@/surfaces/learning/learn/memory-room/study/drillScores';
export {
  recordRecallAttempt,
  resetMemoryRoomRecallLogForTests,
  useRecallLog,
  type MemoryRoomRecallAttempt,
} from '@/surfaces/learning/learn/memory-room/study/recallGrades';
export { useMemoryRoomReviewCards } from '@/surfaces/learning/learn/memory-room/study/recallReview';
export {
  MEMORY_ROOM_LEITNER_INTERVALS_DAYS,
  leitnerDaysUntilDue,
  localDaysBetween,
  leitnerStateFor,
} from '@/surfaces/learning/learn/memory-room/study/leitnerQueue';
