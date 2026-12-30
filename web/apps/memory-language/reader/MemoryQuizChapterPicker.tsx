import { useId, useRef, useState, type RefObject } from 'react';
import { countLabel } from '@/lib/utils/plural';
import { sortRowsBy } from '@memory/chrome/format';
import { chapterHeroImage } from '@/lib/memory/memoryDioramaCatalog';
import { TOUR_ANCHORS, tourAnchor } from '@/shell/memoryLanguageAccessSeam';
import {
  MEMORY_LANGUAGE_CHAPTER_INDEX,
  type MemoryLanguageChapterSummary,
} from './memoryLanguageChapterIndex';

function grammarChapterHref(chapterId: string): string {
  return `/learn/memory/grammar/${encodeURIComponent(chapterId)}`;
}

/**
 * The quiz path's front door: one card per chapter, each opening the City
 * Decoder dialog at that chapter's first spread. The cards carry the score,
 * so the route still reads at a glance even though the quizzes play in the
 * dialog.
 */
export function MemoryQuizChapterPicker({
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
