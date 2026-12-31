import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { canonicalItemId } from '@/lib/content/itemAliases';
import { useDrillLog, useRecallLog } from '../rooms/house';
import { usePersonalizationAccess } from '@/shell/memoryLanguageHostSeam';
import { SaveToAccountHint } from '@/shell/SaveToAccountHint';
import {
  buildTonightsWalk,
  type MemoryRoomDoor,
  type TonightSource,
} from '@/shell/memoryLanguageRoomSeam';
import { useTonightWalkInput } from './tonightWalkInput';
import {
  clearSessionPlan,
  startSessionPlan,
  useSessionPlan,
  type SessionPlan,
} from './sessionPlan';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';

/**
 * The session planner — tonight's walk, start to wrap-up.
 *
 * The rest of the page is a house you can wander. This is the one surface that
 * answers "what should I do now", and the answer has to survive being wrong:
 * every row says WHY it is there, the plan is abandonable at any point, and
 * nothing here writes to the recall log or the boxes. A plan is an intention,
 * not evidence (see `sessionPlan`).
 *
 * Done-ness is not ours to decide. A room counts as done when the learner has
 * opened it AND graded or drilled it, which only the study surface can see —
 * the page calls `markSessionRoomDone` when that happens and this panel reads
 * the result back out of the store.
 */

/** Rooms a night can hold. Twenty is a long night; five is a real one. */
const SIZES: readonly number[] = [5, 10, 20];
const DEFAULT_SIZE = 10;

/**
 * A drill below this went badly enough to name in the wrap-up. Not a verdict on
 * the room — a note about tonight, which is all the wrap-up claims.
 */
const ROUGH_DRILL_SCORE = 0.6;

type RecallLog = ReturnType<typeof useRecallLog>;
type DrillLog = ReturnType<typeof useDrillLog>;

type PlanRow = Readonly<{
  itemId: string;
  door: MemoryRoomDoor | undefined;
  done: boolean;
  /** Why the room was planned, or null once today's evidence can no longer say. */
  source: TonightSource | null;
}>;

type WrapUp = Readonly<{
  planned: number;
  done: number;
  elapsedMs: number;
  /** Rooms that were probed tonight and did not hold up. */
  rough: readonly string[];
  /** Rooms probed at all tonight — the wrap-up must not read "all good" over silence. */
  probed: number;
}>;

const WHY_LABEL: Readonly<Record<TonightSource, string>> = {
  due: 'Due',
  weak: 'Shaky',
  fresh: 'New',
};

function whyLabel(source: TonightSource | null): string {
  // A restored plan whose room has since been graded fits no band any more. It
  // was still planned tonight, and saying so is the most we honestly know.
  return source ? WHY_LABEL[source] : 'Planned';
}

function rooms(count: number): string {
  return count === 1 ? '1 room' : `${count} rooms`;
}

function elapsedLabel(ms: number): string {
  const minutes = Math.round(ms / 60_000);
  if (minutes < 1) return 'under a minute';
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  return `${hours} h ${minutes % 60} min`;
}

function previewLabel(preview: readonly { source: TonightSource }[]): string {
  if (!preview.length) return '';
  const counts = { due: 0, weak: 0, fresh: 0 };
  for (const room of preview) counts[room.source] += 1;
  const parts: string[] = [];
  if (counts.due) parts.push(`${counts.due} due`);
  if (counts.weak) parts.push(`${counts.weak} shaky`);
  if (counts.fresh) parts.push(`${counts.fresh} new`);
  return `${rooms(preview.length)}: ${parts.join(', ')}.`;
}

/**
 * Why there is nothing to plan. Only three things can empty the queue, and
 * saying which one it was is the difference between a dead button and a
 * finished house.
 */
function emptyPreviewLabel(walk: EntitledMemoryRoomWalk): string {
  if (!walk.doors.length) return 'This walk has no rooms to plan.';
  // "You have opened them all" is only true of the rooms this viewer can open.
  // Said to someone walking 24 of 381 doors it claims they finished a house
  // they have mostly never seen — and it is the viewer seeing least who reads
  // it. Name the remainder instead of absorbing it into "all".
  if (walk.withheld > 0) {
    return `Nothing to plan: no open room is due or drilled badly, and you have walked all ${walk.doors.length}. ${walk.withheld} more ${walk.withheld === 1 ? 'is' : 'are'} in the house.`;
  }
  return 'Nothing to plan: no room here is due, none drilled badly, and you have opened them all.';
}

/**
 * What tonight's evidence says about the plan, read at the moment it ends. The
 * cut is `startedAt`, so a room that went badly last week is not held against
 * tonight and a room repaired tonight is not still called rough.
 */
function latestEntry<T extends { readonly at: number }>(entries: readonly T[]): T | undefined {
  let latest: T | undefined;
  for (const entry of entries) {
    if (!latest || entry.at >= latest.at) latest = entry;
  }
  return latest;
}

function summarize(
  plan: SessionPlan,
  walk: EntitledMemoryRoomWalk,
  recallLog: RecallLog,
  drillLog: DrillLog,
  now: number,
): WrapUp {
  const rough: string[] = [];
  let probed = 0;
  for (const itemId of plan.itemIds) {
    const logId = canonicalItemId(itemId);
    const attempts = (recallLog[logId] ?? []).filter((attempt) => attempt.at >= plan.startedAt);
    const scores = (drillLog[logId] ?? []).filter((score) => score.at >= plan.startedAt);
    if (!attempts.length && !scores.length) continue;
    probed += 1;
    const latestAttempt = latestEntry(attempts);
    const latestScore = latestEntry(scores);
    const missed = latestAttempt ? latestAttempt.grades.some((grade) => grade === 'missed') : false;
    const stumbled = latestScore ? latestScore.score < ROUGH_DRILL_SCORE : false;
    if (missed || stumbled) rough.push(walk.door(itemId)?.title ?? itemId);
  }
  return {
    planned: plan.itemIds.length,
    done: plan.done.length,
    elapsedMs: Math.max(0, now - plan.startedAt),
    rough,
    probed,
  };
}

export function SessionPlanner({
  door,
  walk,
  dueIds,
  onGo,
  onPlanChange,
}: Readonly<{
  door: MemoryRoomDoor;
  walk: EntitledMemoryRoomWalk;
  dueIds: ReadonlySet<string>;
  onGo: (itemId: string) => void;
  onPlanChange: (itemIds: readonly string[] | null) => void;
}>) {
  const { canSave: savePersonalization } = usePersonalizationAccess();
  const recallLog = useRecallLog();
  const drillLog = useDrillLog();
  const plan = useSessionPlan();
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [wrapUp, setWrapUp] = useState<WrapUp | null>(null);
  const { weakness, visited } = useTonightWalkInput();
  const rootRef = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);

  // Start, Finish and Abandon each remove the button that was pressed. What
  // replaced it takes the focus, or the keyboard falls back to the page.
  const planned = plan !== null;
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    rootRef.current?.focus();
  }, [planned]);

  const preview = useMemo(
    () => buildTonightsWalk(walk, { dueIds, weakness, visited, size, startAt: door.itemId }),
    [door.itemId, dueIds, size, visited, walk, weakness],
  );

  /**
   * Why a room is on tonight's list is a fact about the moment the plan was
   * MADE. Recomputed live it would relabel a "New" room the instant its first
   * drill lands mid-session — a different claim than the one the plan was built
   * on — so each room's reason is frozen the first time this plan renders it.
   * A plan restored after a reload classifies once, from the best evidence
   * still available, and says "Planned" where that is no longer enough.
   */
  const frozen = useRef<{ startedAt: number; sources: Map<string, TonightSource | null> }>({
    startedAt: 0,
    sources: new Map(),
  });
  if (plan && frozen.current.startedAt !== plan.startedAt) {
    frozen.current = { startedAt: plan.startedAt, sources: new Map() };
  }
  if (plan) {
    for (const itemId of plan.itemIds) {
      if (frozen.current.sources.has(itemId)) continue;
      const shaky = weakness.get(itemId) ?? 0;
      const source: TonightSource | null = dueIds.has(itemId)
        ? 'due'
        : shaky > 0
          ? 'weak'
          : visited.has(itemId)
            ? null
            : 'fresh';
      frozen.current.sources.set(itemId, source);
    }
  }

  const rows: readonly PlanRow[] = useMemo(() => {
    if (!plan) return [];
    const done = new Set(plan.done);
    return plan.itemIds.map((itemId) => ({
      itemId,
      door: walk.door(itemId),
      done: done.has(itemId),
      source: frozen.current.sources.get(itemId) ?? null,
    }));
  }, [plan, walk]);

  // The active room is where the learner is, when that is still on the list;
  // otherwise it is the next room they have not finished.
  const activeIndex = useMemo(() => {
    const here = rows.findIndex((row) => row.itemId === door.itemId && !row.done);
    return here >= 0 ? here : rows.findIndex((row) => !row.done);
  }, [door.itemId, rows]);

  const start = useCallback(() => {
    const itemIds = preview.map((room) => room.itemId);
    if (!itemIds.length) return;
    setWrapUp(null);
    moveFocus.current = true;
    startSessionPlan(itemIds, savePersonalization);
    onPlanChange(itemIds);
  }, [onPlanChange, preview, savePersonalization]);

  const finish = useCallback(() => {
    if (!plan) return;
    moveFocus.current = true;
    setWrapUp(summarize(plan, walk, recallLog, drillLog, Date.now()));
    clearSessionPlan(savePersonalization);
    onPlanChange(null);
  }, [drillLog, onPlanChange, plan, recallLog, savePersonalization, walk]);

  const abandon = useCallback(() => {
    setWrapUp(null);
    moveFocus.current = true;
    clearSessionPlan(savePersonalization);
    onPlanChange(null);
  }, [onPlanChange, savePersonalization]);

  if (plan) {
    const doneCount = plan.done.length;
    return (
      <div ref={rootRef} tabIndex={-1} className="mroom-plan">
        <p className="mroom-plan__progress" role="status">
          {activeIndex >= 0
            ? `Room ${activeIndex + 1} of ${rows.length} tonight — ${doneCount} done.`
            : `All ${rooms(rows.length)} done tonight.`}
        </p>
        <ol className="mroom-plan__list">
          {rows.map((row, index) => (
            <li key={row.itemId} className="mroom-plan__row" data-done={row.done || undefined}>
              <button
                tabIndex={!row.door ? -1 : 0}
                type="button"
                aria-current={index === activeIndex ? 'step' : undefined}
                disabled={!row.door}
                onClick={() => onGo(row.itemId)}
              >
                {/* A door this walk no longer carries — a narrowed scope, a
                    lapsed plan — is named as that rather than quietly dropped,
                    which would renumber every row after it. */}
                <strong>{row.door?.title ?? 'Not on this walk'}</strong>
                <span className="mroom-plan__why" data-source={row.source ?? 'planned'}>
                  {whyLabel(row.source)}
                </span>
                {row.done ? <span className="sr-only">Done</span> : null}
              </button>
            </li>
          ))}
        </ol>
        <SaveToAccountHint
          source="memory-room-session-plan"
          what="your walk"
          className="mroom-plan__save"
        />
        <div className="mroom-plan__actions">
          <button tabIndex={0} type="button" onClick={finish}>
            Finish
          </button>
          <button tabIndex={0} type="button" onClick={abandon}>
            Abandon
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={rootRef} tabIndex={-1} className="mroom-plan">
      {wrapUp ? (
        <section className="mroom-plan__wrap" role="region" aria-label="Session wrap-up">
          <h3>Tonight’s walk</h3>
          <p>
            {wrapUp.done} of {rooms(wrapUp.planned)} finished, over {elapsedLabel(wrapUp.elapsedMs)}
            .
          </p>
          {wrapUp.rough.length ? (
            <>
              <p>Rooms that went badly tonight — worth walking again first:</p>
              <ul>
                {wrapUp.rough.map((title) => (
                  <li key={title}>{title}</li>
                ))}
              </ul>
            </>
          ) : (
            <p>
              {wrapUp.probed
                ? 'Nothing you graded or drilled tonight went badly.'
                : 'No room was graded or drilled tonight, so there is nothing to report.'}
            </p>
          )}
        </section>
      ) : null}

      <div className="mroom-plan__idle">
        <p>
          Due rooms first, then the ones the drills found shaky, then rooms you have never opened.
        </p>
        <div className="mroom-plan__sizes" role="group" aria-label="Rooms tonight">
          {SIZES.map((option) => (
            <button
              tabIndex={0}
              key={option}
              type="button"
              title={rooms(option)}
              aria-pressed={option === size}
              onClick={() => setSize(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <p className="mroom-plan__preview" aria-live="polite">
          {preview.length ? previewLabel(preview) : emptyPreviewLabel(walk)}
        </p>
        <div className="mroom-plan__actions">
          <button
            tabIndex={!preview.length ? -1 : 0}
            type="button"
            onClick={start}
            disabled={!preview.length}
          >
            {wrapUp ? 'Plan another walk' : 'Plan tonight’s walk'}
          </button>
        </div>
      </div>
    </div>
  );
}
