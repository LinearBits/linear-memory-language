import { useMemo } from 'react';
import {
  BookOpenTextIcon,
  BrainIcon,
  Code2Icon,
  Columns2Icon,
  EqualIcon,
  LockIcon,
} from 'lucide-react';
import { DifficultyChip } from '@linearbits/design/components';
import type { SimilarProblem } from '@/content/similarProblems';
import type { TwoPointerMemoryEntry } from '@/content/twoPointerMemoryFamily';
import type { Item } from '@/content/types';
import { ProblemGlyph } from '@/surfaces/learning/learn/marks/ProblemGlyph';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import {
  difficultyStep,
  kinTags,
  RELATION_REASON,
  sameComplexity,
  splitTags,
  type RoomAvailability,
  type SimilarMode,
} from '@/surfaces/learning/learn/similar/similarKinship';
import { pluginMetaFor } from './similarMeta';
import {
  PROGRESS_LABEL,
  ProgressGlyph,
  RELATION_ICON,
  type SimilarProgress,
} from '@/surfaces/learning/learn/similar/similarParts';

const ROOM_STATUS: Readonly<Record<RoomAvailability, string>> = {
  open: 'Memory room',
  locked: 'Room locked',
  none: 'No room yet',
};

export type SimilarSide = Readonly<{
  label: string;
  item: Item | undefined;
  door: MemoryRoomDoor;
  title: string;
  difficulty: string | undefined;
  room: RoomAvailability | null;
  progress: SimilarProgress;
}>;

function ProblemPlate({
  side,
  sharedTags,
  ownTags,
}: Readonly<{
  side: SimilarSide;
  sharedTags: readonly string[];
  ownTags: readonly string[];
}>) {
  const meta = pluginMetaFor(side.item);
  const { door } = side;
  const patternDuplicatesTag = Boolean(
    meta?.pattern &&
    [...sharedTags, ...ownTags].some(
      (tag) => tag.trim().toLowerCase() === meta.pattern!.trim().toLowerCase(),
    ),
  );
  return (
    <article className="psim-plate" aria-label={`${side.label}: ${side.title}`}>
      <header className="psim-plate__head">
        <span className="psim-plate__glyph" aria-hidden="true">
          {side.item ? <ProblemGlyph item={side.item} /> : null}
        </span>
        <div className="psim-plate__id">
          <p className="psim-plate__side">{side.label}</p>
          <h3 className="psim-plate__title">{side.title}</h3>
          {door.courseTitle ? (
            <p className="psim-plate__crumb">
              {door.courseTitle}
              {door.topicTitle ? (
                <>
                  {' '}
                  <span aria-hidden="true">›</span> {door.topicTitle}
                </>
              ) : null}
            </p>
          ) : null}
        </div>
      </header>
      <div className="psim-plate__facts">
        {side.difficulty ? <DifficultyChip difficulty={side.difficulty} /> : null}
        {meta?.pattern && !patternDuplicatesTag ? (
          <span className="psim-fact">{meta.pattern}</span>
        ) : null}
        {side.progress !== 'todo' ? (
          <span className="psim-fact" data-progress={side.progress}>
            <ProgressGlyph progress={side.progress} />
            {PROGRESS_LABEL[side.progress]}
          </span>
        ) : null}
        {side.room ? (
          <span className="psim-fact" data-room={side.room}>
            {side.room === 'locked' ? (
              <LockIcon aria-hidden="true" />
            ) : (
              <BrainIcon aria-hidden="true" />
            )}
            {ROOM_STATUS[side.room]}
          </span>
        ) : null}
      </div>
      {side.item?.summary ? <p className="psim-plate__summary">{side.item.summary}</p> : null}
      {meta?.timeComplexity || meta?.spaceComplexity ? (
        <dl className="psim-plate__big-o">
          {meta.timeComplexity ? (
            <div>
              <dt>Time</dt>
              <dd>{meta.timeComplexity}</dd>
            </div>
          ) : null}
          {meta.spaceComplexity ? (
            <div>
              <dt>Space</dt>
              <dd>{meta.spaceComplexity}</dd>
            </div>
          ) : null}
        </dl>
      ) : null}
      {sharedTags.length + ownTags.length > 0 ? (
        <ul className="psim-tags" aria-label="Tags">
          {sharedTags.map((tag) => (
            <li key={`s-${tag}`} data-shared="true">
              {tag}
              <span className="sr-only"> (shared)</span>
            </li>
          ))}
          {ownTags.map((tag) => (
            <li key={`o-${tag}`}>{tag}</li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

function complexityVerdict(a: string | undefined, b: string | undefined): string | null {
  if (!a || !b) return null;
  return sameComplexity(a, b) ? `Both ${a}` : `${a} vs ${b}`;
}

export function SimilarOverview({
  neighbour,
  left,
  right,
  roomsEnabled,
  onMode,
  familySource,
  familyComparison,
}: Readonly<{
  neighbour: SimilarProblem;
  left: SimilarSide;
  right: SimilarSide;
  roomsEnabled: boolean;
  onMode: (mode: SimilarMode) => void;
  familySource?: TwoPointerMemoryEntry;
  familyComparison?: TwoPointerMemoryEntry | undefined;
}>) {
  const tags = useMemo(
    () => splitTags(left.item ? kinTags(left.item) : [], right.item ? kinTags(right.item) : []),
    [left.item, right.item],
  );
  const RelationIcon = RELATION_ICON[neighbour.relation];
  const step = difficultyStep(left.difficulty, right.difficulty);
  const leftMeta = pluginMetaFor(left.item);
  const rightMeta = pluginMetaFor(right.item);
  const samePattern = Boolean(leftMeta?.pattern && leftMeta.pattern === rightMeta?.pattern);
  const timeSame = sameComplexity(leftMeta?.timeComplexity, rightMeta?.timeComplexity);
  const spaceSame = sameComplexity(leftMeta?.spaceComplexity, rightMeta?.spaceComplexity);
  const time = complexityVerdict(leftMeta?.timeComplexity, rightMeta?.timeComplexity);
  const space = complexityVerdict(leftMeta?.spaceComplexity, rightMeta?.spaceComplexity);

  return (
    <div className="psim-ov">
      <ProblemPlate side={left} sharedTags={tags.shared} ownTags={tags.onlyLeft} />

      <section className="psim-spine" aria-label="Why these two are alike">
        <span className="psim-spine__seal" aria-hidden="true">
          <RelationIcon />
        </span>
        <h3 className="psim-spine__relation">
          {familySource && familyComparison
            ? familySource.mechanism === 'switch paths' &&
              familyComparison.mechanism === 'switch paths'
              ? 'Same path-switching rule'
              : 'Compare the move proofs'
            : neighbour.relationLabel}
        </h3>
        <p className="psim-spine__reason">
          {familyComparison?.question ?? RELATION_REASON[neighbour.relation]}
        </p>
        {familySource && familyComparison ? (
          <details className="psim-spine__inference">
            <summary>Check the pointer moves</summary>
            <div className="psim-spine__proofs">
              <p>
                <strong>{familySource.title}</strong>
                <span>{familySource.invariant}</span>
              </p>
              <p>
                <strong>{familyComparison.title}</strong>
                <span>{familyComparison.invariant}</span>
              </p>
            </div>
          </details>
        ) : null}
        {samePattern || tags.shared.length || step || time || space ? (
          <dl className="psim-spine__facts">
            {samePattern ? (
              <div data-same="true">
                <dt>Pattern</dt>
                <dd>
                  <EqualIcon aria-hidden="true" />
                  {leftMeta?.pattern}
                </dd>
              </div>
            ) : null}
            {tags.shared.length ? (
              <div>
                <dt>Shared tags</dt>
                <dd>{tags.shared.join(', ')}</dd>
              </div>
            ) : null}
            {step ? (
              <div>
                <dt>Difficulty</dt>
                <dd>{step}</dd>
              </div>
            ) : null}
            {time ? (
              <div data-same={timeSame ? 'true' : undefined}>
                <dt>Time</dt>
                <dd>
                  {timeSame ? <EqualIcon aria-hidden="true" /> : null}
                  {time}
                </dd>
              </div>
            ) : null}
            {space ? (
              <div data-same={spaceSame ? 'true' : undefined}>
                <dt>Space</dt>
                <dd>
                  {spaceSame ? <EqualIcon aria-hidden="true" /> : null}
                  {space}
                </dd>
              </div>
            ) : null}
          </dl>
        ) : null}
        <div className="psim-spine__next">
          <button
            tabIndex={0}
            type="button"
            className="psim-spine__cta"
            onClick={() => onMode('code')}
          >
            <Code2Icon aria-hidden="true" /> Compare the code
          </button>
          <button tabIndex={0} type="button" onClick={() => onMode('approach')}>
            <BookOpenTextIcon aria-hidden="true" /> Compare the approach
          </button>
          {roomsEnabled ? (
            <button tabIndex={0} type="button" onClick={() => onMode('rooms')}>
              <Columns2Icon aria-hidden="true" /> Compare the rooms
            </button>
          ) : null}
        </div>
      </section>

      <ProblemPlate side={right} sharedTags={tags.shared} ownTags={tags.onlyRight} />
    </div>
  );
}
