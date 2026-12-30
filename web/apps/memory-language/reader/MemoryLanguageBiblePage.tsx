import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { navigateToAppUrl } from '@/lib/navigation/appRoute';
import { closeOverlay, openOverlay, useOverlayParam } from '@/lib/navigation/overlayRoute';
import { MEMORY_LANGUAGE_PROMISE } from '@/lib/seo/site';
import { countLabel } from '@/lib/utils/plural';
import { sortRowsBy } from '@memory/chrome/format';
import { HeroBacktrackDemo } from './HeroBacktrackDemo';
import { HeroGigabyteScene } from './HeroGigabyteScene';
import {
  MEMORY_LANGUAGE_CHAPTER_INDEX,
  MEMORY_LANGUAGE_QUESTION_COUNT,
  type MemoryLanguageChapterSummary,
} from './memoryLanguageChapterIndex';
import { useMemoryLanguageQuizProgress } from '@/shell/memoryLanguageHostSeam';
import { MEMORY_LANGUAGE_HUB_EYEBROW } from '@/lib/memory/memoryLanguageSeo';
import { CharacterCastGallery, CodePillarsBlueprint } from './MemoryGrammarCastAndPillars';
import { PalaceWingsAtlas } from './PalaceWingsAtlas';
import { ApplianceShelf } from './ApplianceShelf';
import { CraftedRoomsGallery } from './CraftedRoomsGallery';
import { chapterHeroImage } from '@/lib/memory/memoryDioramaCatalog';
import './memoryLanguagePage.css';
import './memoryLanguageQuiz.css';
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

export interface MemoryLanguageBiblePageProps {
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

function grammarChapterHref(chapterId: string): string {
  return `/learn/memory/grammar/${encodeURIComponent(chapterId)}`;
}

/** `?quiz=decoder` (the path from its start) or `?quiz=decoder:{chapterId}`. */
function decoderQuizFrom(param: string | null): { chapterId?: string } | null {
  if (param === 'decoder') return {};
  if (param?.startsWith('decoder:') && param.length > 'decoder:'.length) {
    return { chapterId: param.slice('decoder:'.length) };
  }
  return null;
}

export function MemoryLanguageBiblePage({
  embedded = false,
  activeChapterId,
  onOpenChapter,
  onCloseChapter,
  onOpenGrammarSpec,
  onExploreRooms,
  mark,
}: MemoryLanguageBiblePageProps = {}) {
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

  return (
    <div className="memlang-page mlbible diorama-surface" data-testid="memory-language-showcase">
      <div className="mlbible-wrap">
        <header className="mlbible-hero">
          <div className="mlbible-hero-copy">
            <p className="mlbible-eyebrow">
              <span aria-hidden>◉</span> {MEMORY_LANGUAGE_HUB_EYEBROW}
            </p>
            <HeroHeading className="mlbible-hero-title">
              Read the <em>room</em>. Remember the code.
            </HeroHeading>
            <p className="mlbible-lede">
              The setting reveals the data structure. The action reveals the method. Decode the
              scene, then carry the pattern into practice.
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
              <a className="mlbible-chapter-jump" href="#memory-language-quiz-panel">
                Browse the 15 chapters <span aria-hidden>↓</span>
              </a>
              <a className="mlbible-chapter-jump" href="#cast">
                Meet the cast <span aria-hidden>↓</span>
              </a>
            </div>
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
          </div>
          <div className="mlbible-hero-rail">
            <HeroGigabyteScene />
            <HeroBacktrackDemo />
          </div>
        </header>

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

        <PalaceWingsAtlas onOpenChapter={openChapterDrawer} onExploreRooms={goExploreRooms} />

        <ApplianceShelf />

        <CraftedRoomsGallery />

        <QuizLauncher
          chapters={chapters}
          headingRef={quizHeadingRef}
          allComplete={allComplete}
          onOpenChapter={openQuizDialog}
          onReadChapter={openChapterDrawer}
          onExploreRooms={goExploreRooms}
        />

        <CodePillarsBlueprint
          onOpenCodeGuide={openCodeGuideDialog}
          pillarsAnchorProps={tourAnchor(TOUR_ANCHORS.bigOCityPillars)}
        />

        <CharacterCastGallery />

        <footer className="mlbible-footer">
          <span>BigO City · Memory language</span>
          <span>Behavior carries meaning. Characters carry memory.</span>
        </footer>
      </div>

      {quiz && !(drawerChapterId && quizParam === 'decoder') ? (
        <Suspense fallback={null}>
          <MemoryLanguageQuizDialog
            onClose={closeQuizDialog}
            initialChapterId={quiz.chapterId}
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
        <Suspense fallback={null}>
          <MemoryLanguageCodeGuideDialog onClose={closeQuizDialog} />
        </Suspense>
      ) : null}
      {drawerChapterId ? (
        <Suspense fallback={null}>
          <ChapterReaderDrawer
            chapterId={drawerChapterId}
            onClose={closeChapterDrawer}
            onSelectChapter={openChapterDrawer}
            onExploreRooms={() => {
              closeChapterDrawer();
              goExploreRooms();
            }}
            mark={mark}
          />
        </Suspense>
      ) : null}
    </div>
  );
}

/**
 * The quiz path's front door: one card per chapter, each opening the City
 * Decoder dialog at that chapter's first spread. The cards carry the score,
 * so the route still reads at a glance even though the quizzes play in the
 * dialog.
 */
function QuizLauncher({
  chapters,
  headingRef,
  allComplete,
  onOpenChapter,
  onReadChapter,
  onExploreRooms,
}: {
  chapters: { chapter: MemoryLanguageChapterSummary; index: number; done: number }[];
  headingRef: RefObject<HTMLHeadingElement | null>;
  allComplete: boolean;
  onOpenChapter: (chapterId: string, opener: HTMLButtonElement) => void;
  onReadChapter: (chapterId: string) => void;
  onExploreRooms: () => void;
}) {
  const [search, setSearch] = useState('');
  const searchInput = useRef<HTMLInputElement>(null);
  const [filter, setFilter] = useState<'all' | 'new' | 'started' | 'mastered'>('all');
  const [sort, setSort] = useState('');
  const query = search.trim().toLowerCase();
  const matches = chapters.filter(({ chapter }) =>
    [chapter.title, chapter.eyebrow, chapter.summary].join(' ').toLowerCase().includes(query),
  );
  const filters = [
    { id: 'all', label: 'All', rows: matches },
    { id: 'new', label: 'To try', rows: matches.filter(({ done }) => done === 0) },
    {
      id: 'started',
      label: 'In progress',
      rows: matches.filter(({ chapter, done }) => done > 0 && done < chapter.questionIds.length),
    },
    {
      id: 'mastered',
      label: 'Mastered',
      rows: matches.filter(({ chapter, done }) => done === chapter.questionIds.length),
    },
  ] as const;
  const visible = sortRowsBy(filters.find(({ id }) => id === filter)!.rows, sort, {
    remaining: ({ chapter, done }) => chapter.questionIds.length - done,
    title: ({ chapter }) => chapter.title,
  });
  const next = visible.find(({ chapter, done }) => done < chapter.questionIds.length);
  return (
    <section
      id="memory-language-quiz-panel"
      className="mlbible-path"
      aria-label="Memory language quiz path"
      data-testid="memory-language-quiz"
    >
      <div className="mlbible-section-heading" {...tourAnchor(TOUR_ANCHORS.bigOCityRoute)}>
        <span className="mlbible-mini-label">Your route</span>
        <h2 ref={headingRef} tabIndex={-1}>
          {countLabel(MEMORY_LANGUAGE_CHAPTER_INDEX.length, 'chapter')}. One visual language.
        </h2>
        <p>Pick a chapter to practice its clues or read the picture path first.</p>
      </div>

      <div className="mlquiz-search-row">
        <label htmlFor="mlquiz-chapter-search">Find a chapter</label>
        <input
          ref={searchInput}
          id="mlquiz-chapter-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search topics or chapters"
        />
        <span role="status">{countLabel(visible.length, 'chapter')}</span>
        <select
          aria-label="Sort chapters"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="">Chapter order</option>
          <option value="remaining">Fewest clues left</option>
          <option value="title">Title, A to Z</option>
        </select>
        {next && (
          <button
            type="button"
            tabIndex={0}
            onClick={(event) => onOpenChapter(next.chapter.id, event.currentTarget)}
          >
            {next.done ? 'Resume' : 'Start'} {next.chapter.title}
          </button>
        )}
        {search || filter !== 'all' || sort ? (
          <button
            tabIndex={0}
            type="button"
            onClick={() => {
              setSearch('');
              setFilter('all');
              setSort('');
              searchInput.current?.focus();
            }}
          >
            Clear filters
          </button>
        ) : null}
      </div>
      <div className="mlquiz-filters" role="group" aria-label="Chapter progress">
        {filters.map(({ id, label, rows }) => (
          <button
            tabIndex={0}
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {label} <span>{rows.length}</span>
          </button>
        ))}
      </div>

      <nav className="mlquiz-launcher" aria-label="Open a quiz chapter">
        {visible.map(({ chapter, index, done }) => (
          <QuizChapterCard
            key={chapter.id}
            chapter={chapter}
            index={index}
            done={done}
            onOpen={onOpenChapter}
            onRead={onReadChapter}
          />
        ))}
      </nav>
      {!visible.length ? <p className="mlquiz-empty">No chapters match these filters.</p> : null}

      <div className="mlquiz-end">
        <div>
          <span className="mlbible-mini-label">
            {allComplete ? 'Path complete' : 'When a room still feels unfamiliar'}
          </span>
          <strong>
            {allComplete
              ? 'You can read every room on this path.'
              : 'Try a practice room, then return for another picture quiz.'}
          </strong>
        </div>
        <a
          className="mlbible-primary"
          href="/learn/memory/rooms"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onExploreRooms();
          }}
        >
          Explore practice rooms <span aria-hidden>→</span>
        </a>
      </div>
    </section>
  );
}

function QuizChapterCard({
  chapter,
  index,
  done,
  onOpen,
  onRead,
}: {
  chapter: MemoryLanguageChapterSummary;
  index: number;
  done: number;
  onOpen: (chapterId: string, opener: HTMLButtonElement) => void;
  onRead: (chapterId: string) => void;
}) {
  const detailId = useId();
  const total = chapter.questionIds.length;
  const mastered = done === total;
  const plateSrc = chapterHeroImage(chapter.id);
  return (
    <article
      className={`mlquiz-launch-card${mastered ? ' is-mastered' : ''}`}
      style={{ ['--district-accent' as string]: chapter.accent }}
    >
      {plateSrc ? (
        <div className="mlquiz-launch-card__plate">
          <img src={plateSrc} alt="" loading="lazy" decoding="async" />
        </div>
      ) : null}
      <button
        tabIndex={0}
        type="button"
        className="mlquiz-launch-card__main"
        aria-haspopup="dialog"
        aria-label={`Practice ${chapter.title}`}
        aria-describedby={`${detailId}-summary ${detailId}-score`}
        onClick={(event) => onOpen(chapter.id, event.currentTarget)}
      >
        <span className="mlquiz-launch-card__badge" aria-hidden>
          {mastered ? '✓' : index + 1}
        </span>
        <span className="mlquiz-launch-card__body">
          <span className="mlquiz-launch-card__eyebrow">{chapter.eyebrow}</span>
          <strong>{chapter.title}</strong>
          <span id={`${detailId}-summary`} className="mlquiz-launch-card__summary">
            {chapter.summary}
          </span>
        </span>
        <span className="mlquiz-launch-card__score">
          <small id={`${detailId}-score`}>
            {done}/{total}
          </small>
          <span className="mlquiz-launch-card__meter" aria-hidden>
            <span style={{ width: `${Math.round((done / total) * 100)}%` }} />
          </span>
        </span>
      </button>
      <a
        className="mlquiz-launch-card__read"
        aria-label={`Read chapter ${chapter.title}`}
        href={grammarChapterHref(chapter.id)}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          onRead(chapter.id);
        }}
      >
        Read chapter <span aria-hidden>↗</span>
      </a>
    </article>
  );
}
