/**
 * Tonight's plan: the queue the learner started, and how far through it they
 * got.
 *
 * Session state, kept apart from the recall log and the drill log the same way
 * those two are kept apart from viewing prefs: a plan is an intention, not
 * evidence. Nothing here reschedules a room or feeds a box; abandoning a plan
 * must cost the learner nothing but the plan.
 *
 * ITEM IDS ONLY — never an ordinal, never an index. An ordinal is an address on
 * ONE walk and `buildMemoryRoomWalk` re-stamps it: the moment the scope, the
 * queue or the viewer's entitlements change, a stored "door 7" points at a
 * different room. An item id keeps meaning the same door for as long as the
 * door exists, and a plan naming a room this walk no longer carries is
 * recognisably that rather than silently a different room.
 *
 * Browser-local and versioned, so a future synced store can migrate it.
 */
import { createHouseStore } from './houseStore';
import {
  readStorageText,
  removeStorageValue,
  STORAGE_KEYS,
  usePersonalizationAccess,
  writeStorageText,
} from '@/shell/memoryLanguageHostSeam';

export const MEMORY_ROOM_SESSION_PLAN_KEY = STORAGE_KEYS.MEMORY_ROOM_SESSION_PLAN;

export type SessionPlan = Readonly<{
  /** Epoch millis the plan was made — also its identity for the session. */
  startedAt: number;
  /** The planned rooms, in the order tonight walks them. */
  itemIds: readonly string[];
  /** Planned rooms the learner has both visited and graded or drilled. */
  done: readonly string[];
}>;

/**
 * Rooms one plan may hold. The chooser tops out at 20; the cap is the backstop
 * for a store that a hand-edited value could otherwise grow without bound.
 */
const MAX_PLAN_ROOMS = 50;

function isId(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

function unique(ids: readonly unknown[]): string[] {
  const seen = new Set<string>();
  for (const id of ids) {
    if (isId(id)) seen.add(id);
  }
  return [...seen];
}

/**
 * Garbage in storage must not reach state — normalize on read, and hold the
 * one invariant the panel depends on: every id in `done` is a planned id, so
 * "3 of 8 done" can never read "9 of 8".
 */
function normalize(value: unknown): SessionPlan | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null;
  const plan = value as { startedAt?: unknown; itemIds?: unknown; done?: unknown };
  if (typeof plan.startedAt !== 'number' || !Number.isFinite(plan.startedAt)) return null;
  if (!Array.isArray(plan.itemIds)) return null;
  const itemIds = unique(plan.itemIds).slice(0, MAX_PLAN_ROOMS);
  // A plan with no rooms is not a plan; report no plan rather than an empty one
  // the panel would have to render as a walk of nothing.
  if (!itemIds.length) return null;
  const planned = new Set(itemIds);
  const done = Array.isArray(plan.done) ? unique(plan.done).filter((id) => planned.has(id)) : [];
  return { startedAt: plan.startedAt, itemIds, done };
}

const plans = createHouseStore<SessionPlan | null>(MEMORY_ROOM_SESSION_PLAN_KEY, null, normalize, {
  readStorageText,
  writeStorageText,
  removeStorageValue,
});
export const readSessionPlan = plans.read;
const writePlan = plans.write;

/** Starting a plan with no rooms clears the old one rather than pretending. */
export function startSessionPlan(itemIds: readonly string[], savePersonalization = true): void {
  const planned = unique(itemIds).slice(0, MAX_PLAN_ROOMS);
  if (!planned.length) {
    clearSessionPlan(savePersonalization);
    return;
  }
  writePlan({ startedAt: Date.now(), itemIds: planned, done: [] }, savePersonalization);
}

/**
 * A room counts as done once, and only if tonight actually planned it. The
 * no-op guards matter: the caller marks a room done whenever a grade or a
 * drill lands, and re-writing an unchanged plan would re-render the page for
 * nothing.
 */
export function markSessionRoomDone(itemId: string, savePersonalization = true): void {
  const plan = readSessionPlan(savePersonalization);
  if (!plan) return;
  if (!plan.itemIds.includes(itemId) || plan.done.includes(itemId)) return;
  writePlan({ ...plan, done: [...plan.done, itemId] }, savePersonalization);
}

export function clearSessionPlan(savePersonalization = true): void {
  writePlan(null, savePersonalization);
}

export function useSessionPlan(): SessionPlan | null {
  return plans.useSnapshot(usePersonalizationAccess().canSave);
}

export const resetMemoryRoomSessionPlanForTests = plans.resetForTests;
