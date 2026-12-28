import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { MEMORY_LANGUAGE_CIPHER_ART } from '@/content/_generated/memoryLanguageCipherArt';
import { MEMORY_LANGUAGE_SHOWCASE } from '@/content/_generated/memoryLanguageShowcase';
import { CIPHER_THUMB } from '@/lib/memory/cipherArtGeometry';
import {
  MEMORY_LANGUAGE_QUIZ_CHAPTERS,
  MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT,
  orderQuizChoices,
  type MemoryLanguageQuizChapter,
} from './memoryLanguageQuizData';
import { MEMORY_LANGUAGE_QUIZ_QUESTION_IDS } from '@/lib/memory/memoryLanguageQuizQuestionIds';

/** Learn serves the art; vitest runs from linear-bits/web. */
const LEARN_PUBLIC = join(process.cwd(), 'public');

const chapters: readonly MemoryLanguageQuizChapter[] = MEMORY_LANGUAGE_QUIZ_CHAPTERS;
const questions = chapters.flatMap((chapter) => chapter.questions);

/**
 * The alt text and prompt must let a reader play from the picture without
 * being told the answer. The blocklist names the techniques the original bank
 * guarded, plus the ones the cipher-art expansion can leak.
 */
const TECHNIQUE_LEAK =
  /\b(BFS|DFS|Dijkstra|memoization|memoized|backtracking|greedy|monotonic|recursion|recursive|binary search|sliding window|two[- ]pointers?|prefix[- ]sums?|union[- ]find|segment tree|quickselect)\b/i;

describe('memoryLanguageQuizData', () => {
  it('runs fifteen ordered chapters to a 140-question bank', () => {
    expect(chapters.map((chapter) => chapter.id)).toEqual([
      'keepers-and-first-signs',
      'search-and-order',
      'motion-and-state',
      'strategy-shapes',
      'structure-rooms',
      'paradigm-signs',
      'field-signs',
      'helper-steps-and-rooms',
      'rooms-of-record',
      'props-of-the-run',
      'props-of-cabinets-and-chains',
      'props-of-boards-and-floors',
      'props-of-shelves-and-machines',
      'read-between-the-clues',
      'separate-the-signals',
    ]);
    expect(MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT).toBe(140);
    expect(questions).toHaveLength(140);
    expect(questions.every((question) => question.choices.length === 2)).toBe(true);
  });

  it('keeps first chapter images within the mobile transfer budget', () => {
    for (const chapter of chapters) {
      const mobile = chapter.questions[0]?.imageSources?.find((source) => source.width === 768);
      expect(mobile, chapter.id).toBeDefined();
      expect(statSync(join(LEARN_PUBLIC, mobile!.src)).size, chapter.id).toBeLessThan(60_000);
    }
  });

  it('keeps the passport id allowlist identical to the published questions', () => {
    // The progress store validates against the allowlist so the sync path does
    // not load this module; a question added here must be added there too.
    expect(MEMORY_LANGUAGE_QUIZ_QUESTION_IDS).toEqual(questions.map((question) => question.id));
  });

  it('teaches every inference rule from canonical observation to code and its near miss', () => {
    const chapter = chapters.find((item) => item.id === 'read-between-the-clues')!;
    expect(chapter.questions.map((question) => question.id)).toEqual(
      MEMORY_LANGUAGE_SHOWCASE.inferences.map((rule) => `inference-${rule.id}`),
    );
    for (const [index, rule] of MEMORY_LANGUAGE_SHOWCASE.inferences.entries()) {
      const question = chapter.questions[index]!;
      expect(question.prompt).toBe(rule.question);
      expect(question.hint).toBe(rule.hint);
      expect(question.imageAlt).toBe(rule.observation);
      const art = MEMORY_LANGUAGE_CIPHER_ART[`inference/${rule.id}`]!;
      expect(question.imageWidth).toBe(art.sheetWidth);
      expect(question.imageHeight).toBe(art.sheetHeight);
      expect(question.choices.find((choice) => choice.id === question.correctChoice)?.label).toBe(
        rule.meaning.charAt(0).toUpperCase() + rule.meaning.slice(1),
      );
      expect(question.choices.find((choice) => choice.id !== question.correctChoice)?.label).toBe(
        rule.nearMiss.charAt(0).toUpperCase() + rule.nearMiss.slice(1),
      );
      for (const choice of question.choices) expect(choice.label).toMatch(/^[A-Z]/);
      expect(question.feedback.correct).toContain(`This is ${rule.meaning} because`);
      expect(question.feedback.wrong).toBe(question.feedback.correct);
      for (const value of [rule.inference, rule.code, rule.nearMissRequires]) {
        expect(question.feedback.correct).toContain(value);
        expect(question.feedback.wrong).toContain(value);
      }
    }
    expect(
      new Set(
        chapter.questions.map((question) =>
          question.choices.findIndex((choice) => choice.id === question.correctChoice),
        ),
      ),
    ).toEqual(new Set([0, 1]));
  });

  it('keeps every chapter even-sized so a dialog spread never straddles chapters', () => {
    for (const chapter of chapters) {
      expect(chapter.questions.length % 2, `${chapter.id} question count`).toBe(0);
      expect(chapter.questions.length).toBeGreaterThanOrEqual(4);
    }
  });

  it('puts related or easily confused rules on the same spread', () => {
    const pairs = [
      ['gigabyte-ripples', 'badger-deep-tunnel'],
      ['gear-nest', 'dex-big-head'],
      ['too-hot-too-cold', 'split-staircase'],
      ['two-windows', 'sliding-window'],
      ['two-walkers', 'looping-footprints'],
      ['taller-arrival', 'beacon-shorter-arrival'],
      ['beacon-height-lineup', 'beacon-shelf-rank'],
      ['sorted-jars', 'modifier-sorting'],
      ['minions', 'beacon-minion-basket'],
      ['lamp-carrier', 'beacon-shortest-rope'],
      ['prop-adjacent-hands', 'prop-under-arm-temp'],
      ['prop-prefix-vessel-row', 'prop-two-end-vessels'],
      ['prop-graph-clusters-components', 'prop-corkboard-photo-flip'],
    ];
    for (const [first, second] of pairs) {
      const chapter = chapters.find((item) =>
        item.questions.some((question) => question.id === first),
      );
      const firstIndex = chapter?.questions.findIndex((question) => question.id === first) ?? -1;
      const secondIndex = chapter?.questions.findIndex((question) => question.id === second) ?? -1;
      expect(firstIndex, first).toBeGreaterThanOrEqual(0);
      expect(secondIndex, second).toBe(firstIndex + 1);
      expect(Math.floor(firstIndex / 2), `${first} and ${second}`).toBe(
        Math.floor(secondIndex / 2),
      );
    }
  });

  it('covers both DP directions and every updated difficulty and runtime illustration', () => {
    const chapter = chapters.find((item) => item.id === 'separate-the-signals')!;
    const artKeys = chapter.questions.map((question) => question.artKey);
    expect(artKeys).toContain('beacon/big-head');
    expect(artKeys).toContain('state/building-from-solved-states');
    for (const key of Object.keys(MEMORY_LANGUAGE_CIPHER_ART)) {
      if (key.startsWith('difficulty/') || key.startsWith('climb/')) {
        expect(artKeys, key).toContain(key);
      }
    }
    const rolled = questions.find((question) => question.id === 'beacon-rolled-sheet')!;
    expect(rolled.imageAlt).toContain('unmarked torn page');
    expect(rolled.feedback.correct).toContain('bottom-up DP');
    expect(rolled.feedback.correct).toContain('O(1) auxiliary space');
  });

  it('keeps chapter and question identifiers unique', () => {
    const chapterIds = chapters.map((chapter) => chapter.id);
    const questionIds = questions.map((question) => question.id);

    expect(new Set(chapterIds).size).toBe(chapterIds.length);
    expect(new Set(questionIds).size).toBe(questionIds.length);
  });

  it('covers each teachable cipher cue once while retaining bespoke artwork for twins', () => {
    const bespokeTwins = new Set([
      'beacon/gear-nest',
      'beacon/greedy-grab',
      'beacon/lamp-carrier',
      'beacon/minions',
      'beacon/sad-return',
      'beacon/sliding-window',
      'beacon/split-staircase',
      'beacon/taller-arrival',
      'beacon/too-hot-too-cold',
      'beacon/two-walkers',
      'setting/nesting-drawers',
      'setting/plate-tower',
      'setting/stairwell-landing',
      'setting/ticket-hallway',
    ]);
    const usedArt = new Set(questions.flatMap((question) => question.artKey ?? []));
    const byId = new Map(questions.map((question) => [question.id, question]));
    expect(byId.get('looping-footprints')?.imagePath).toBe(
      MEMORY_LANGUAGE_CIPHER_ART['beacon/looping-footprints']!.thumb,
    );

    for (const key of Object.keys(MEMORY_LANGUAGE_CIPHER_ART)) {
      if (key.startsWith('state/') || key.startsWith('tone/')) continue;
      if (bespokeTwins.has(key)) {
        const id = key.split('/')[1]!;
        expect(byId.get(id)?.imagePath, key).toBe(`/assets/memory-language/quiz/${id}.webp`);
        expect(usedArt.has(key), key).toBe(false);
      } else {
        expect(usedArt.has(key), key).toBe(true);
      }
    }
  });

  it('points every correct answer at one of the two choices', () => {
    for (const question of questions) {
      expect(new Set(question.choices.map((choice) => choice.id)).size).toBe(2);
      expect(question.choices.some((choice) => choice.id === question.correctChoice)).toBe(true);
    }
  });

  it('resolves every scene: quiz shoots by convention, cipher art from the manifest', () => {
    for (const question of questions) {
      if (question.artKey) {
        const art = MEMORY_LANGUAGE_CIPHER_ART[question.artKey];
        expect(art, `${question.id} art for ${question.artKey}`).toBeTruthy();
        expect([art!.sheet, art!.thumb]).toContain(question.imagePath);
        const isThumb = question.imagePath === art!.thumb;
        expect(question.imageWidth).toBe(isThumb ? CIPHER_THUMB.width : art!.sheetWidth);
        expect(question.imageHeight).toBe(isThumb ? CIPHER_THUMB.height : art!.sheetHeight);
        if (!isThumb) expect(question.imageSources).toBeDefined();
      } else {
        expect(question.imagePath).toBe(`/assets/memory-language/quiz/${question.id}.webp`);
        expect(question.imageSources).toBeDefined();
      }
      if (question.imageSources) {
        const sources = question.imageSources;
        expect(sources.at(-1)).toMatchObject({
          src: question.imagePath,
          width: question.imageWidth,
        });
        expect(sources.map(({ width }) => width)).toEqual(
          [...new Set(sources.map(({ width }) => width))].sort((a, b) => a - b),
        );
        for (const source of sources) {
          expect(
            existsSync(join(LEARN_PUBLIC, source.src)),
            `${question.id} responsive image ${source.src}`,
          ).toBe(true);
        }
      }
      expect(
        existsSync(join(LEARN_PUBLIC, question.imagePath)),
        `${question.id} image ${question.imagePath}`,
      ).toBe(true);
      expect(question.imageAlt.length).toBeGreaterThanOrEqual(100);
    }
  });

  it('keeps the original two-windows passport id while teaching the two-sequence cue', () => {
    const question = questions.find((item) => item.id === 'two-windows')!;
    const art = MEMORY_LANGUAGE_CIPHER_ART['beacon/two-windows']!;
    expect(question.imagePath).toBe(art.thumb);
    expect(question.prompt).toContain('two parallel rails');
    expect(question.imageAlt).toContain('each frame exactly one tile wide');
    expect(question.feedback.correct).toContain('two sequences');
    expect(question.feedback.correct).toContain('merging two sorted arrays');
    expect(MEMORY_LANGUAGE_QUIZ_QUESTION_IDS).toContain(question.id);
  });

  it('never leaks the answer through the scene description or the prompt', () => {
    for (const question of questions) {
      expect(question.imageAlt, `${question.id} alt`).not.toMatch(TECHNIQUE_LEAK);
      const correct = question.choices.find((choice) => choice.id === question.correctChoice)!;
      for (const choice of question.choices) {
        expect(
          question.imageAlt.toLowerCase(),
          `${question.id} alt contains choice label`,
        ).not.toContain(choice.label.toLowerCase());
      }
      expect(
        question.prompt.toLowerCase(),
        `${question.id} prompt contains the answer`,
      ).not.toContain(correct.label.toLowerCase());
    }
  });

  it('does not give the answer away by position', () => {
    const correctFirst = questions.filter(
      (question) => question.choices[0]?.id === question.correctChoice,
    ).length;
    // The authored banks list the right reading first; the shipped order must
    // not, or "always pick A" passes the City Decoder.
    expect(correctFirst / questions.length).toBeGreaterThan(0.35);
    expect(correctFirst / questions.length).toBeLessThan(0.65);
    for (const chapter of chapters) {
      expect(
        new Set(
          chapter.questions.map((question) =>
            question.choices.findIndex((choice) => choice.id === question.correctChoice),
          ),
        ),
        chapter.id,
      ).toEqual(new Set([0, 1]));
    }
  });

  it('orders each pair by the question ids alone, the same way every time', () => {
    const chapter = chapters[0]!;
    const shuffled: MemoryLanguageQuizChapter = {
      ...chapter,
      questions: [...chapter.questions].reverse().map((question) => ({
        ...question,
        choices: [question.choices[1]!, question.choices[0]!],
      })),
    };
    const firstIds = (source: MemoryLanguageQuizChapter) =>
      Object.fromEntries(
        orderQuizChoices(source).questions.map((question) => [
          question.id,
          question.choices[0]!.id,
        ]),
      );
    expect(firstIds(shuffled)).toEqual(firstIds(chapter));
    expect(orderQuizChoices(chapter).questions).toEqual(chapter.questions);
  });

  it('teaches from visible behavior in the canonical feedback format', () => {
    for (const question of questions) {
      expect(question.prompt).not.toMatch(/which character owns|who owns/i);
      expect(question.hint.split(/\s+/).length).toBeGreaterThanOrEqual(8);

      for (const explanation of [question.feedback.correct, question.feedback.wrong]) {
        expect(explanation, question.id).toMatch(/^This is .+ because .+\./);
        expect(explanation, question.id).toMatch(/\bwould require\b/);
        expect(explanation, question.id).toMatch(/\bIn code, .+\.$/);
      }
    }
  });
});
