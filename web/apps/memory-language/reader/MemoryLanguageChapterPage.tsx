import { useMemo } from 'react';
import { publicAppUrl } from '@linearbits/shared/api/config';
import { usePageSeo } from '@/hooks/useDocumentTitle';
import { seoRoute } from '@/lib/seo';
import { ContentMark } from '@/components/shared/ContentMark';
import { NotFoundPanel } from '@/shell/NotFoundPanel';
import type { MemoryLanguageQuizChapter } from './memoryLanguageQuizData';
import { MEMORY_LANGUAGE_CHAPTER_INDEX } from './memoryLanguageChapterIndex';
import {
  buildMemoryLanguageSeo,
  memoryLanguageSeoChapter,
} from '@/lib/memory/memoryLanguageSeo';
import { MemoryChapterBody } from './MemoryChapterBody';

/**
 * MemoryLanguagePage has already loaded the matching chapter payload.
 */
export function MemoryLanguageChapterRoute({
  chapterId,
  chapters,
}: {
  chapterId: string;
  chapters: readonly MemoryLanguageQuizChapter[];
}) {
  const index = MEMORY_LANGUAGE_CHAPTER_INDEX.findIndex((item) => item.id === chapterId);
  const chapter = chapters.find((item) => item.id === chapterId);
  if (!chapter) return <NotFoundPanel message="This Memory language chapter does not exist." />;
  return (
    <ResolvedChapterRoute
      chapter={chapter}
      {...(MEMORY_LANGUAGE_CHAPTER_INDEX[index - 1]
        ? { previous: MEMORY_LANGUAGE_CHAPTER_INDEX[index - 1] }
        : {})}
      {...(MEMORY_LANGUAGE_CHAPTER_INDEX[index + 1]
        ? { next: MEMORY_LANGUAGE_CHAPTER_INDEX[index + 1] }
        : {})}
    />
  );
}

function ResolvedChapterRoute({
  chapter,
  previous,
  next,
}: {
  chapter: MemoryLanguageQuizChapter;
  previous?: Pick<MemoryLanguageQuizChapter, 'id' | 'title'>;
  next?: Pick<MemoryLanguageQuizChapter, 'id' | 'title'>;
}) {
  const route = seoRoute('learn-memory');
  usePageSeo(
    useMemo(
      () =>
        buildMemoryLanguageSeo({
          origin: publicAppUrl(),
          route,
          chapters: MEMORY_LANGUAGE_CHAPTER_INDEX,
          chapter: memoryLanguageSeoChapter(chapter),
        }),
      [chapter, route],
    ),
  );
  return (
    <MemoryLanguageChapterPage
      chapter={chapter}
      {...(previous ? { previous } : {})}
      {...(next ? { next } : {})}
    />
  );
}

export function MemoryLanguageChapterPage({
  chapter,
  previous,
  next,
}: {
  chapter: MemoryLanguageQuizChapter;
  previous?: Pick<MemoryLanguageQuizChapter, 'id' | 'title'>;
  next?: Pick<MemoryLanguageQuizChapter, 'id' | 'title'>;
}) {
  return (
    <MemoryChapterBody
      chapter={chapter}
      previous={previous}
      next={next}
      mark={<ContentMark />}
    />
  );
}
