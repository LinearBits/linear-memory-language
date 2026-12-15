import { lazy, Suspense, useMemo } from 'react';
import { publicAppUrl } from '@linearbits/shared/api/config';
import { usePageSeo } from '@/hooks/useDocumentTitle';
import { closeOverlay, openOverlay, useOverlayParam } from '@/lib/navigation/overlayRoute';
import { seoRoute } from '@/lib/seo';
import { ContentMark } from '@/components/shared/ContentMark';
import { NotFoundPanel } from '@/shell/NotFoundPanel';
import { countLabel } from '@/lib/utils/plural';
import type { MemoryLanguageQuizChapter } from './memoryLanguageQuizData';
import { MEMORY_LANGUAGE_CHAPTER_INDEX } from './memoryLanguageChapterIndex';
import {
  QUIZ_IMAGE_SIZES,
  buildMemoryLanguageSeo,
  memoryLanguageChapterPath,
  memoryLanguageSeoChapter,
  quizImageSrcSet,
} from '@/lib/memory/memoryLanguageSeo';
import './memoryLanguageChapterPage.css';

const MemoryLanguageQuizDialog = lazy(() =>
  import('./MemoryLanguageQuizDialog').then((module) => ({
    default: module.MemoryLanguageQuizDialog,
  })),
);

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
  const route = seoRoute('learn-memory-language');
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
  // `?quiz=decoder`: a refresh reopens the chapter's quiz; Back closes it.
  const quizOpen = useOverlayParam('quiz') === 'decoder';
  const setQuizOpen = (open: boolean) => {
    if (open) openOverlay('quiz', 'decoder');
    else closeOverlay('quiz');
  };
  return (
    <div
      className="memory-language-chapter"
      style={{ ['--chapter-accent' as string]: chapter.accent }}
    >
      <div className="memory-language-chapter__sheet">
        <nav className="memory-language-chapter__breadcrumbs" aria-label="Breadcrumb">
          <a href="/learn/memory-language">Memory language</a>
          <span aria-hidden>/</span>
          <span aria-current="page">{chapter.title}</span>
        </nav>

        <header className="memory-language-chapter__hero">
          <p>{chapter.eyebrow}</p>
          <h1>{chapter.title}</h1>
          <div>
            <span>{countLabel(chapter.questions.length, 'picture quiz', 'picture quizzes')}</span>
            <span>Free for everyone</span>
          </div>
          <p>{chapter.summary}</p>
          <button type="button" onClick={() => setQuizOpen(true)}>
            Start this chapter <span aria-hidden>→</span>
          </button>
        </header>

        <section className="memory-language-chapter__clues" aria-labelledby="chapter-clues-title">
          <div className="memory-language-chapter__section-heading">
            <p>Picture path</p>
            <h2 id="chapter-clues-title">Read the scene before you name the algorithm.</h2>
          </div>
          <ol>
            {chapter.questions.map((question, index) => (
              <li key={question.id}>
                <figure>
                  <span className="lb-mark-host">
                    <img
                      src={question.imageSources?.[0]?.src ?? question.imagePath}
                      srcSet={quizImageSrcSet(question)}
                      sizes={question.imageSources ? QUIZ_IMAGE_SIZES : undefined}
                      alt={question.imageAlt}
                      loading={index < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      width={question.imageWidth ?? 1376}
                      height={question.imageHeight ?? 768}
                      style={
                        question.imageWidth && question.imageHeight
                          ? { aspectRatio: `${question.imageWidth} / ${question.imageHeight}` }
                          : undefined
                      }
                    />
                    <ContentMark />
                  </span>
                  <figcaption>
                    <span>Clue {index + 1}</span>
                    <strong>{question.prompt}</strong>
                    <small>{question.hint}</small>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </section>

        <nav className="memory-language-chapter__pager" aria-label="Memory language chapters">
          {previous ? (
            <a href={memoryLanguageChapterPath(previous.id)}>
              <small>Previous chapter</small>
              <span>{previous.title}</span>
            </a>
          ) : (
            <a href="/learn/memory-language">
              <small>Course index</small>
              <span>All {countLabel(MEMORY_LANGUAGE_CHAPTER_INDEX.length, 'chapter')}</span>
            </a>
          )}
          {next ? (
            <a href={memoryLanguageChapterPath(next.id)}>
              <small>Next chapter</small>
              <span>{next.title}</span>
            </a>
          ) : (
            <a href="/learn/problems">
              <small>Use the language</small>
              <span>Walk a problem room</span>
            </a>
          )}
        </nav>
      </div>

      {quizOpen ? (
        <Suspense fallback={null}>
          <MemoryLanguageQuizDialog
            initialChapterId={chapter.id}
            onClose={() => setQuizOpen(false)}
            finale={{
              label: next ? 'Open the next chapter' : 'Walk a problem room',
              onAction: () => {
                location.assign(next ? memoryLanguageChapterPath(next.id) : '/learn/problems');
              },
            }}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
