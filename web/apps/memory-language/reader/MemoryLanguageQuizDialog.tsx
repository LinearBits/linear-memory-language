import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { isEditableTarget } from '@/lib/utils/keyboard';
import { useBodyScrollLock } from '@/lib/utils/useBodyScrollLock';
import { useFocusTrap } from '@/lib/utils/useFocusTrap';
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';
import {
  EMPTY_QUIZ_ANSWER,
  MemoryLanguageQuizCard,
  type MemoryLanguageQuizAnswer,
} from './MemoryLanguageQuizCard';
import { QUIZ_IMAGE_SIZES, quizImageSrcSet } from '@/lib/memory/memoryLanguageSeo';
import {
  MEMORY_LANGUAGE_QUIZ_CHAPTERS,
  MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT,
  type MemoryLanguageQuizChapter,
  type MemoryLanguageQuizQuestion,
} from './memoryLanguageQuizData';
import * as quiz from '@/store/persistence/memoryLanguageQuizProgress';
import './memoryLanguageQuiz.css';
import './memoryLanguageQuizDialog.css';
import { completionPercent } from '@/lib/utils/completionPercent';

/**
 * The City Decoder — the whole quiz path as a modal dialog, read like a book:
 * two picture quizzes to a spread, arrow keys to turn the page.
 *
 * The dialog is the one place the quiz is played; the Language Bible page,
 * the landing page and the memory rooms all open this same component, and the
 * passport they show is fed by the shared {@link quiz.useMemoryLanguageQuizProgress}
 * store, so a spread answered anywhere counts everywhere.
 *
 * Answering is free for everyone. Keeping mastery across sessions is Pro: for
 * guests and Free members a correct answer counts for this dialog only, and a
 * single quiet footer link offers to save it (no prompt per answer).
 *
 * Mount it only while it is open (every host lazy-loads it); `onClose`
 * unmounts it. Minimizing keeps the same dialog mounted and tucks it into
 * a corner card, so the spread, scroll position, and in-progress answers
 * are still there when it opens again. Chapters keep an even question
 * count so a spread never straddles two chapters.
 */
export interface QuizSpread {
  chapter: MemoryLanguageQuizChapter;
  questions: readonly MemoryLanguageQuizQuestion[];
  /** 1-based ordinal of the spread's first question across the whole path. */
  startOrdinal: number;
}

function buildSpreads(chapters: readonly MemoryLanguageQuizChapter[]): QuizSpread[] {
  const spreads: QuizSpread[] = [];
  let ordinal = 1;
  for (const chapter of chapters) {
    for (let start = 0; start < chapter.questions.length; start += 2) {
      const questions = chapter.questions.slice(start, start + 2);
      spreads.push({ chapter, questions, startOrdinal: ordinal });
      ordinal += questions.length;
    }
  }
  return spreads;
}

export const MEMORY_LANGUAGE_QUIZ_SPREADS: readonly QuizSpread[] = buildSpreads(
  MEMORY_LANGUAGE_QUIZ_CHAPTERS,
);

function firstUnmasteredSpread(completed: ReadonlySet<string>): number {
  const index = MEMORY_LANGUAGE_QUIZ_SPREADS.findIndex((spread) =>
    spread.questions.some((question) => !completed.has(question.id)),
  );
  return index === -1 ? 0 : index;
}

interface MemoryLanguageQuizDialogProps {
  onClose: () => void;
  /**
   * Memory-room hosts offer a one-day snooze. Landing and the Language Bible
   * omit it — they open this dialog only on request.
   */
  onHideToday?: (() => void) | undefined;
  /** Open at this chapter's first spread; otherwise resume where work remains. */
  initialChapterId?: string | undefined;
  /** Open on the spread holding this question; wins over `initialChapterId`. */
  initialQuestionId?: string | undefined;
  /** Host-specific call to action for the closing panel. */
  finale?: { label: string; onAction: () => void } | undefined;
}

export function MemoryLanguageQuizDialog(props: Readonly<MemoryLanguageQuizDialogProps>) {
  const access = usePersonalizationAccess({
    source: 'memory-language-quiz',
    title: 'Save your City Decoder progress with Pro',
    lede: 'Pro keeps your passport of mastered clues across sessions and devices. Answering stays free.',
  });
  const owner = access.needsSignIn ? null : access.accountId;
  const [session, setSession] = useState({ owner, revision: 0 });
  if (!access.accountBlocked && session.owner !== owner) {
    setSession({
      owner,
      revision: session.owner === null ? session.revision : session.revision + 1,
    });
  }
  return <MemoryLanguageQuizSession key={session.revision} {...props} access={access} />;
}

function MemoryLanguageQuizSession({
  onClose,
  onHideToday,
  initialChapterId,
  initialQuestionId,
  finale,
  access,
}: Readonly<
  MemoryLanguageQuizDialogProps & { access: ReturnType<typeof usePersonalizationAccess> }
>) {
  const titleId = useId();
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const dockOpenRef = useRef<HTMLButtonElement>(null);
  const restoreContentFocus = useRef(false);
  const focusAfterTurn = useRef(false);
  const progress = quiz.useMemoryLanguageQuizProgress();
  const canPersist = access.canMark && !access.pending && !access.accountBlocked;
  /** Mastered in this dialog but not saved: the learner has no Pro (yet). */
  const [sessionMastered, setSessionMastered] = useState<readonly string[]>([]);
  const completeSet = useMemo(
    () => new Set([...progress.completed, ...sessionMastered]),
    [progress.completed, sessionMastered],
  );
  const [index, setIndex] = useState(() => {
    if (initialQuestionId) {
      const questionSpread = MEMORY_LANGUAGE_QUIZ_SPREADS.findIndex((spread) =>
        spread.questions.some((question) => question.id === initialQuestionId),
      );
      if (questionSpread !== -1) return questionSpread;
    }
    if (initialChapterId) {
      const chapterStart = MEMORY_LANGUAGE_QUIZ_SPREADS.findIndex(
        (spread) => spread.chapter.id === initialChapterId,
      );
      if (chapterStart !== -1) return chapterStart;
    }
    return firstUnmasteredSpread(new Set(progress.completed));
  });
  const [answers, setAnswers] = useState<Record<string, MemoryLanguageQuizAnswer>>({});
  const [minimized, setMinimized] = useState(false);
  const initialTargetRef = useRef(`${initialChapterId ?? ''}|${initialQuestionId ?? ''}`);
  const resumeOnProgress = useRef(!initialChapterId && !initialQuestionId);

  useEffect(() => {
    const targetKey = `${initialChapterId ?? ''}|${initialQuestionId ?? ''}`;
    if (initialTargetRef.current === targetKey) return;
    initialTargetRef.current = targetKey;
    resumeOnProgress.current = false;
    if (initialQuestionId) {
      const questionSpread = MEMORY_LANGUAGE_QUIZ_SPREADS.findIndex((candidate) =>
        candidate.questions.some((question) => question.id === initialQuestionId),
      );
      if (questionSpread !== -1) {
        setIndex(questionSpread);
        setMinimized(false);
        return;
      }
    }
    if (initialChapterId) {
      const chapterStart = MEMORY_LANGUAGE_QUIZ_SPREADS.findIndex(
        (candidate) => candidate.chapter.id === initialChapterId,
      );
      if (chapterStart !== -1) {
        setIndex(chapterStart);
        setMinimized(false);
      }
    }
  }, [initialChapterId, initialQuestionId]);

  const spreadCount = MEMORY_LANGUAGE_QUIZ_SPREADS.length;
  const atFinale = index >= spreadCount;
  const spread = atFinale ? null : MEMORY_LANGUAGE_QUIZ_SPREADS[index]!;
  const masteredCount = completeSet.size;
  const allComplete = masteredCount === MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT;
  const completion = completionPercent(masteredCount, MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT);

  const changeSpread = useCallback(
    (next: number) => {
      resumeOnProgress.current = false;
      if (next === index) return;
      const content = panelRef.current?.querySelector('.mlqd-spread, .mlqd-finale');
      const active = document.activeElement;
      // Finish (onto the finale) and Previous (onto the first spread) disable
      // the button that was pressed, which would drop focus out of the modal.
      const disablesFocused =
        active instanceof HTMLElement &&
        active.classList.contains('mlqd-page-button') &&
        (active.classList.contains('mlqd-page-next') ? next >= spreadCount : next === 0);
      focusAfterTurn.current = (content?.contains(active) ?? false) || disablesFocused;
      setIndex(next);
    },
    [index, spreadCount],
  );
  const step = useCallback(
    (delta: number) => changeSpread(Math.min(Math.max(index + delta, 0), spreadCount)),
    [changeSpread, index, spreadCount],
  );

  useEffect(() => {
    if (!resumeOnProgress.current) return;
    const next = firstUnmasteredSpread(new Set(progress.completed));
    if (next === index) return;
    const content = panelRef.current?.querySelector('.mlqd-spread, .mlqd-finale');
    focusAfterTurn.current = content?.contains(document.activeElement) ?? false;
    setIndex(next);
  }, [index, progress.completed]);

  useLayoutEffect(() => {
    if (!focusAfterTurn.current) return;
    focusAfterTurn.current = false;
    panelRef.current
      ?.querySelector<HTMLElement>('.mlbible-answer-panel h4, .mlqd-finale h3')
      ?.focus({ preventScroll: true });
  }, [index]);

  /**
   * Questions missed in this sitting. With two readings, a miss leaves one
   * option, so the click after it proves nothing: only a first-try reading
   * enters the passport. A missed clue stays on the path for next time.
   */
  const missedRef = useRef(new Set<string>());
  const answer = useCallback(
    (question: MemoryLanguageQuizQuestion, choiceId: string) => {
      resumeOnProgress.current = false;
      const isCorrect = choiceId === question.correctChoice;
      const firstTry = !missedRef.current.has(question.id);
      if (!isCorrect) missedRef.current.add(question.id);
      setAnswers((current) => {
        if (current[question.id]?.state === 'correct') return current;
        return {
          ...current,
          [question.id]: {
            ...(current[question.id] ?? EMPTY_QUIZ_ANSWER),
            selectedChoice: choiceId,
            state: isCorrect ? 'correct' : 'wrong',
          },
        };
      });
      if (!isCorrect || !firstTry) return;
      if (canPersist) {
        quiz.markMemoryLanguageQuizMastered(question.id);
        return;
      }
      setSessionMastered((current) =>
        current.includes(question.id) ? current : [...current, question.id],
      );
    },
    [canPersist],
  );

  // Answers given before access settled, or before an upgrade from this
  // dialog, are saved as soon as the member can keep them.
  useEffect(() => {
    if (!canPersist || sessionMastered.length === 0) return;
    for (const questionId of sessionMastered) quiz.markMemoryLanguageQuizMastered(questionId);
    setSessionMastered([]);
  }, [canPersist, sessionMastered]);
  const showSaveProgress = !access.canMark && !access.planUnresolved && sessionMastered.length > 0;

  const toggleHint = useCallback((questionId: string) => {
    resumeOnProgress.current = false;
    setAnswers((current) => ({
      ...current,
      [questionId]: {
        ...(current[questionId] ?? EMPTY_QUIZ_ANSWER),
        hintOpen: !(current[questionId]?.hintOpen ?? false),
      },
    }));
  }, []);

  useFocusTrap(!minimized, panelRef, {
    onEscape: onClose,
    initialFocusSelector: '[data-mlqd-close]',
  });
  useBodyScrollLock(!minimized);

  // The trap releases first and returns focus to the page. This effect runs
  // after it, so minimize lands on the corner card and expand lands back in
  // the spread instead of on the close button.
  useEffect(() => {
    if (minimized) {
      dockOpenRef.current?.focus({ preventScroll: true });
      return;
    }
    if (!restoreContentFocus.current) return;
    restoreContentFocus.current = false;
    panelRef.current
      ?.querySelector<HTMLElement>('.mlbible-answer-panel h4, .mlqd-finale h3')
      ?.focus({ preventScroll: true });
  }, [minimized]);

  useLayoutEffect(() => {
    const scrim = scrimRef.current;
    if (!scrim) return;
    if (minimized) scrim.setAttribute('inert', '');
    else scrim.removeAttribute('inert');
  }, [minimized]);

  const minimize = useCallback(() => setMinimized(true), []);
  const expand = useCallback(() => {
    restoreContentFocus.current = true;
    setMinimized(false);
  }, []);

  // Arrow keys turn the spread — the book affordance. While the dialog is
  // open it owns bare arrows and consumes them (preventDefault), so a host's
  // own arrow pagers — the studio catalog pager, the room-to-room pager —
  // stay still underneath it. Composite widgets and editable targets keep
  // their own keys, the same exceptions those pagers make.
  useEffect(() => {
    if (minimized) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (isEditableTarget(event.target) || event.isComposing) return;
      // A sheet opened from here (the Pro upgrade behind "Save your
      // progress") owns its arrows while it holds focus.
      const focusedModal =
        document.activeElement instanceof Element
          ? document.activeElement.closest('[aria-modal="true"]')
          : null;
      if (focusedModal && focusedModal !== panelRef.current) return;
      if (
        event.target instanceof HTMLElement &&
        event.target.closest(
          '[role="slider"], [role="tablist"], [role="radiogroup"], [role="listbox"], [role="menu"], [role="spinbutton"]',
        )
      ) {
        return;
      }
      event.preventDefault();
      // One spread per press. A held key would turn ~30 spreads a second, and
      // each turn mounts two eager scene sheets and preloads two more.
      if (event.repeat) return;
      step(event.key === 'ArrowRight' ? 1 : -1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [minimized, step]);

  // Warm the next spread's scenes while the current one is being read.
  useEffect(() => {
    const next = MEMORY_LANGUAGE_QUIZ_SPREADS[index + 1];
    if (!next) return;
    const preloads: HTMLLinkElement[] = [];
    for (const question of next.questions) {
      const preload = document.createElement('link');
      preload.rel = 'preload';
      preload.as = 'image';
      preload.fetchPriority = 'low';
      const srcSet = quizImageSrcSet(question);
      if (srcSet) {
        preload.imageSizes = QUIZ_IMAGE_SIZES;
        preload.imageSrcset = srcSet;
      }
      preload.href = question.imagePath;
      document.head.append(preload);
      preloads.push(preload);
    }
    return () => {
      for (const preload of preloads) preload.remove();
    };
  }, [index]);

  if (typeof document === 'undefined') return null;

  const pathTitle = spread
    ? spread.chapter.title
    : allComplete
      ? 'Every clue mastered'
      : 'Path summary';

  const spreadSolved = Boolean(
    spread?.questions.every(
      (question) => completeSet.has(question.id) || answers[question.id]?.state === 'correct',
    ),
  );
  const chapterDone = spread
    ? spread.chapter.questions.filter((question) => completeSet.has(question.id)).length
    : 0;

  const eyebrow = `City Decoder${spread ? ` · ${spread.chapter.eyebrow}` : ''}`;
  const chapterNumber = spread
    ? MEMORY_LANGUAGE_QUIZ_CHAPTERS.findIndex((chapter) => chapter.id === spread.chapter.id) + 1
    : 0;
  const placeLabel = spread
    ? `Chapter ${chapterNumber} · Spread ${index + 1} of ${spreadCount}`
    : 'End of the path';

  return createPortal(
    <>
      {minimized ? (
        <div
          className="mlqd-dock"
          data-testid="memory-language-quiz-dock"
          style={spread ? { ['--district-accent' as string]: spread.chapter.accent } : undefined}
          onKeyDown={(event) => {
            if (event.key !== 'Escape') return;
            event.preventDefault();
            event.stopPropagation();
            expand();
          }}
        >
          <button
            ref={dockOpenRef}
            type="button"
            className="mlqd-dock-open"
            aria-expanded={false}
            aria-controls={panelId}
            onClick={expand}
          >
            <span className="sr-only">Expand. </span>
            <span className="mlbible-mini-label">City Decoder</span>
            <span className="mlqd-dock-title">{pathTitle}</span>
            <span className="mlqd-score">
              {masteredCount}/{MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT}
            </span>
            <span className="mlqd-dock-meta">{placeLabel}</span>
          </button>
          <span className="mlqd-dock-meter" aria-hidden>
            <span style={{ width: `${completion}%` }} />
          </span>
          <button
            type="button"
            className="mlqd-close"
            aria-label="Close the quiz"
            onClick={onClose}
          >
            ×
          </button>
        </div>
      ) : null}
      <div
        ref={scrimRef}
        className="mlqd-scrim"
        data-testid="memory-language-quiz-dialog"
        hidden={minimized}
        onPointerDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div
          ref={panelRef}
          id={panelId}
          className="mlbible mlqd"
          role="dialog"
          aria-modal={minimized ? undefined : true}
          aria-labelledby={titleId}
          style={spread ? { ['--district-accent' as string]: spread.chapter.accent } : undefined}
        >
          <header className="mlqd-head">
            <div className="mlqd-head-copy">
              <span className="mlbible-mini-label">{eyebrow}</span>
              <h2 id={titleId} data-mlqd-title>
                {pathTitle}
              </h2>
            </div>
            <div className="mlqd-head-meta">
              <div
                className="mlqd-progress"
                role="progressbar"
                aria-label="Quiz path completion"
                aria-valuemin={0}
                aria-valuemax={MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT}
                aria-valuenow={masteredCount}
                aria-valuetext={`${completion}% complete`}
              >
                <span style={{ width: `${completion}%` }} />
              </div>
              <span className="mlqd-score">
                {masteredCount}/{MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT}
              </span>
              <div className="mlqd-window-controls">
                <button
                  type="button"
                  className="mlqd-close"
                  aria-expanded
                  aria-controls={panelId}
                  aria-label="Minimize the quiz"
                  onClick={minimize}
                >
                  <span className="mlqd-minimize-mark" aria-hidden />
                </button>
                <button
                  type="button"
                  className="mlqd-close"
                  data-mlqd-close
                  aria-label="Close the quiz"
                  onClick={onClose}
                >
                  ×
                </button>
              </div>
            </div>
          </header>

          <nav className="mlqd-chapter-rail" aria-label="Quiz chapters">
            {MEMORY_LANGUAGE_QUIZ_CHAPTERS.map((chapter, chapterIndex) => {
              const done = chapter.questions.filter((question) =>
                completeSet.has(question.id),
              ).length;
              const active = spread?.chapter.id === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  className={`mlqd-chapter${done === chapter.questions.length ? ' is-mastered' : ''}`}
                  style={{ ['--district-accent' as string]: chapter.accent }}
                  aria-current={active ? 'true' : undefined}
                  aria-label={`${chapter.title} — ${done} of ${chapter.questions.length} mastered`}
                  title={chapter.title}
                  onClick={() =>
                    changeSpread(
                      MEMORY_LANGUAGE_QUIZ_SPREADS.findIndex(
                        (candidate) => candidate.chapter.id === chapter.id,
                      ),
                    )
                  }
                >
                  <span aria-hidden>
                    {done === chapter.questions.length ? '✓' : chapterIndex + 1}
                  </span>
                </button>
              );
            })}
          </nav>

          {spread ? (
            <div className="mlqd-spread" data-spread-index={index}>
              {spread.questions.map((question, questionIndex) => (
                <MemoryLanguageQuizCard
                  key={question.id}
                  question={question}
                  ordinal={spread.startOrdinal + questionIndex}
                  total={MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT}
                  answer={answers[question.id] ?? EMPTY_QUIZ_ANSWER}
                  mastered={completeSet.has(question.id)}
                  eager
                  onAnswer={answer}
                  onHint={toggleHint}
                />
              ))}
            </div>
          ) : (
            <div className="mlqd-finale" data-testid="memory-language-quiz-finale">
              <span className="mlqd-finale-mark" aria-hidden>
                B∅
              </span>
              <h3 tabIndex={-1}>
                {allComplete
                  ? 'You can read every room in the city.'
                  : `${masteredCount} of ${MEMORY_LANGUAGE_QUIZ_QUESTION_COUNT} clues in your passport.`}
              </h3>
              <p>
                {allComplete
                  ? 'Behavior carries meaning. Characters carry memory. Come back any time for recall.'
                  : 'Every unsolved sign is still on the path — jump back in where you left off.'}
              </p>
              <div className="mlqd-finale-actions">
                {!allComplete ? (
                  <button
                    type="button"
                    className="mlbible-primary"
                    onClick={() => changeSpread(firstUnmasteredSpread(completeSet))}
                  >
                    Continue decoding <span aria-hidden>→</span>
                  </button>
                ) : null}
                {finale ? (
                  <button type="button" className="mlbible-secondary" onClick={finale.onAction}>
                    {finale.label}
                  </button>
                ) : null}
                <button type="button" className="mlbible-secondary" onClick={onClose}>
                  Close
                </button>
              </div>
            </div>
          )}

          <footer className="mlqd-foot">
            {onHideToday ? (
              <button type="button" className="mlqd-hide-today" onClick={onHideToday}>
                Don't show the dialog today
              </button>
            ) : null}
            {showSaveProgress ? (
              <button
                type="button"
                className="mlqd-hide-today mlqd-save-progress"
                onClick={() => access.requireAccount()}
              >
                Save your progress with Pro
              </button>
            ) : null}
            <button
              type="button"
              className="mlqd-page-button"
              disabled={index === 0}
              onClick={() => step(-1)}
            >
              <span aria-hidden>←</span> Previous
            </button>
            <div className="mlqd-position" aria-live="polite">
              {spread ? (
                <>
                  Spread {index + 1} of {spreadCount} · {spread.chapter.title} · {chapterDone}/
                  {spread.chapter.questions.length}
                </>
              ) : (
                <>End of the path</>
              )}
            </div>
            <button
              type="button"
              className={`mlqd-page-button mlqd-page-next${spreadSolved ? ' is-ready' : ''}`}
              disabled={atFinale}
              onClick={() => step(1)}
            >
              {index === spreadCount - 1 ? 'Finish' : 'Next'} <span aria-hidden>→</span>
            </button>
          </footer>
        </div>
      </div>
    </>,
    document.body,
  );
}
