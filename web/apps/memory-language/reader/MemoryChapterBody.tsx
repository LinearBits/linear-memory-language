import { lazy, Suspense, type ReactNode } from 'react';
import { closeOverlay, openOverlay, useOverlayParam } from '@/lib/navigation/overlayRoute';
import { countLabel } from '@/lib/utils/plural';
import {
  QUIZ_IMAGE_SIZES,
  memoryLanguageChapterPath,
  quizImageSrcSet,
} from '@/lib/memory/memoryLanguageSeo';
import { MEMORY_LANGUAGE_CHAPTER_INDEX } from './memoryLanguageChapterIndex';
import type { MemoryLanguageQuizChapter } from './memoryLanguageQuizData';
import './memoryLanguageChapterPage.css';

const MemoryLanguageQuizDialog = lazy(() =>
  import('./MemoryLanguageQuizDialog').then((module) => ({
    default: module.MemoryLanguageQuizDialog,
  })),
);

export interface MemoryChapterBodyProps {
  readonly chapter: MemoryLanguageQuizChapter;
  readonly previous?: Pick<MemoryLanguageQuizChapter, 'id' | 'title'> | undefined;
  readonly next?: Pick<MemoryLanguageQuizChapter, 'id' | 'title'> | undefined;
  /** Optional watermark rendered over each scene plate (owned by host pages). */
  readonly mark?: ReactNode;
  /** Show top breadcrumbs (used on standalone chapter view, omitted in drawer). */
  readonly breadcrumbs?: boolean | undefined;
  /** When inside the /learn/memory hub, select adjacent chapters in place. */
  readonly onSelectChapter?: ((chapterId: string) => void) | undefined;
  /** Navigate to `/learn/memory/rooms` when finishing the last chapter. */
  readonly onExploreRooms?: (() => void) | undefined;
}

export function MemoryChapterBody({
  chapter,
  previous,
  next,
  mark,
  breadcrumbs = true,
  onSelectChapter,
  onExploreRooms,
}: MemoryChapterBodyProps) {
  // `?quiz=decoder`: a refresh reopens the chapter's quiz; Back closes it.
  const quizOpen = useOverlayParam('quiz') === 'decoder';
  const setQuizOpen = (open: boolean) => {
    if (open) openOverlay('quiz', 'decoder');
    else closeOverlay('quiz');
  };

  const roomsHref = '/learn/memory/rooms';

  // The drawer opens over a page that has its own h1.
  const Title = breadcrumbs ? 'h1' : 'h2';

  return (
    <div
      className="memory-language-chapter"
      style={{ ['--chapter-accent' as string]: chapter.accent }}
    >
      <div className="memory-language-chapter__sheet">
        {breadcrumbs ? (
          <nav className="memory-language-chapter__breadcrumbs" aria-label="Breadcrumb">
            <a href="/learn/memory">Memory language</a>
            <span aria-hidden>/</span>
            <span aria-current="page">{chapter.title}</span>
          </nav>
        ) : null}

        <header className="memory-language-chapter__hero">
          <p>{chapter.eyebrow}</p>
          <Title>{chapter.title}</Title>
          <div>
            <span>{countLabel(chapter.questions.length, 'picture quiz', 'picture quizzes')}</span>
            <span>Free for everyone</span>
          </div>
          <p>{chapter.summary}</p>
          <button tabIndex={0} type="button" onClick={() => setQuizOpen(true)}>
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
                    {mark}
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
            <a
              href={memoryLanguageChapterPath(previous.id)}
              onClick={
                onSelectChapter
                  ? (event) => {
                      event.preventDefault();
                      onSelectChapter(previous.id);
                    }
                  : undefined
              }
            >
              <small>Previous chapter</small>
              <span>{previous.title}</span>
            </a>
          ) : (
            <a href="/learn/memory">
              <small>Course index</small>
              <span>All {countLabel(MEMORY_LANGUAGE_CHAPTER_INDEX.length, 'chapter')}</span>
            </a>
          )}
          {next ? (
            <a
              href={memoryLanguageChapterPath(next.id)}
              onClick={
                onSelectChapter
                  ? (event) => {
                      event.preventDefault();
                      onSelectChapter(next.id);
                    }
                  : undefined
              }
            >
              <small>Next chapter</small>
              <span>{next.title}</span>
            </a>
          ) : (
            <a
              href={roomsHref}
              onClick={
                onExploreRooms
                  ? (event) => {
                      event.preventDefault();
                      onExploreRooms();
                    }
                  : undefined
              }
            >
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
                if (next && onSelectChapter) {
                  setQuizOpen(false);
                  onSelectChapter(next.id);
                } else if (!next && onExploreRooms) {
                  setQuizOpen(false);
                  onExploreRooms();
                } else {
                  location.assign(next ? memoryLanguageChapterPath(next.id) : roomsHref);
                }
              },
            }}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
