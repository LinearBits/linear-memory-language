import type { CSSProperties } from 'react';
import { CalendarClockIcon, XIcon } from 'lucide-react';
import { countLabel } from '@/lib/utils/plural';
import type { SessionPlan } from '../sessionPlan';
import type { WalkScope } from '../walkScope';

export type WalkModePillProps = Readonly<{
  scope: WalkScope;
  scopeName: string;
  scopeEmpty: boolean;
  scopeSuspended: boolean;
  onClearScope: () => void;
  dueScheduled: number;
  dueCount: number;
  dueMode: boolean;
  nextDueInDays: number | null;
  onToggleDue: () => void;
  plan: SessionPlan | null;
  planning: boolean;
  onEndPlan: () => void;
  /** The arrows are walking the Practice set this room was opened from. */
  practicing?: boolean;
  practiceTitle?: string;
  onLeavePractice?: () => void;
}>;

const MINUTE = 60_000;

/**
 * A plan is for one sitting. One left from yesterday still steers the arrows,
 * which is the trap this chip exists to expose: past this age it says so.
 */
const STALE_PLAN_MS = 18 * 60 * MINUTE;

function plannedAgo(startedAt: number, now: number): string {
  const minutes = Math.floor(Math.max(0, now - startedAt) / MINUTE);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${countLabel(minutes, 'minute')} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${countLabel(hours, 'hour')} ago`;
  return `${countLabel(Math.floor(hours / 24), 'day')} ago`;
}

function PlanChip({
  plan,
  planning,
  onEndPlan,
}: Readonly<{ plan: SessionPlan; planning: boolean; onEndPlan: () => void }>) {
  const done = plan.done.length;
  const total = plan.itemIds.length;
  const now = Date.now();
  const stale = now - plan.startedAt > STALE_PLAN_MS;
  const ring = { '--mroom-plan-done': `${Math.round((done / total) * 100)}%` } as CSSProperties;

  return (
    <span
      className="mroom-page__plan"
      role="group"
      aria-label={`Tonight's walk: ${done} of ${countLabel(total, 'room')} done`}
      title={`Tonight's walk, planned ${plannedAgo(plan.startedAt, now)}${
        stale ? ' — end it to plan a fresh one' : planning ? '' : ' — paused'
      }`}
      data-stale={stale ? 'true' : undefined}
      data-paused={planning ? undefined : 'true'}
    >
      <span className="mroom-page__plan-ring" aria-hidden="true" style={ring} />
      <span className="mroom-page__plan-count" aria-hidden="true">
        <span className="mroom-page__plan-word">Tonight </span>
        {`${done}/${total}`}
      </span>
      <button
        tabIndex={0}
        type="button"
        aria-label="End tonight's walk"
        title="End tonight's walk"
        onClick={onEndPlan}
      >
        <XIcon aria-hidden="true" />
      </button>
    </span>
  );
}

/**
 * What the arrows are walking, when it is not simply the house: tonight's
 * plan, a slice of it, or the rooms due today. Each chip says what it is doing
 * and carries the one control that undoes it.
 */
export function WalkModePill({
  scope,
  scopeName,
  scopeEmpty,
  scopeSuspended,
  onClearScope,
  dueScheduled,
  dueCount,
  dueMode,
  nextDueInDays,
  onToggleDue,
  plan,
  planning,
  onEndPlan,
  practicing = false,
  practiceTitle = '',
  onLeavePractice,
}: WalkModePillProps) {
  if (!plan && scope.kind === 'none' && dueScheduled <= 0 && !practicing) return null;
  const practiceName = practiceTitle || 'Practice set';

  return (
    <div className="mroom-page__controls">
      {practicing ? (
        <p className="mroom-page__scope" data-practice="true">
          <span>{practiceName}</span>
          {onLeavePractice ? (
            <button
              tabIndex={0}
              type="button"
              aria-label={`Walk the whole house again, not just ${practiceName}`}
              title="Leave the practice set"
              onClick={onLeavePractice}
            >
              <XIcon aria-hidden="true" />
            </button>
          ) : null}
        </p>
      ) : null}

      {plan ? <PlanChip plan={plan} planning={planning} onEndPlan={onEndPlan} /> : null}

      {scope.kind !== 'none' ? (
        <p className="mroom-page__scope" data-suspended={scopeSuspended ? 'true' : undefined}>
          <span>{scopeName}</span>
          {scopeEmpty ? <em>no rooms open here</em> : scopeSuspended ? <em>paused</em> : null}
          <button
            tabIndex={0}
            type="button"
            aria-label={`Walk the whole house again, not just ${scopeName}`}
            title="Walk the whole house again"
            onClick={onClearScope}
          >
            <XIcon aria-hidden="true" />
          </button>
        </p>
      ) : null}

      {dueScheduled > 0 ? (
        <button
          tabIndex={0}
          type="button"
          className="mroom-page__due"
          aria-pressed={dueMode}
          disabled={!dueMode && dueCount === 0}
          title={
            dueCount
              ? 'Walk only the rooms due for review'
              : nextDueInDays === 0
                ? 'Nothing due — next review later today'
                : nextDueInDays !== null
                  ? `Nothing due — next review in ${nextDueInDays} day${
                      nextDueInDays === 1 ? '' : 's'
                    }`
                  : 'Nothing due'
          }
          onClick={onToggleDue}
        >
          <CalendarClockIcon aria-hidden="true" />
          Due today: {dueCount}
        </button>
      ) : null}
    </div>
  );
}
