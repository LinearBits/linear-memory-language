import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { navigateToAppUrl } from '@/lib/navigation/appRoute';
import { closeOverlay, openOverlay, useOverlayParam } from '@/lib/navigation/overlayRoute';
import { MEMORY_LANGUAGE_PROMISE } from '@/lib/seo/site';
import { ReaderDrawer } from '@memory/chrome/ReaderDrawer';
import { HeroBacktrackDemo } from './HeroBacktrackDemo';
import { HeroGigabyteScene } from './HeroGigabyteScene';
import {
  MEMORY_LANGUAGE_CHAPTER_INDEX,
  MEMORY_LANGUAGE_QUESTION_COUNT,
} from './memoryLanguageChapterIndex';
import { useMemoryLanguageQuizProgress } from '@/shell/memoryLanguageHostSeam';
import { MEMORY_LANGUAGE_HUB_EYEBROW } from '@/lib/memory/memoryLanguageSeo';
import { CharacterCastGallery, CodePillarsBlueprint } from './MemoryGrammarCastAndPillars';
import { PalaceWingsAtlas } from './PalaceWingsAtlas';
import { ApplianceShelf } from './ApplianceShelf';
import { CraftedRoomsGallery } from './CraftedRoomsGallery';
import { MemoryQuizChapterPicker } from './MemoryQuizChapterPicker';
import './memoryLanguagePage.css';
import './memoryLanguageQuiz.css';
import './MemoryDashboardReader.css';
import '@memory/chrome/drawer.css';
import { completionPercent } from '@/lib/utils/completionPercent';
import { TOUR_ANCHORS, tourAnchor } from '@/shell/memoryLanguageAccessSeam';

/** The quiz, code guide, and chapter drawer load only when opened. */
const MemoryLanguageQuizDialog = lazy(() =>
  import('./MemoryLanguageQuizDialog').then((m) => ({ default: m.MemoryLanguageQuizDialog })),
);
const MemoryLanguageCodeGuideDialog = lazy(() =>
  import('./MemoryLanguageCodeGuideDialog').then((m) => ({
    default: m.MemoryLanguageCodeGuideDialog,
  })),
);
const ChapterReaderDrawer = lazy(() =>
  import('./ChapterReaderDrawer').then((m) => ({ default: m.ChapterReaderDrawer })),
);

const SECTION_TITLES = {
  chapters: 'Chapters & quizzes',
  cast: 'City cast',
  wings: 'Palace wings',
  appliances: 'Data structure appliances',
  crafted: 'Crafted rooms',
  pillars: 'Code pillars',
} as const;

export interface MemoryLanguageBiblePageProps {
  readonly canvas?: ReactNode;
  readonly section?: keyof typeof SECTION_TITLES | undefined;
  readonly onCloseSection?: (() => void) | undefined;
  /** True when mounted inside MemoryHubPage, which already owns the page `<h1>`. */
  readonly embedded?: boolean | undefined;
  /** Controlled chapter id for the slide-over chapter reader drawer. */
  readonly activeChapterId?: string | null | undefined;
  readonly onOpenChapter?: ((chapterId: string) => void) | undefined;
  readonly onCloseChapter?: (() => void) | undefined;
  /** Opens the Room Design Grammar spec drawer. */
  readonly onOpenGrammarSpec?: (() => void) | undefined;
  /** Navigates to `/learn/memory/rooms`. */
  readonly onExploreRooms?: (() => void) | undefined;
  /** Optional watermark element rendered over chapter drawer plates. */
  readonly mark?: ReactNode;
}

/** `?quiz=decoder` (the path from its start) or `?quiz=decoder:{chapterId}`. */
function decoderQuizFrom(param: string | null): { chapterId?: string; questionId?: string } | null {
  if (param?.startsWith('clue:')) return { questionId: param.slice('clue:'.length) };
  if (param === 'decoder') return {};
  if (param?.startsWith('decoder:') && param.length > 'decoder:'.length) {
    return { chapterId: param.slice('decoder:'.length) };
  }
  return null;
}

export function MemoryLanguageBiblePage({
  canvas,
  section,
  onCloseSection,
  embedded = false,
  activeChapterId,
  onOpenChapter,
  onCloseChapter,
  onOpenGrammarSpec,
  onExploreRooms,
  mark,
}: MemoryLanguageBiblePageProps = {}) {
  const dashboard = canvas !== undefined;
  const HeroHeading = embedded ? 'h2' : 'h1';
  const quizParam = useOverlayParam('quiz');
  const quiz = useMemo(() => decoderQuizFrom(quizParam), [quizParam]);
  const codeGuideOpen = quizParam === 'code-guide';
  const [localChapterId, setLocalChapterId] = useState<string | null>(null);
  const drawerChapterId = activeChapterId !== undefined ? activeChapterId : localChapterId;

  const openChapterDrawer = useCallback(
    (chapterId: string) => {
      if (onOpenChapter) onOpenChapter(chapterId);
      else setLocalChapterId(chapterId);
    },
    [onOpenChapter],
  );
  const closeChapterDrawer = useCallback(() => {
    if (onCloseChapter) onCloseChapter();
    else setLocalChapterId(null);
  }, [onCloseChapter]);
  const goExploreRooms = useCallback(() => {
    if (onExploreRooms) onExploreRooms();
    else navigateToAppUrl('/learn/memory/rooms');
  }, [onExploreRooms]);

  const quizHeadingRef = useRef<HTMLHeadingElement>(null);
  const launchedBy = useRef<HTMLButtonElement | null>(null);
  const quizOpen = Boolean(quiz);
  useEffect(() => {
    if (quizOpen || !launchedBy.current) return;
    const opener = launchedBy.current;
    launchedBy.current = null;
    if (!opener.isConnected && document.activeElement === document.body)
      quizHeadingRef.current?.focus();
  }, [quizOpen]);
  const progress = useMemoryLanguageQuizProgress();
  const completeSet = useMemo(() => new Set(progress.completed), [progress.completed]);
  const completedCount = completeSet.size;
  const chapters = useMemo(
    () =>
      MEMORY_LANGUAGE_CHAPTER_INDEX.map((chapter, index) => {
        const done = chapter.questionIds.filter((id) => completeSet.has(id)).length;
        return { chapter, index, done };
      }),
    [completeSet],
  );
  const mastered = chapters.filter(
    ({ chapter, done }) => done === chapter.questionIds.length,
  ).length;
  const completion = completionPercent(completedCount, MEMORY_LANGUAGE_QUESTION_COUNT);
  const allComplete = completedCount === MEMORY_LANGUAGE_QUESTION_COUNT;

  const openQuizDialog = useCallback((chapterId?: string, opener?: HTMLButtonElement) => {
    launchedBy.current = opener ?? null;
    openOverlay('quiz', chapterId ? `decoder:${chapterId}` : 'decoder');
  }, []);
  const closeQuizDialog = useCallback(() => closeOverlay('quiz'), []);
  const openCodeGuideDialog = useCallback(() => openOverlay('quiz', 'code-guide'), []);

  const introduction = (
    <div className="mlbible-hero-copy">
      <p className="mlbible-eyebrow">
        <span aria-hidden>◉</span> {MEMORY_LANGUAGE_HUB_EYEBROW}
      </p>
      <HeroHeading className="mlbible-hero-title">
        Read the <em>room</em>. Remember the code.
      </HeroHeading>
      <p className="mlbible-lede">
        The setting reveals the data structure. The action reveals the method. Decode the scene,
        then carry the pattern into practice.
      </p>
      <p className="mlbible-access">{MEMORY_LANGUAGE_PROMISE}</p>
      <div className="mlbible-hero-actions" {...tourAnchor(TOUR_ANCHORS.bigOCityActions)}>
        <button
          tabIndex={0}
          type="button"
          className="mlbible-primary"
          onClick={() => openQuizDialog()}
        >
          {allComplete
            ? 'Review the quiz path'
            : completedCount
              ? 'Continue decoding'
              : 'Start the first quiz'}
          <span aria-hidden>→</span>
        </button>
        <button
          tabIndex={0}
          type="button"
          className="mlbible-secondary"
          onClick={openCodeGuideDialog}
        >
          Code ↔ picture guide
        </button>
        {onOpenGrammarSpec ? (
          <button
            tabIndex={0}
            type="button"
            className="mlbible-secondary"
            onClick={onOpenGrammarSpec}
          >
            Room grammar spec
          </button>
        ) : (
          <a
            className="mlbible-chapter-jump"
            href="/learn/memory?drawer=grammar"
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              navigateToAppUrl('/learn/memory?drawer=grammar');
            }}
          >
            Room grammar spec <span aria-hidden>↗</span>
          </a>
        )}
        {!dashboard ? (
          <>
            <a className="mlbible-chapter-jump" href="#memory-language-quiz-panel">
              Browse the 15 chapters <span aria-hidden>↓</span>
            </a>
            <a className="mlbible-chapter-jump" href="#cast">
              Meet the cast <span aria-hidden>↓</span>
            </a>
          </>
        ) : null}
      </div>
      {!dashboard ? (
        <div className="mlbible-stats" aria-label="Memory language coverage">
          <span>
            <strong>{MEMORY_LANGUAGE_QUESTION_COUNT}</strong> picture quizzes · two to a spread
          </span>
          <span>
            <strong>{chapters.length}</strong> chapters
          </span>
          <span>
            <strong>{mastered}</strong> mastered
          </span>
        </div>
      ) : null}
    </div>
  );
  const passport = (
    <section
      className="mlbible-passport"
      aria-label="Your City Decoder passport"
      {...tourAnchor(TOUR_ANCHORS.bigOCityPassport)}
    >
      <div>
        <span className="mlbible-passport-mark" aria-hidden>
          B∅
        </span>
        <div>
          <span className="mlbible-mini-label">City Decoder passport</span>
          <strong>
            {allComplete
              ? 'Every clue mastered'
              : `${completedCount} of ${MEMORY_LANGUAGE_QUESTION_COUNT} clues mastered`}
          </strong>
          {dashboard ? (
            <a href="#memory-language-quiz-panel" className="memory-dashboard-chapter-score">
              {mastered} of {chapters.length} chapters mastered
            </a>
          ) : null}
        </div>
      </div>
      <div
        className="mlbible-progress"
        role="progressbar"
        aria-label="Quiz path completion"
        aria-valuemin={0}
        aria-valuemax={MEMORY_LANGUAGE_QUESTION_COUNT}
        aria-valuenow={completedCount}
        aria-valuetext={`${completion}% complete`}
      >
        <span style={{ width: `${completion}%` }} />
      </div>
      <b>{completion}%</b>
    </section>
  );
  const sections = {
    wings: <PalaceWingsAtlas onOpenChapter={openChapterDrawer} onExploreRooms={goExploreRooms} />,
    appliances: <ApplianceShelf />,
    crafted: <CraftedRoomsGallery />,
    chapters: (
      <MemoryQuizChapterPicker
        chapters={chapters}
        headingRef={quizHeadingRef}
        allComplete={allComplete}
        onOpenChapter={openQuizDialog}
        onReadChapter={openChapterDrawer}
        onExploreRooms={goExploreRooms}
      />
    ),
    pillars: (
      <CodePillarsBlueprint
        onOpenCodeGuide={openCodeGuideDialog}
        pillarsAnchorProps={tourAnchor(TOUR_ANCHORS.bigOCityPillars)}
      />
    ),
    cast: <CharacterCastGallery />,
  };

  return (
    <div
      className={`memlang-page mlbible diorama-surface${dashboard ? ' memory-dashboard-reader' : ''}`}
      data-testid="memory-language-showcase"
    >
      {dashboard ? (
        <div className="memory-dashboard-spread">
          <header className="mlbible-hero memory-dashboard-intro">
            {introduction}
            {passport}
          </header>
          <div className="memory-dashboard-ciphers" aria-label="Illustrated quizzes">
            <div className="memory-dashboard-cipher">
              <HeroGigabyteScene portrait />
              <button
                type="button"
                tabIndex={0}
                className="memory-dashboard-practice"
                aria-label="Open the expanding rings quiz"
                aria-haspopup="dialog"
                onClick={() => openOverlay('quiz', 'clue:gigabyte-ripples')}
              >
                Try this quiz <span aria-hidden>↗</span>
              </button>
            </div>
            <div className="memory-dashboard-cipher">
              <HeroBacktrackDemo />
              <button
                type="button"
                tabIndex={0}
                className="memory-dashboard-practice"
                aria-label="Open the labyrinth quiz"
                aria-haspopup="dialog"
                onClick={() => openOverlay('quiz', 'clue:sad-return')}
              >
                Try this quiz <span aria-hidden>↗</span>
              </button>
            </div>
          </div>
          <div className="memory-dashboard-map">{canvas}</div>
        </div>
      ) : (
        <div className="mlbible-wrap">
          <header className="mlbible-hero">
            {introduction}
            <div className="mlbible-hero-rail">
              <HeroGigabyteScene />
              <HeroBacktrackDemo />
            </div>
          </header>
          {passport}
          {sections.wings}
          {sections.appliances}
          {sections.crafted}
          {sections.chapters}
          {sections.pillars}
          {sections.cast}
          <footer className="mlbible-footer">
            <span>BigO City · Memory language</span>
            <span>Behavior carries meaning. Characters carry memory.</span>
          </footer>
        </div>
      )}
      {dashboard && section && onCloseSection ? (
        <ReaderDrawer
          wide
          label={SECTION_TITLES[section]}
          eyebrow="Memory language"
          title={SECTION_TITLES[section]}
          closeLabel={`Close ${SECTION_TITLES[section]}`}
          onClose={onCloseSection}
          suspended={Boolean(quiz || codeGuideOpen || drawerChapterId)}
          initialFocusSelector={section === 'cast' ? '#memory-language-cast-heading' : undefined}
        >
          <div className="memlang-page mlbible diorama-surface memory-dashboard-section">
            {sections[section]}
          </div>
        </ReaderDrawer>
      ) : null}
      {quiz && !(drawerChapterId && quizParam === 'decoder') ? (
        <Suspense
          fallback={
            <span className="sr-only" role="status">
              Loading quiz…
            </span>
          }
        >
          <MemoryLanguageQuizDialog
            onClose={closeQuizDialog}
            initialChapterId={quiz.chapterId}
            initialQuestionId={quiz.questionId}
            finale={{
              label: 'Explore practice rooms',
              onAction: () => {
                closeQuizDialog();
                goExploreRooms();
              },
            }}
          />
        </Suspense>
      ) : null}
      {codeGuideOpen ? (
        <Suspense
          fallback={
            <span className="sr-only" role="status">
              Loading code guide…
            </span>
          }
        >
          <MemoryLanguageCodeGuideDialog onClose={closeQuizDialog} />
        </Suspense>
      ) : null}
      {drawerChapterId ? (
        <Suspense
          fallback={
            <span className="sr-only" role="status">
              Loading chapter…
            </span>
          }
        >
          <ChapterReaderDrawer
            chapterId={drawerChapterId}
            onClose={closeChapterDrawer}
            onSelectChapter={openChapterDrawer}
            onExploreRooms={() => {
              if (!onExploreRooms) closeChapterDrawer();
              goExploreRooms();
            }}
            mark={mark}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
