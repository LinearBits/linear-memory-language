import { useEffect, useState, type ReactNode } from 'react';
import { XIcon } from 'lucide-react';
import { Skeleton, SkeletonText } from '@linearbits/sdk/ui';
import { MEMORY_LANGUAGE_CORE_CHAPTER_IDS } from '@/lib/memory/memoryLanguageCoreChapterIds';
import { MemoryChapterBody } from './MemoryChapterBody';
import { MEMORY_LANGUAGE_CHAPTER_INDEX } from './memoryLanguageChapterIndex';
import type { MemoryLanguageQuizChapter } from './memoryLanguageQuizData';
import '@memory/chrome/drawer.css';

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
  const [chapters, setChapters] = useState<readonly MemoryLanguageQuizChapter[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!chapterId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chapterId, onClose]);

  useEffect(() => {
    if (!chapterId || !isKnownChapter(chapterId)) return;
    if (chapters?.some((item) => item.id === chapterId)) return;
    let active = true;
    const isCore = (MEMORY_LANGUAGE_CORE_CHAPTER_IDS as readonly string[]).includes(chapterId);
    const load = isCore
      ? import('./memoryLanguageQuizCore').then((m) => m.MEMORY_LANGUAGE_QUIZ_CORE_CHAPTERS)
      : import('./memoryLanguageQuizData').then((m) => m.MEMORY_LANGUAGE_QUIZ_CHAPTERS);
    load
      .then((loaded) => {
        if (active) setChapters(loaded);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, [chapterId, chapters]);

  if (!chapterId) return null;

  const summaryIndex = MEMORY_LANGUAGE_CHAPTER_INDEX.findIndex((item) => item.id === chapterId);
  const summary = summaryIndex >= 0 ? MEMORY_LANGUAGE_CHAPTER_INDEX[summaryIndex] : undefined;
  const chapter = chapters?.find((item) => item.id === chapterId);
  const previous = summaryIndex > 0 ? MEMORY_LANGUAGE_CHAPTER_INDEX[summaryIndex - 1] : undefined;
  const next = summaryIndex >= 0 ? MEMORY_LANGUAGE_CHAPTER_INDEX[summaryIndex + 1] : undefined;

  return (
    <div
      className="mlbible-drawer-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="mlbible-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={summary?.title ?? 'Memory language chapter'}
      >
        <header className="mlbible-drawer__head">
          <div className="mlbible-drawer__title-group">
            <p className="mlbible-drawer__eyebrow">
              {summary?.eyebrow ?? 'Memory Language Chapter'}
            </p>
            <h2 className="mlbible-drawer__title">{summary?.title ?? 'Chapter not found'}</h2>
          </div>
          <div className="mlbible-drawer__actions">
            <button
              tabIndex={0}
              type="button"
              className="mlbible-drawer__close"
              aria-label="Close chapter drawer"
              onClick={onClose}
            >
              <XIcon aria-hidden="true" className="size-4" />
            </button>
          </div>
        </header>
        <div className="mlbible-drawer__body">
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
            <div className="p-6 text-sm text-foreground-light">
              Could not load this chapter right now. Close and try opening it again.
            </div>
          ) : (
            <div className="grid gap-4 p-6" aria-busy="true">
              <Skeleton className="h-7 w-2/3" ariaLabel="Loading chapter" />
              <SkeletonText lines={5} />
              <Skeleton className="aspect-video w-full" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
