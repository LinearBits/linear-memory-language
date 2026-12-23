import { useCallback, useEffect, useRef } from 'react';
import { canonicalItemId } from '@/lib/content/itemAliases';
import { subscribeAppUrl } from '@/lib/navigation/appRoute';
import {
  isMemoryRoomsFoyerTarget,
  parseMemoryRoomsHash,
  type MemoryRoomsHashTarget,
} from '@/lib/navigation/memoryRoomsRoute';
import { isEditableTarget } from '@/lib/utils/keyboard';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import { pullMemoryRoom } from '@/platform/api/memoryRoomsApi';
import { walkScopesEqual } from './walkScope';

export function readMemoryRoomsTarget(requestedRoomSlug?: string): MemoryRoomsHashTarget {
  const fallback = requestedRoomSlug
    ? { problemId: canonicalItemId(requestedRoomSlug), view: 'room' as const }
    : { view: 'room' as const };
  if (typeof location === 'undefined') return fallback;
  const parsed = parseMemoryRoomsHash(location.hash, location.pathname) ?? {
    view: 'room' as const,
  };
  return requestedRoomSlug && isMemoryRoomsFoyerTarget(parsed) ? fallback : parsed;
}

export function useMemoryRoomsUrlSync(
  setTarget: React.Dispatch<React.SetStateAction<MemoryRoomsHashTarget>>,
) {
  useEffect(() => {
    const sync = () => {
      const next = readMemoryRoomsTarget();
      setTarget((prev) =>
        prev.scope && next.scope && walkScopesEqual(prev.scope, next.scope)
          ? { ...next, scope: prev.scope }
          : next,
      );
    };
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    const unsubscribe = subscribeAppUrl(sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
      unsubscribe();
    };
  }, [setTarget]);
}

export function useMemoryRoomsShortcuts({
  onOpenPalette,
  stepDoor,
  comparisonOpen,
  armed,
}: Readonly<{
  onOpenPalette: () => void;
  stepDoor: (delta: number) => void;
  comparisonOpen: boolean;
  armed: boolean;
}>) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      // CapsLock sends 'G' with no shiftKey; fold it as the study keys do. `/`
      // takes Shift on some layouts, so Shift only rules out the letter.
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (key !== '/' && (key !== 'g' || event.shiftKey)) return;
      if (event.repeat || event.isComposing || isEditableTarget(event.target)) return;
      if (event.defaultPrevented) return;
      if (document.querySelector('[aria-modal="true"]')) return;
      event.preventDefault();
      onOpenPalette();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onOpenPalette]);

  const arrowWalk = useRef({ stepDoor, comparisonOpen, armed });
  arrowWalk.current = { stepDoor, comparisonOpen, armed };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!arrowWalk.current.armed || arrowWalk.current.comparisonOpen) return;
      if (event.defaultPrevented) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (document.querySelector('[aria-modal="true"]:not(.mroom-immersive)')) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (isEditableTarget(event.target) || event.isComposing) return;
      if (
        event.target instanceof Element &&
        event.target.closest(
          '[role="slider"], [role="tablist"], [role="radiogroup"], [role="listbox"], [role="menu"], [role="spinbutton"], [data-mroom-scroller]',
        )
      ) {
        return;
      }
      event.preventDefault();
      arrowWalk.current.stepDoor(event.key === 'ArrowLeft' ? -1 : 1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
}

type PrefetchDoor = {
  itemId: string;
  localPreviewOnly?: boolean | undefined;
  previewImageUrl?: string | undefined;
};

export function useAdjacentDoorPrefetch<T extends PrefetchDoor>({
  door,
  settling,
  everyRoom,
  step,
  verdictFor,
}: Readonly<{
  door: T | undefined;
  settling: boolean | undefined;
  everyRoom: boolean;
  step: (itemId: string, delta: number) => T | null | undefined;
  verdictFor: (itemId: string) => { locked?: boolean | undefined; reason?: unknown };
}>) {
  const runtime = useAppRuntime();
  useEffect(() => {
    if (!door || settling) return;
    const canPrefetch = (candidate: T | null | undefined): candidate is T => {
      if (!candidate || candidate.localPreviewOnly || candidate.previewImageUrl) return false;
      const verdict = verdictFor(candidate.itemId);
      if (!everyRoom && (verdict.locked || verdict.reason !== undefined)) return false;
      return true;
    };
    const next = step(door.itemId, 1);
    const previous = step(door.itemId, -1);
    if (canPrefetch(next)) void pullMemoryRoom(next.itemId, undefined, runtime);
    if (canPrefetch(previous)) void pullMemoryRoom(previous.itemId, undefined, runtime);
  }, [door, everyRoom, runtime, settling, step, verdictFor]);
}

export function useDueWalkControls<T extends { itemId: string }>({
  door,
  dueMode,
  dueIds,
  nextDueAfter,
  go,
}: Readonly<{
  door: T | undefined;
  dueMode: boolean;
  dueIds: ReadonlySet<string>;
  nextDueAfter: (itemId: string | null | undefined) => T | undefined;
  go: (next: Partial<MemoryRoomsHashTarget>, opts?: { replace?: boolean }) => void;
}>) {
  const doorIsDue = door ? dueIds.has(door.itemId) : false;
  const dueSeenRef = useRef<{ itemId: string; due: boolean } | null>(null);
  useEffect(() => {
    const seen = dueSeenRef.current;
    dueSeenRef.current = door ? { itemId: door.itemId, due: doorIsDue } : null;
    if (!dueMode || !door || !seen) return;
    if (seen.itemId !== door.itemId || !seen.due || doorIsDue) return;
    const next = nextDueAfter(door.itemId);
    if (next)
      go({ problemId: next.itemId, compareId: undefined, roomId: undefined }, { replace: true });
    else go({ due: undefined }, { replace: true });
  }, [door, doorIsDue, dueMode, go, nextDueAfter]);

  const toggleDue = useCallback(() => {
    if (dueMode) {
      go({ due: undefined }, { replace: false });
      return;
    }
    const next = door && dueIds.has(door.itemId) ? door : nextDueAfter(door?.itemId);
    go(
      {
        due: true,
        problemId: (next ?? door)?.itemId,
        compareId: undefined,
        roomId: undefined,
        view: 'room',
      },
      { replace: false },
    );
  }, [door, dueIds, dueMode, go, nextDueAfter]);

  return toggleDue;
}
