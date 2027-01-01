import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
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
  const chapterRef = useRef<HTMLDivElement>(null);
  const previousChapter = useRef(chapter.id);
  const [hiddenHints, setHiddenHints] = useState<ReadonlySet<string>>(() => new Set());
  const questionRefs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    if (previousChapter.current === chapter.id) return;
    previousChapter.current = chapter.id;
    setHiddenHints(new Set());
    chapterRef.current?.focus({ preventScroll: true });
    chapterRef.current?.scrollTo?.(0, 0);
  }, [chapter.id]);

  const toggleHint = (id: string) => {
    setHiddenHints((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // The drawer opens over a page that has its own h1.
  const Title = breadcrumbs ? 'h1' : 'h2';

  return (
    <div
      ref={chapterRef}
      tabIndex={-1}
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

        <header
          className={`memory-language-chapter__hero${breadcrumbs ? '' : ' memory-language-chapter__hero--compact'}`}
        >
          {breadcrumbs ? (
            <>
              <p>{chapter.eyebrow}</p>
              <Title>{chapter.title}</Title>
            </>
          ) : null}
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
          <div className="memory-language-chapter__controls">
            <select
              aria-label="Jump to clue"
              value=""
              onChange={(event) => {
                if (!event.target.value) return;
                const target = questionRefs.current[Number(event.target.value)];
                target?.focus({ preventScroll: true });
                target?.scrollIntoView?.({ block: 'start' });
              }}
            >
              <option value="">Jump to clue</option>
              {chapter.questions.map((question, index) => (
                <option value={index} key={question.id}>
                  Clue {index + 1}
                </option>
              ))}
            </select>
            <button
              type="button"
              tabIndex={0}
              onClick={() =>
                setHiddenHints(
                  hiddenHints.size
                    ? new Set()
                    : new Set(chapter.questions.map((question) => question.id)),
                )
              }
            >
              {hiddenHints.size ? 'Show all hints' : 'Hide all hints'}
            </button>
          </div>
          <ol>
            {chapter.questions.map((question, index) => (
              <li key={question.id}>
                <figure
                  ref={(node) => {
                    questionRefs.current[index] = node;
                  }}
                  tabIndex={-1}
                >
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
                    {!hiddenHints.has(question.id) && <small>{question.hint}</small>}
                    <button
                      type="button"
                      tabIndex={0}
                      aria-label={`${hiddenHints.has(question.id) ? 'Show' : 'Hide'} hint for clue ${index + 1}`}
                      onClick={() => toggleHint(question.id)}
                    >
                      {hiddenHints.has(question.id) ? 'Show hint' : 'Hide hint'}
                    </button>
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
        <Suspense
          fallback={
            <span className="sr-only" role="status">
              Loading quiz…
            </span>
          }
        >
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
