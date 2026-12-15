import type { ReactNode } from 'react';
import { Equal, Lock } from 'lucide-react';
import { SkeletonText } from '@linearbits/design/components';
import { useProblemBrief } from '@/surfaces/learning/sync/useProblemBrief';
import type { ProblemBrief } from '@/content/runtimeProblemBriefs';
import type { Item } from '@/content/types';
import { stripInlineMarkdown } from '@/lib/utils/stripInlineMarkdown';
import { ProblemBoundChip } from '@/surfaces/learning/panels/problem/ProblemBoundPopover';
import { recipeSteps, sameComplexity } from '@/surfaces/learning/learn/similar/similarKinship';
import { pluginMetaFor } from './similarMeta';

/**
 * The two briefs read across, row by row: what each problem asks, the insight
 * that cracks it, the steps, the trap, the cost. Reading across a row is the
 * comparison; a row the two share is marked so the difference stands out.
 */

const NO_INPUTS: readonly never[] = [];

type Side = Readonly<{ item: Item | undefined; title: string; locked: boolean }>;
type BriefState = ProblemBrief | null | undefined;

function useSideBrief(side: Side): BriefState {
  // Hooks cannot be skipped, so a neighbour missing from the catalog asks for
  // the open problem's brief with loading disabled.
  const { brief } = useProblemBrief(
    side.item ?? ({ id: '', tags: [] } as unknown as Item),
    NO_INPUTS,
    Boolean(side.item),
  );
  return side.item ? brief : null;
}

type Row = Readonly<{
  key: string;
  label: string;
  read: (brief: ProblemBrief, item: Item | undefined) => ReactNode;
  same?: (a: ProblemBrief, b: ProblemBrief, ai?: Item, bi?: Item) => boolean;
}>;

const clean = (text: string | undefined) => (text ? stripInlineMarkdown(text).trim() : '');

function patternOf(brief: ProblemBrief, item: Item | undefined): string {
  return clean(brief.pattern) || pluginMetaFor(item)?.pattern || '';
}

function bigO(item: Item | undefined): string {
  const meta = pluginMetaFor(item);
  return [
    meta?.timeComplexity && `Time ${meta.timeComplexity}`,
    meta?.spaceComplexity && `Space ${meta.spaceComplexity}`,
  ]
    .filter(Boolean)
    .join(' · ');
}

function pointText(brief: ProblemBrief, kind: ProblemBrief['points'][number]['kind']): string {
  return clean(brief.points.find((point) => point.kind === kind)?.text);
}

function constraintsOf(brief: ProblemBrief): readonly string[] {
  const point = brief.points.find((candidate) => candidate.kind === 'constraints');
  return (point?.items ?? brief.constraints ?? []).map(clean).filter(Boolean);
}

const ROWS: readonly Row[] = [
  {
    key: 'pattern',
    label: 'Pattern',
    read: (brief, item) => patternOf(brief, item) || null,
    same: (a, b, ai, bi) => {
      const left = patternOf(a, ai).toLowerCase();
      return Boolean(left) && left === patternOf(b, bi).toLowerCase();
    },
  },
  { key: 'ask', label: 'The ask', read: (brief) => clean(brief.statements[0]) || null },
  { key: 'insight', label: 'Key insight', read: (brief) => clean(brief.statements[1]) || null },
  {
    key: 'steps',
    label: 'Steps',
    read: (brief) => {
      const steps = recipeSteps(clean(brief.recipe) || pointText(brief, 'recipe'));
      if (!steps.length) return null;
      return steps.length === 1 ? (
        steps[0]
      ) : (
        <ol className="psim-approach__steps">
          {steps.map((step, index) => (
            <li key={`${index}-${step}`}>{step}</li>
          ))}
        </ol>
      );
    },
  },
  {
    key: 'pitfall',
    label: 'Watch out',
    read: (brief) => clean(brief.pitfall) || pointText(brief, 'pitfall') || null,
  },
  {
    key: 'bounds',
    label: 'Bounds',
    read: (brief) => {
      const bounds = constraintsOf(brief);
      return bounds.length ? (
        <ul className="psim-approach__bounds">
          {bounds.map((bound) => (
            <ProblemBoundChip key={bound} constraint={bound} allConstraints={bounds}>
              {bound}
            </ProblemBoundChip>
          ))}
        </ul>
      ) : null;
    },
  },
  {
    key: 'cost',
    label: 'Cost',
    read: (_, item) => bigO(item) || null,
    same: (_a, _b, ai, bi) => {
      const left = pluginMetaFor(ai);
      const right = pluginMetaFor(bi);
      return (
        sameComplexity(left?.timeComplexity, right?.timeComplexity) &&
        sameComplexity(left?.spaceComplexity, right?.spaceComplexity)
      );
    },
  },
];

function Cell({ side, brief, row }: Readonly<{ side: Side; brief: BriefState; row: Row }>) {
  if (brief === undefined) {
    if (side.locked) {
      return (
        <p className="psim-approach__empty">
          <Lock aria-hidden="true" /> Locked
        </p>
      );
    }
    return <SkeletonText lines={2} />;
  }
  if (brief === null) return <p className="psim-approach__empty">Not available</p>;
  return <>{row.read(brief, side.item) ?? <p className="psim-approach__empty">—</p>}</>;
}

export function SimilarApproachSplit({ left, right }: Readonly<{ left: Side; right: Side }>) {
  const leftBrief = useSideBrief(left);
  const rightBrief = useSideBrief(right);

  return (
    <div className="psim-approach" role="table" aria-label="The two approaches, side by side">
      <div className="psim-approach__row psim-approach__row--head" role="row">
        <span role="columnheader">
          <span className="sr-only">Aspect</span>
        </span>
        <span role="columnheader">{left.title}</span>
        <span role="columnheader">{right.title}</span>
      </div>
      {ROWS.map((row) => {
        // Once both briefs are in, a row neither side fills is dropped rather
        // than printed as two dashes.
        if (
          leftBrief !== undefined &&
          rightBrief !== undefined &&
          (leftBrief === null || row.read(leftBrief, left.item) == null) &&
          (rightBrief === null || row.read(rightBrief, right.item) == null)
        ) {
          return null;
        }
        const same = Boolean(
          row.same &&
          leftBrief &&
          rightBrief &&
          row.same(leftBrief, rightBrief, left.item, right.item),
        );
        return (
          <div
            key={row.key}
            className="psim-approach__row"
            role="row"
            data-same={same ? 'true' : undefined}
          >
            <span role="rowheader" className="psim-approach__label">
              {row.label}
              {same ? (
                <span className="psim-approach__same">
                  <Equal aria-hidden="true" /> Same
                </span>
              ) : null}
            </span>
            <div role="cell" className="psim-approach__cell">
              <Cell side={left} brief={leftBrief} row={row} />
            </div>
            <div role="cell" className="psim-approach__cell">
              <Cell side={right} brief={rightBrief} row={row} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
