import { MEMORY_LANGUAGE_QUIZ_CORE_CHAPTERS } from './memoryLanguageQuizCore';
import { MEMORY_LANGUAGE_QUIZ_EXPANSION_CHAPTERS } from './memoryLanguageQuizExpansion';
import { MEMORY_LANGUAGE_QUIZ_INFERENCE_CHAPTER } from './memoryLanguageQuizInferences';
import { MEMORY_LANGUAGE_QUIZ_RULES_CHAPTER } from './memoryLanguageQuizRules';
import type {
  MemoryLanguageQuizChapter,
  MemoryLanguageQuizQuestion,
} from './memoryLanguageQuizTypes';

export type {
  MemoryLanguageQuizChapter,
  MemoryLanguageQuizChoice,
  MemoryLanguageQuizQuestion,
} from './memoryLanguageQuizTypes';

/** FNV-1a with a final avalanche, so neighbouring ids do not share a parity. */
function stableIdHash(id: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < id.length; index += 1) {
    hash ^= id.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x85ebca6b);
  hash ^= hash >>> 13;
  hash = Math.imul(hash, 0xc2b2ae35);
  hash ^= hash >>> 16;
  return hash >>> 0;
}

function placeCorrectChoice(
  question: MemoryLanguageQuizQuestion,
  correctFirst: boolean,
): MemoryLanguageQuizQuestion {
  const correct = question.choices.find((choice) => choice.id === question.correctChoice);
  const other = question.choices.find((choice) => choice.id !== question.correctChoice);
  if (!correct || !other) return question;
  const choices: MemoryLanguageQuizQuestion['choices'] = correctFirst
    ? [correct, other]
    : [other, correct];
  return choices[0] === question.choices[0] ? question : { ...question, choices };
}

/**
 * Two readings per picture make the position half the answer, and the
 * authored banks list the right reading first. Each chapter's questions are
 * ranked by a hash of their ids and the first half keep the right reading in
 * front: decided by ids alone (the same on every render and reload, whatever
 * order the chapter lists them in), and an even split in every chapter.
 * Grading stays on `correctChoice`, which is an id, never a position.
 */
export function orderQuizChoices(chapter: MemoryLanguageQuizChapter): MemoryLanguageQuizChapter {
  const ranked = chapter.questions
    .map((question) => question.id)
    .sort((a, b) => stableIdHash(a) - stableIdHash(b) || a.localeCompare(b));
  const correctFirst = new Set(ranked.slice(0, Math.ceil(ranked.length / 2)));
  return {
    ...chapter,
    questions: chapter.questions.map((question) =>
      placeCorrectChoice(question, correctFirst.has(question.id)),
    ),
  };
}

export const MEMORY_LANGUAGE_QUIZ_CHAPTERS: readonly MemoryLanguageQuizChapter[] = [
  ...MEMORY_LANGUAGE_QUIZ_CORE_CHAPTERS,
  ...MEMORY_LANGUAGE_QUIZ_EXPANSION_CHAPTERS,
  MEMORY_LANGUAGE_QUIZ_INFERENCE_CHAPTER,
  MEMORY_LANGUAGE_QUIZ_RULES_CHAPTER,
].map(orderQuizChoices);

export const MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT = MEMORY_LANGUAGE_QUIZ_CHAPTERS.reduce(
  (total, chapter) => total + chapter.questions.length,
  0,
);
