import { QUIZ_EXPANSION_PROP_CHAPTERS } from './memoryLanguageQuizExpansionProps';
import { QUIZ_EXPANSION_ROOM_CHAPTERS } from './memoryLanguageQuizExpansionRooms';
import { QUIZ_EXPANSION_STRATEGY_CHAPTERS } from './memoryLanguageQuizExpansionStrategy';
import type { MemoryLanguageQuizChapter } from './memoryLanguageQuizTypes';

/**
 * Chapters 6–13 of the quiz path: picture quizzes for the remaining
 * beacons, modifiers, rooms and props, authored against the grammar showcase.
 * Inference cues add chapter 14 in `memoryLanguageQuizInferences.ts`.
 *
 * Every question here claims its scene through `artKey`; the image path
 * resolves to the published sheet so the quiz shows the whole room, not the
 * tight 4:3 hero crop. Chapter question counts stay even so the quiz
 * dialog's two-up spreads never straddle a chapter.
 */
export const MEMORY_LANGUAGE_QUIZ_EXPANSION_CHAPTERS: readonly MemoryLanguageQuizChapter[] = [
  ...QUIZ_EXPANSION_STRATEGY_CHAPTERS,
  ...QUIZ_EXPANSION_ROOM_CHAPTERS,
  ...QUIZ_EXPANSION_PROP_CHAPTERS,
];
