import { describe, expect, it } from 'vitest';
import { seoRoute } from '@/lib/seo';
import { MEMORY_LANGUAGE_QUIZ_CHAPTERS } from './memoryLanguageQuizData';
import { MEMORY_LANGUAGE_CHAPTERS } from '@/content/_generated/memoryLanguageChapters';
import {
  buildMemoryLanguageSeo,
  memoryLanguageChapterPath,
  memoryLanguageSeoChapter,
} from '@/lib/memory/memoryLanguageSeo';

const ORIGIN = 'https://linearbits.com';

describe('Memory Language SEO', () => {
  it('lists all 15 public chapter URLs on the course root', () => {
    const seo = buildMemoryLanguageSeo({
      origin: ORIGIN,
      route: seoRoute('learn-memory-language'),
      chapters: MEMORY_LANGUAGE_QUIZ_CHAPTERS,
    });
    const list = seo.structuredData?.find((node) => node['@type'] === 'ItemList');
    expect(MEMORY_LANGUAGE_QUIZ_CHAPTERS).toHaveLength(15);
    expect(list?.numberOfItems).toBe(15);
    expect(JSON.stringify(list)).toContain(`${ORIGIN}/learn/memory-language/separate-the-signals`);
  });

  it('builds unique canonical metadata and LearningResource data per chapter', () => {
    const chapter = MEMORY_LANGUAGE_QUIZ_CHAPTERS[1]!;
    const seo = buildMemoryLanguageSeo({
      origin: ORIGIN,
      route: seoRoute('learn-memory-language'),
      chapters: MEMORY_LANGUAGE_QUIZ_CHAPTERS,
      chapter: memoryLanguageSeoChapter(chapter),
    });
    expect(seo.path).toBe(memoryLanguageChapterPath(chapter.id));
    expect(seo.title).toContain(chapter.title);
    expect(seo.image).toBe(chapter.questions[0]!.imagePath);
    expect(seo.structuredData?.some((node) => node['@type'] === 'LearningResource')).toBe(true);
  });

  it('publishes the chapter contract the crawler shells are built from', () => {
    expect(MEMORY_LANGUAGE_CHAPTERS).toEqual(
      MEMORY_LANGUAGE_QUIZ_CHAPTERS.map(memoryLanguageSeoChapter),
    );
  });
});
