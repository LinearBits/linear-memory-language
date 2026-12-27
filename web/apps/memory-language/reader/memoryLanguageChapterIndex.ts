import type { MemoryLanguageQuizChapter } from './memoryLanguageQuizData';
import { MEMORY_LANGUAGE_QUIZ_QUESTION_IDS } from '@/lib/memory/memoryLanguageQuizQuestionIds';

/**
 * What the route, its SEO and the quiz-path cards need about each chapter,
 * without the questions themselves. The full chapters carry every prompt, hint
 * and explanation plus the grammar showcase and cipher-art manifest they are
 * built from (~80 KB gzip). The first five chapters load a smaller payload;
 * later chapters and the quiz dialog load the full list.
 * `memoryLanguageChapterIndex.test.ts` keeps this list identical to the full chapters.
 */
export type MemoryLanguageChapterSummary = Readonly<
  Pick<MemoryLanguageQuizChapter, 'id' | 'title' | 'eyebrow' | 'summary' | 'accent'> & {
    /** In path order: a slice of {@link MEMORY_LANGUAGE_QUIZ_QUESTION_IDS}. */
    questionIds: readonly string[];
  }
>;

// Chapter 14 is built from the grammar showcase's inference rules, so its size
// follows the published id list rather than a number kept here.
const INFERENCE_QUESTION_COUNT = MEMORY_LANGUAGE_QUIZ_QUESTION_IDS.filter((id) =>
  id.startsWith('inference-'),
).length;

const CHAPTERS = [
  {
    id: 'keepers-and-first-signs',
    title: 'Read the first movement',
    eyebrow: 'Chapter 1 · Keepers and first signs',
    summary: 'Read breadth, depth, recursion, and memoization from how work moves.',
    accent: '#4fc8c4',
    questionCount: 4,
  },
  {
    id: 'search-and-order',
    title: 'Tell the searches apart',
    eyebrow: 'Chapter 2 · Search and order',
    summary: 'Use the number of windows, the discarded space, and the room architecture.',
    accent: '#f0b23e',
    questionCount: 4,
  },
  {
    id: 'motion-and-state',
    title: 'Read cycles and ordered state',
    eyebrow: 'Chapter 3 · Motion and state',
    summary: 'Compare two cycle tests, the two stack pop rules, and ordered data against a heap.',
    accent: '#6aa6f5',
    questionCount: 6,
  },
  {
    id: 'strategy-shapes',
    title: 'Recognize strategy shapes',
    eyebrow: 'Chapter 4 · Strategy shapes',
    summary: 'Tell finished order, active sorting, greedy commitment, and failed return apart.',
    accent: '#b48df2',
    questionCount: 4,
  },
  {
    id: 'structure-rooms',
    title: 'Know the room on sight',
    eyebrow: 'Chapter 5 · Structure rooms',
    summary: 'Finish by reading the architecture before any character begins to move.',
    accent: '#3ddc84',
    questionCount: 4,
  },
  {
    id: 'paradigm-signs',
    title: 'Read the strategy signs',
    eyebrow: 'Chapter 6 · Paradigm signs',
    summary: 'Name the strategy from helpers, sheets, baskets, barriers, and machines.',
    accent: '#f2917a',
    questionCount: 10,
  },
  {
    id: 'field-signs',
    title: 'Read the signs in the field',
    eyebrow: 'Chapter 7 · Field signs',
    summary:
      'Boards, weighted paths, movement and piles: working signs that carry a technique into a scene.',
    accent: '#e8c14b',
    questionCount: 10,
  },
  {
    id: 'helper-steps-and-rooms',
    title: 'Helper steps and working rooms',
    eyebrow: 'Chapter 8 · Helpers and rooms',
    summary:
      'Subordinate steps drawn into the data, then the first rooms: read the structure off the walls.',
    accent: '#79cfa0',
    questionCount: 10,
  },
  {
    id: 'rooms-of-record',
    title: 'Rooms of record and machines',
    eyebrow: 'Chapter 9 · Rooms of record',
    summary: 'Shelves, boards, conveyors, panels and benches: the structures that keep the score.',
    accent: '#5fb2e8',
    questionCount: 8,
  },
  {
    id: 'props-of-the-run',
    title: 'Props of the run',
    eyebrow: 'Chapter 10 · Run props',
    summary: 'Pegs, lids, vessels and racks along the pantry run and the letter rail.',
    accent: '#e8a13e',
    questionCount: 12,
  },
  {
    id: 'props-of-cabinets-and-chains',
    title: 'Props of cabinets and chains',
    eyebrow: 'Chapter 11 · Cabinet props',
    summary:
      'Tags, hooks, rings and carabiners: the small hardware of maps, lists, landings and stacks.',
    accent: '#c78be8',
    questionCount: 10,
  },
  {
    id: 'props-of-boards-and-floors',
    title: 'Props of boards and floors',
    eyebrow: 'Chapter 12 · Board props',
    summary: 'Corkboards, tiles, drawers and spacers: state written onto the surfaces of the room.',
    accent: '#6ee0c8',
    questionCount: 10,
  },
  {
    id: 'props-of-shelves-and-machines',
    title: 'Props of shelves and machines',
    eyebrow: 'Chapter 13 · Machine props',
    summary:
      'Troughs, flaps, levers and mirrored shelves: the moving parts of streams, heaps and designs.',
    accent: '#f27ba0',
    questionCount: 10,
  },
  {
    id: 'read-between-the-clues',
    title: 'Read between the clues',
    eyebrow: 'Chapter 14 · Inference cues',
    summary:
      'Read visible cause and effect: reuse, stale answers, shared work, limits, state changes, and time.',
    accent: '#d69d5b',
    questionCount: INFERENCE_QUESTION_COUNT,
  },
  {
    id: 'separate-the-signals',
    title: 'Separate the signals',
    eyebrow: 'Chapter 15 · Core signals',
    summary:
      'Read the body for DP direction, count rug stripes for difficulty, and read the environment for runtime.',
    accent: '#80b88e',
    questionCount: 12,
  },
] as const;

export const MEMORY_LANGUAGE_CHAPTER_INDEX: readonly MemoryLanguageChapterSummary[] =
  CHAPTERS.reduce<{ offset: number; chapters: MemoryLanguageChapterSummary[] }>(
    ({ offset, chapters }, { questionCount, ...chapter }) => {
      const questionIds = MEMORY_LANGUAGE_QUIZ_QUESTION_IDS.slice(offset, offset + questionCount);
      chapters.push({ ...chapter, questionIds });
      return { offset: offset + questionCount, chapters };
    },
    { offset: 0, chapters: [] },
  ).chapters;

export const MEMORY_LANGUAGE_QUESTION_COUNT = MEMORY_LANGUAGE_QUIZ_QUESTION_IDS.length;
