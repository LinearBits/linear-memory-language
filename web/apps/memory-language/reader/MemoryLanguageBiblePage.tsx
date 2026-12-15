import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from 'react';
import { closeOverlay, openOverlay, useOverlayParam } from '@/lib/navigation/overlayRoute';
import { MEMORY_LANGUAGE_PROMISE } from '@/lib/seo/site';
import { countLabel } from '@/lib/utils/plural';
import { HeroBacktrackDemo } from './HeroBacktrackDemo';
import { HeroGigabyteScene } from './HeroGigabyteScene';
import {
  MEMORY_LANGUAGE_CHAPTER_INDEX,
  MEMORY_LANGUAGE_QUESTION_COUNT,
  type MemoryLanguageChapterSummary,
} from './memoryLanguageChapterIndex';
import { useMemoryLanguageQuizProgress } from '@/store/persistence/memoryLanguageQuizProgress';
import {
  MEMORY_LANGUAGE_HUB_EYEBROW,
  memoryLanguageChapterPath,
} from '@/lib/memory/memoryLanguageSeo';
import { MEMORY_LANGUAGE_PUBLIC_CAST_2026_10_24 } from './memoryLanguagePublicCast2026_10_24';
import './memoryLanguagePage.css';
import './memoryLanguageQuiz.css';
import { completionPercent } from '@/lib/utils/completionPercent';
import { requireCatalogAssetUrl } from '@linearbits/shared/assets/catalog';
import { TOUR_ANCHORS, tourAnchor } from '@/surfaces/learning/learn/tour';

/** The quiz plays in a dialog; nothing of it loads until a launcher is used. */
const MemoryLanguageQuizDialog = lazy(() =>
  import('./MemoryLanguageQuizDialog').then((m) => ({ default: m.MemoryLanguageQuizDialog })),
);
const MemoryLanguageCodeGuideDialog = lazy(() =>
  import('./MemoryLanguageCodeGuideDialog').then((m) => ({
    default: m.MemoryLanguageCodeGuideDialog,
  })),
);

/** `?quiz=decoder` (the path from its start) or `?quiz=decoder:{chapterId}`. */
function decoderQuizFrom(param: string | null): { chapterId?: string } | null {
  if (param === 'decoder') return {};
  if (param?.startsWith('decoder:') && param.length > 'decoder:'.length) {
    return { chapterId: param.slice('decoder:'.length) };
  }
  return null;
}

export function MemoryLanguageBiblePage() {
  const quizParam = useOverlayParam('quiz');
  const quiz = useMemo(() => decoderQuizFrom(quizParam), [quizParam]);
  const codeGuideOpen = quizParam === 'code-guide';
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
    <div className="memlang-page mlbible" data-testid="memory-language-showcase">
      <div className="mlbible-wrap">
        <header className="mlbible-hero">
          <div className="mlbible-hero-copy">
            <p className="mlbible-eyebrow">
              <span aria-hidden>◉</span> {MEMORY_LANGUAGE_HUB_EYEBROW}
            </p>
            <h1>
              Read the <em>room</em>. Remember the code.
            </h1>
            <p className="mlbible-lede">
              The setting reveals the data structure. The action reveals the method. Decode the
              scene, then carry the pattern into practice.
            </p>
            <p className="mlbible-access">{MEMORY_LANGUAGE_PROMISE}</p>
            <div className="mlbible-hero-actions" {...tourAnchor(TOUR_ANCHORS.bigOCityActions)}>
              <button type="button" className="mlbible-primary" onClick={() => openQuizDialog()}>
                {allComplete
                  ? 'Review the quiz path'
                  : completedCount
                    ? 'Continue decoding'
                    : 'Start the first quiz'}
                <span aria-hidden>→</span>
              </button>
              <button type="button" className="mlbible-secondary" onClick={openCodeGuideDialog}>
                Code ↔ picture guide
              </button>
              <a className="mlbible-chapter-jump" href="#memory-language-quiz-panel">
                Browse the 15 chapters <span aria-hidden>↓</span>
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

        <QuizLauncher
          chapters={chapters}
          headingRef={quizHeadingRef}
          allComplete={allComplete}
          onOpenChapter={openQuizDialog}
        />

        <CodePillarsBlueprint onOpenCodeGuide={openCodeGuideDialog} />

        <CharacterCastGallery />

        <footer className="mlbible-footer">
          <span>BigO City · Memory language</span>
          <span>Behavior carries meaning. Characters carry memory.</span>
        </footer>
      </div>

      {quiz ? (
        <Suspense fallback={null}>
          <MemoryLanguageQuizDialog
            onClose={closeQuizDialog}
            initialChapterId={quiz.chapterId}
            finale={{
              label: 'Explore practice rooms',
              onAction: () => {
                closeQuizDialog();
                window.location.assign('/learn/problems');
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
    </div>
  );
}

const CODE_PILLARS = [
  {
    step: 'Pillar 1 · Foreground Container',
    title: 'Major data structure',
    subtitle: 'Embedded in the room’s physical appliance',
    image: '/assets/memory-language/cipher/setting/key-cabinet.webp',
    detail:
      'The furniture you step into is the container you allocate on line 1 — a brass key cabinet for a HashMap, a two-jaw rod rack for sorted Two Pointers, a 3-cubby tray for a Sliding Window, or a trophy shelf for a Min-Heap.',
    codeCue: 'seen := map[int]int{}  ·  l, r := 0, len(nums)-1',
  },
  {
    step: 'Pillar 2 · Midground Action',
    title: 'Core implementation idea',
    subtitle: 'Embedded as a natural physical inference',
    image: requireCatalogAssetUrl(
      'memory-room-previews/arrays-two-sum-sorted-depth-v8-rug-2026-10-29.png',
    ),
    detail:
      'Never draw the original problem’s cover story or paste code on a wall. Stage an everyday physical cause-and-effect where the loop update is obvious: the 15-unit right rod overshoots the 9-unit target with the shortest 2-unit left rod, so Leo slides only the right jaw inward.',
    codeCue: 'if sum > target { r-- } else if sum < target { l++ }',
  },
  {
    step: 'Pillar 3 · Background Guard',
    title: 'Boundary guard & return',
    subtitle: 'Embedded in the stop peg & output plate',
    image: '/assets/memory-language/cipher/inference/deadline-stop.webp',
    detail:
      'A physical stop latch, Mr. Null doorway, or numbered slot plate shows when the loop terminates and the exact shape of the return value — such as catching 1-based brass slot plates 1 and 2 rather than the rod lengths.',
    codeCue: 'if sum == target { return []int{l + 1, r + 1} }',
  },
] as const;

const EMBEDDED_INFERENCE_EXAMPLES = [
  {
    id: 'two-sum-unsorted',
    problem: 'Two Sum (Unsorted)',
    image: requireCatalogAssetUrl('memory-scenes/problems/arrays/two-sum.webp'),
    notOriginal: 'Abstract array indices [2, 7, 11, 15] and a nested pair scan.',
    embeddedInference:
      'Quest watches the stored 2 tag lift toward arriving 7 through his magnifying lens before 7 is hung; the output pouch shows indices [1,3].',
    dataStructure: 'seen := map[int]int{} // brass hook cabinet',
    coreIdea: 'if j, ok := seen[target-v]; ok { return []int{j, i} }',
    boundaryReturn: 'seen[v] = i // hang token only after lookup',
  },
  {
    id: 'two-sum-sorted',
    problem: 'Two Sum II (Sorted)',
    image: requireCatalogAssetUrl(
      'memory-room-previews/arrays-two-sum-sorted-depth-v8-rug-2026-10-29.png',
    ),
    notOriginal: '1-indexed sorted numbers described only as an array equations puzzle.',
    embeddedInference:
      'Ascending wooden rods (2, 7, 11, 15) stand between two brass jaws over a 9-unit channel. Because 2 + 15 overshoots the target, Leo slides only the right jaw inward until 2 and 7 fit.',
    dataStructure: 'l, r := 0, len(nums)-1 // opposing brass jaws',
    coreIdea: 'if sum > target { r-- } else if sum < target { l++ }',
    boundaryReturn: 'return []int{l + 1, r + 1} // 1-based brass slot plates',
  },
  {
    id: 'sliding-window-k',
    problem: 'Max Sum Subarray of Size K',
    image: requireCatalogAssetUrl(
      'memory-room-previews/arrays-max-sum-of-subarray-size-k-depth-v6-2026-10-28.png',
    ),
    notOriginal: 'Re-summing every contiguous length-k slice from scratch.',
    embeddedInference:
      'A rigid four-slot fruit tray slides one basket right along the counter: one outgoing basket leaves the left rim as one incoming basket enters the right rim.',
    dataStructure: 'windowSum := sum(nums[:k]); best := windowSum',
    coreIdea: 'windowSum += nums[i] - nums[i-k] // +incoming -outgoing',
    boundaryReturn: 'best = max(best, windowSum); return best',
  },
] as const;

function CodePillarsBlueprint({ onOpenCodeGuide }: { onOpenCodeGuide: () => void }) {
  return (
    <section
      className="mlbible-pillars"
      aria-labelledby="memory-language-pillars-heading"
      data-testid="memory-language-code-pillars"
    >
      <div className="mlbible-pillars__head" {...tourAnchor(TOUR_ANCHORS.bigOCityPillars)}>
        <div className="mlbible-section-heading">
          <span className="mlbible-mini-label">How a room becomes code</span>
          <h2 id="memory-language-pillars-heading">
            Embed the code’s main pillars via scene inference — never the original cover story.
          </h2>
          <p>
            A Memory Room never illustrates the original problem wrapper or pastes code on a wall.
            Instead, it stages an everyday physical inference where the major data structure, the
            core state transition, and the return guard are built directly into the room.
          </p>
        </div>
        <button type="button" className="mlbible-secondary" onClick={onOpenCodeGuide}>
          Browse all 74 code ↔ picture mappings <span aria-hidden>→</span>
        </button>
      </div>

      <ul className="mlbible-pillars__grid" aria-label="The three code pillars">
        {CODE_PILLARS.map((pillar) => (
          <li key={pillar.title} className="mlbible-pillars__card">
            <div className="mlbible-pillars__media">
              <img src={pillar.image} alt="" loading="lazy" decoding="async" />
              <span>{pillar.step}</span>
            </div>
            <div className="mlbible-pillars__body">
              <h3>{pillar.title}</h3>
              <strong>{pillar.subtitle}</strong>
              <p>{pillar.detail}</p>
              <code>{pillar.codeCue}</code>
            </div>
          </li>
        ))}
      </ul>

      <div className="mlbible-pillars__examples-head">
        <span className="mlbible-mini-label">Not the original story → Nice physical inference</span>
        <h3>See how everyday scene inference makes the implementation effortless to recall</h3>
      </div>

      <ul className="mlbible-pillars__examples" aria-label="Embedded inference examples">
        {EMBEDDED_INFERENCE_EXAMPLES.map((example) => (
          <li key={example.id} className="mlbible-pillars__example">
            <img src={example.image} alt="" loading="lazy" decoding="async" />
            <div className="mlbible-pillars__example-body">
              <h4>{example.problem}</h4>
              <p className="mlbible-pillars__contrast is-not">
                <span>Not the original cover story:</span> {example.notOriginal}
              </p>
              <p className="mlbible-pillars__contrast is-inference">
                <span>Embedded scene inference:</span> {example.embeddedInference}
              </p>
              <dl className="mlbible-pillars__code-map">
                <div>
                  <dt>Data structure</dt>
                  <dd>
                    <code>{example.dataStructure}</code>
                  </dd>
                </div>
                <div>
                  <dt>Core idea</dt>
                  <dd>
                    <code>{example.coreIdea}</code>
                  </dd>
                </div>
                <div>
                  <dt>Guard &amp; return</dt>
                  <dd>
                    <code>{example.boundaryReturn}</code>
                  </dd>
                </div>
              </dl>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CharacterCastGallery() {
  return (
    <section className="mlbible-characters" aria-labelledby="memory-language-cast-heading">
      <div className="mlbible-section-heading">
        <span className="mlbible-mini-label">Meet the city cast</span>
        <h2 id="memory-language-cast-heading">Familiar faces in every room.</h2>
        <p>Explorers, detectives, makers, and curious creatures give the city its personality.</p>
      </div>
      <ul className="mlbible-characters__grid" aria-label="BigO City characters">
        {MEMORY_LANGUAGE_PUBLIC_CAST_2026_10_24.map((character) => (
          <li key={character.name} className="mlbible-characters__card">
            <img src={character.image} alt="" loading="lazy" decoding="async" />
            <div>
              <h3>{character.name}</h3>
              <strong>{character.role}</strong>
              <p>{character.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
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
}: {
  chapters: { chapter: MemoryLanguageChapterSummary; index: number; done: number }[];
  headingRef: RefObject<HTMLHeadingElement | null>;
  allComplete: boolean;
  onOpenChapter: (chapterId: string, opener: HTMLButtonElement) => void;
}) {
  const [search, setSearch] = useState('');
  const searchInput = useRef<HTMLInputElement>(null);
  const [filter, setFilter] = useState<'all' | 'new' | 'started' | 'mastered'>('all');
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
  const visible = filters.find(({ id }) => id === filter)!.rows;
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
        {search || filter !== 'all' ? (
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setFilter('all');
              searchInput.current?.focus();
            }}
          >
            Clear filters
          </button>
        ) : null}
      </div>
      <div className="mlquiz-filters" role="group" aria-label="Chapter progress">
        {filters.map(({ id, label, rows }) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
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
        <a className="mlbible-primary" href="/learn/problems">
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
}: {
  chapter: MemoryLanguageChapterSummary;
  index: number;
  done: number;
  onOpen: (chapterId: string, opener: HTMLButtonElement) => void;
}) {
  const detailId = useId();
  const total = chapter.questionIds.length;
  const mastered = done === total;
  return (
    <article
      className={`mlquiz-launch-card${mastered ? ' is-mastered' : ''}`}
      style={{ ['--district-accent' as string]: chapter.accent }}
    >
      <button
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
        href={memoryLanguageChapterPath(chapter.id)}
      >
        Read chapter <span aria-hidden>↗</span>
      </a>
    </article>
  );
}
