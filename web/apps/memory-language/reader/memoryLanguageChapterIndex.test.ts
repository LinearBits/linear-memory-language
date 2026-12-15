import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { seoRoute } from '@/lib/seo';
import {
  MEMORY_LANGUAGE_CHAPTER_INDEX,
  MEMORY_LANGUAGE_QUESTION_COUNT,
} from './memoryLanguageChapterIndex';
import {
  MEMORY_LANGUAGE_QUIZ_CHAPTERS,
  MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT,
} from './memoryLanguageQuizData';
import { buildMemoryLanguageSeo } from '@/lib/memory/memoryLanguageSeo';
import { MEMORY_LANGUAGE_CORE_CHAPTER_IDS } from '@/lib/memory/memoryLanguageCoreChapterIds';
import { MEMORY_LANGUAGE_QUIZ_CORE_CHAPTERS } from './memoryLanguageQuizCore';

describe('memory language chapter index', () => {
  it('keeps the first paint of the search chapter aligned with its published content', () => {
    const html = readFileSync(
      new URL('../../../../../linear-bits-oss/web/index.html', import.meta.url),
      'utf8',
    );
    const chapter = MEMORY_LANGUAGE_QUIZ_CORE_CHAPTERS.find(
      (item) => item.id === 'search-and-order',
    );
    const image = chapter?.questions[0];
    expect(chapter).toBeDefined();
    expect(html).toContain(`<h1>${chapter?.title}</h1>`);
    expect(html).toContain(chapter?.eyebrow);
    expect(html).toContain(chapter?.summary);
    expect(html).toContain(image?.imageSources?.[0]?.src);
    expect(html).toContain('class="boot-chapter-preview"');
  });

  it('matches every full chapter, in order, without carrying its questions', () => {
    expect(MEMORY_LANGUAGE_CHAPTER_INDEX).toEqual(
      MEMORY_LANGUAGE_QUIZ_CHAPTERS.map(({ id, title, eyebrow, summary, accent, questions }) => ({
        id,
        title,
        eyebrow,
        summary,
        accent,
        questionIds: questions.map((question) => question.id),
      })),
    );
    expect(MEMORY_LANGUAGE_QUESTION_COUNT).toBe(MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT);
  });

  it('keeps the small chapter payload aligned with the first chapter routes', () => {
    const ids = [...MEMORY_LANGUAGE_CORE_CHAPTER_IDS];
    expect(MEMORY_LANGUAGE_QUIZ_CORE_CHAPTERS.map((chapter) => chapter.id)).toEqual(ids);
    expect(MEMORY_LANGUAGE_CHAPTER_INDEX.slice(0, ids.length).map((chapter) => chapter.id)).toEqual(
      ids,
    );
  });

  it('gives the course root the same SEO as the full chapters would', () => {
    const route = seoRoute('learn-memory-language');
    const origin = 'https://linearbits.com';
    expect(
      buildMemoryLanguageSeo({ origin, route, chapters: MEMORY_LANGUAGE_CHAPTER_INDEX }),
    ).toEqual(buildMemoryLanguageSeo({ origin, route, chapters: MEMORY_LANGUAGE_QUIZ_CHAPTERS }));
  });
});
