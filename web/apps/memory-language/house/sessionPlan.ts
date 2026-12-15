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
import { useSyncExternalStore } from 'react';
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';
import { STORAGE_KEYS } from '@/store/storageKeys';
// Storage goes through `@/store/persistence/storage`, not bare `localStorage`:
// a blocked or full write was swallowed here, so the learner's work silently
// failed to persist with nothing to say so. These helpers record the failure
// for `StorageWriteFailureNotice`. Keys and JSON format are unchanged.
import { readStorageText, removeStorageValue, writeStorageText } from '@/store/persistence/storage';
import { onAccountStateCleared } from '@/lib/session/accountStateCleared';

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

type Listener = () => void;
const listeners = new Set<Listener>();
let temporaryPlan: SessionPlan | null = null;

function emit() {
  for (const listener of listeners) listener();
}

onAccountStateCleared(() => {
  temporaryPlan = null;
  emit();
});

function subscribe(listener: Listener) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === MEMORY_ROOM_SESSION_PLAN_KEY || event.key === null) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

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

export function readSessionPlan(savePersonalization = true): SessionPlan | null {
  if (!savePersonalization) return temporaryPlan;
  let raw: string | null = null;
  try {
    raw = readStorageText(MEMORY_ROOM_SESSION_PLAN_KEY);
  } catch {
    return null;
  }
  if (!raw) return null;
  try {
    return normalize(JSON.parse(raw));
  } catch {
    return null;
  }
}

function writePlan(plan: SessionPlan | null, savePersonalization: boolean): void {
  if (!savePersonalization) {
    temporaryPlan = plan;
    emit();
    return;
  }
  try {
    if (plan) writeStorageText(MEMORY_ROOM_SESSION_PLAN_KEY, JSON.stringify(plan));
    else removeStorageValue(MEMORY_ROOM_SESSION_PLAN_KEY);
  } catch {
    // Private mode or a full quota: tonight's walk still runs, it just does not
    // survive a reload. Losing the plan is not worth breaking the panel over.
  }
  cacheValid = false;
  emit();
}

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

/**
 * Identity-stable snapshots: getSnapshot must return the same reference until
 * the store actually changes, or React re-renders forever.
 *
 * The freshness flag is not ceremony. Unlike the per-room logs, this key is
 * genuinely ABSENT half the time — clearing a plan removes it — so "raw is
 * null" cannot double as "cache never filled", and a cleared plan would keep
 * handing out the plan it just cleared.
 */
let cacheValid = false;
let cacheRaw: string | null = null;
let cacheParsed: SessionPlan | null = null;
function planCache(): SessionPlan | null {
  let raw: string | null = null;
  try {
    raw = readStorageText(MEMORY_ROOM_SESSION_PLAN_KEY);
  } catch {
    raw = null;
  }
  if (!cacheValid || raw !== cacheRaw) {
    cacheValid = true;
    cacheRaw = raw;
    cacheParsed = readSessionPlan();
  }
  return cacheParsed;
}

export function useSessionPlan(): SessionPlan | null {
  const { canSave } = usePersonalizationAccess();
  const saved = useSyncExternalStore(subscribe, planCache, () => null);
  const temporary = useSyncExternalStore(
    subscribe,
    () => temporaryPlan,
    () => null,
  );
  return canSave ? saved : temporary;
}

/** Test hygiene: drop the plan and notify subscribers. */
export function resetMemoryRoomSessionPlanForTests(): void {
  try {
    removeStorageValue(MEMORY_ROOM_SESSION_PLAN_KEY);
  } catch {
    // Nothing to clear.
  }
  cacheValid = false;
  cacheRaw = null;
  cacheParsed = null;
  temporaryPlan = null;
  emit();
}
