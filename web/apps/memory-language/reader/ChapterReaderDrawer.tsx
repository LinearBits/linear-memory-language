import type { ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Skeleton, SkeletonText } from '@linearbits/sdk/ui';
import { MEMORY_LANGUAGE_CORE_CHAPTER_IDS } from '@/lib/memory/memoryLanguageCoreChapterIds';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import { ReaderDrawer } from '@memory/chrome/ReaderDrawer';
import { MemoryChapterBody } from './MemoryChapterBody';
import { MEMORY_LANGUAGE_CHAPTER_INDEX } from './memoryLanguageChapterIndex';

export interface ChapterReaderDrawerProps {
  readonly chapterId: string | null;
  readonly onClose: () => void;
  readonly onSelectChapter: (chapterId: string) => void;
  readonly onExploreRooms?: (() => void) | undefined;
  readonly mark?: ReactNode;
}

function isKnownChapter(chapterId: string): boolean {
  return MEMORY_LANGUAGE_CHAPTER_INDEX.some((item) => item.id === chapterId);
}

export function ChapterReaderDrawer({
  chapterId,
  onClose,
  onSelectChapter,
  onExploreRooms,
  mark,
}: ChapterReaderDrawerProps) {
  const runtime = useAppRuntime();
  const isCore = Boolean(
    chapterId && (MEMORY_LANGUAGE_CORE_CHAPTER_IDS as readonly string[]).includes(chapterId),
  );
  const chaptersQuery = useQuery(
    {
      queryKey: ['memory-language', 'quiz-chapters', isCore ? 'core' : 'full'],
      queryFn: () =>
        isCore
          ? import('./memoryLanguageQuizCore').then((m) => m.MEMORY_LANGUAGE_QUIZ_CORE_CHAPTERS)
          : import('./memoryLanguageQuizData').then((m) => m.MEMORY_LANGUAGE_QUIZ_CHAPTERS),
      enabled: Boolean(chapterId && isKnownChapter(chapterId)),
      staleTime: Infinity,
      retry: false,
    },
    runtime.queryClient,
  );
  const chapters = chaptersQuery.data ?? null;
  const error = chaptersQuery.isError;

  if (!chapterId) return null;

  const summaryIndex = MEMORY_LANGUAGE_CHAPTER_INDEX.findIndex((item) => item.id === chapterId);
  const summary = summaryIndex >= 0 ? MEMORY_LANGUAGE_CHAPTER_INDEX[summaryIndex] : undefined;
  const chapter = chapters?.find((item) => item.id === chapterId);
  const previous = summaryIndex > 0 ? MEMORY_LANGUAGE_CHAPTER_INDEX[summaryIndex - 1] : undefined;
  const next = summaryIndex >= 0 ? MEMORY_LANGUAGE_CHAPTER_INDEX[summaryIndex + 1] : undefined;

  return (
    <ReaderDrawer
      label={summary?.title ?? 'Memory language chapter'}
      eyebrow={summary?.eyebrow ?? 'Memory Language Chapter'}
      title={summary?.title ?? 'Chapter not found'}
      closeLabel="Close chapter drawer"
      onClose={onClose}
    >
      {chapter ? (
        <MemoryChapterBody
          chapter={chapter}
          previous={previous}
          next={next}
          mark={mark}
          breadcrumbs={false}
          onSelectChapter={onSelectChapter}
          onExploreRooms={onExploreRooms}
        />
      ) : !summary ? (
        <div className="grid justify-items-start gap-4 p-6 text-sm text-foreground-light">
          <p>This chapter does not exist. The link may be old or mistyped.</p>
          <button tabIndex={0} type="button" className="mlbible-secondary" onClick={onClose}>
            Browse all chapters
          </button>
        </div>
      ) : error ? (
        <div
          role="alert"
          className="grid justify-items-start gap-4 p-6 text-sm text-foreground-light"
        >
          <p>Could not load this chapter right now.</p>
          <button
            tabIndex={0}
            type="button"
            className="mlbible-secondary"
            onClick={() => void chaptersQuery.refetch()}
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="grid gap-4 p-6" aria-busy="true">
          <Skeleton className="h-7 w-2/3" ariaLabel="Loading chapter" />
          <SkeletonText lines={5} />
          <Skeleton className="aspect-video w-full" />
        </div>
      )}
    </ReaderDrawer>
  );
}
