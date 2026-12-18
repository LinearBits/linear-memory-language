import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useCatalog } from '@/content/catalogLive';
import { canonicalItemId } from '@/lib/content/itemAliases';
import { hasMemoryRoomSpecIdentity } from '@/content/memoryRoomSpecIdentities';
import { subscribeAppUrl } from '@/lib/navigation/appRoute';
import {
  isMemoryRoomsFoyerTarget,
  memoryRoomsUrlIsHosted,
  parseMemoryRoomsHash,
  writeMemoryRoomsHash,
  type MemoryRoomsHashTarget,
} from '@/lib/navigation/memoryRoomsRoute';
import { isEditableTarget } from '@/lib/utils/keyboard';
import { pullMemoryRoom } from '@/platform/api/memoryRoomsApi';
import { closeAuthDialog, openAuthDialog } from '@/platform/session/authDialogStore';
import { useAuthOptional } from '@/platform/session/authContext';
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';
import { useOptionalPremiumUpgrade } from '@/store/billing/premiumUpgradeContext';
import { useCatalogItemVerdict } from '@/surfaces/learning/learn/premium/CatalogItemGate';
import {
  PREMIUM_CONTENT,
  PROBLEM_SCENES,
  usePremiumFeature,
} from '@/surfaces/learning/learn/premium/premiumFeatures';
import { useUnlockOffer } from '@/surfaces/learning/learn/premium/unlockOutcome';
import { useLockedAccessPrompt } from '@/surfaces/learning/learn/premium/useLockedAccessPrompt';
import {
  TOKEN_ACTION_PROBLEM_UNLOCK,
  TOKEN_TARGET_PROBLEM,
} from '@/surfaces/learning/learn/tokens/tokenActions';
import { useProblemTokenAccess } from '@/surfaces/learning/learn/tokens/useProblemTokenAccess';
import { useGalleryPagerSession } from '@/store/study/galleryPagerSession';
import { practiceWalkIds, usePagerScopeDeps } from '@/store/study/pagerItems';
import { readLastDoor, writeLastDoor } from './lastDoor';
import { useSessionPlan } from './sessionPlan';
import { useScopedMemoryRoomWalk } from './useScopedMemoryRoomWalk';
import { doorInScope, walkScopesEqual, type WalkScope } from './walkScope';
import { useDueMemoryRoomWalk } from './useDueMemoryRoomWalk';
import { useEntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';
import {
  buildMemoryRoomWalk,
  useMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import type { SidePanel } from './MemoryRoomsWorkspace';

function readTarget(requestedRoomSlug?: string): MemoryRoomsHashTarget {
  const fallback = requestedRoomSlug
    ? { problemId: canonicalItemId(requestedRoomSlug), view: 'room' as const }
    : { view: 'room' as const };
  if (typeof location === 'undefined') return fallback;
  const parsed = parseMemoryRoomsHash(location.hash, location.pathname) ?? { view: 'room' as const };
  return requestedRoomSlug && isMemoryRoomsFoyerTarget(parsed) ? fallback : parsed;
}

export interface MemoryRoomsPageStateOptions {
  readonly requestedRoomSlug?: string | undefined;
  readonly onGoFoyer?: (() => void) | undefined;
}

export function useMemoryRoomsPageState({
  requestedRoomSlug,
  onGoFoyer,
}: MemoryRoomsPageStateOptions = {}) {
  const { source: catalogSource, loading: catalogLoading } = useCatalog();
  const { canMark: savePersonalization } = usePersonalizationAccess();
  const walk = useEntitledMemoryRoomWalk();
  const house = useMemoryRoomWalk();
  const dueQueue = useDueMemoryRoomWalk(walk);
  const verdictFor = useCatalogItemVerdict();
  const { allowed: scenesAllowed, resolved: accessResolved } = usePremiumFeature(PROBLEM_SCENES);
  const { allowed: libraryAllowed, resolved: libraryResolved } = usePremiumFeature(PREMIUM_CONTENT);
  const everyRoom = scenesAllowed && libraryAllowed;
  const premiumUpgrade = useOptionalPremiumUpgrade();
  const auth = useAuthOptional();
  const [target, setTarget] = useState<MemoryRoomsHashTarget>(() => readTarget(requestedRoomSlug));
  const targetRef = useRef(target);
  targetRef.current = target;
  const [sidePanel, setSidePanel] = useState<SidePanel>('decode');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [sweepOpen, setSweepOpen] = useState(false);

  const dueMode = Boolean(target.due);
  // Memoized on target.scope, not recomputed inline: the `?? { kind: 'none' }`
  // fallback allocates a fresh object every render, which would change the
  // identity of every memo and callback below it on each pass.
  const scope: WalkScope = useMemo(() => target.scope ?? { kind: 'none' }, [target.scope]);
  const foyer = isMemoryRoomsFoyerTarget(target);
  const scopedWalk = useScopedMemoryRoomWalk(walk, scope);
  const scopeDoors = useMemo(
    () => (scope.kind === 'none' ? [] : walk.doors.filter((entry) => doorInScope(entry, scope))),
    [scope, walk],
  );
  const plan = useSessionPlan();
  const planWalk = useMemo(() => {
    if (!plan) return null;
    const doors = plan.itemIds
      .map((itemId) => walk.door(itemId))
      .filter((entry): entry is MemoryRoomDoor => Boolean(entry));
    return doors.length ? buildMemoryRoomWalk(doors) : null;
  }, [plan, walk]);

  // A Practice set this room came from scopes the arrows until the user jumps elsewhere.
  const pagerSession = useGalleryPagerSession();
  const scopeDeps = usePagerScopeDeps();
  const practiceProblemId = target.problemId;
  const practiceWalk = useMemo(() => {
    const ids = practiceWalkIds(practiceProblemId);
    if (!ids) return null;
    const seen = new Set<string>();
    const doors = ids
      .map((itemId) => walk.door(itemId))
      .filter((entry): entry is MemoryRoomDoor => Boolean(entry && !seen.has(entry.itemId) && seen.add(entry.itemId)));
    return doors.length ? buildMemoryRoomWalk(doors) : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [practiceProblemId, walk, ...scopeDeps]);
  const practicing =
    practiceWalk !== null &&
    scope.kind === 'none' &&
    Boolean(target.problemId && practiceWalk.door(target.problemId)) &&
    !(planWalk && target.problemId && planWalk.door(target.problemId));

  const pagerWalk =
    dueMode && dueQueue.walk.doors.length ? dueQueue.walk : practicing && practiceWalk ? practiceWalk : (planWalk ?? scopedWalk);

  useEffect(() => {
    const sync = () => {
      const next = readTarget();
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
  }, []);

  const withheldMainDoor =
    target.problemId && !walk.door(target.problemId)
      ? (house.door(target.problemId) ?? null)
      : null;
  const withheldCompareDoor =
    !withheldMainDoor && target.compareId && !walk.door(target.compareId)
      ? (house.door(target.compareId) ?? null)
      : null;
  const withheldDoor = withheldMainDoor ?? withheldCompareDoor;

  const { targetIdFor } = useProblemTokenAccess();
  const { promptLockedAccess } = useLockedAccessPrompt();
  const withheldTargetId = withheldDoor ? targetIdFor(withheldDoor.itemId) : null;
  const withheldOffer = useUnlockOffer(
    withheldTargetId
      ? {
          action: TOKEN_ACTION_PROBLEM_UNLOCK,
          targetKind: TOKEN_TARGET_PROBLEM,
          targetId: withheldTargetId,
        }
      : null,
  );

  // Wait for API catalog, dev preview rooms, or entitlements before standing in another door.
  const stillLoading = (id: string | undefined) =>
    Boolean(id) &&
    !walk.door(id) &&
    (house.door(id) ? !accessResolved || !libraryResolved || Boolean(walk.settling) : catalogLoading || house.settling);
  // Latched per link: once its door has been decided, a later re-check (a
  // session revalidation on tab focus, a catalog refresh on sign-in) must not
  // tear the workspace back down to the loading state.
  const settledLinkRef = useRef<string | null>(null);
  const awaitingDoor =
    !foyer &&
    stillLoading(target.problemId) &&
    settledLinkRef.current !== (target.problemId ?? null);
  const awaitingCompare = !foyer && stillLoading(target.compareId);
  useEffect(() => {
    if (!foyer && !awaitingDoor) settledLinkRef.current = target.problemId ?? null;
  }, [awaitingDoor, foyer, target.problemId]);

  const lastShownDoorRef = useRef<MemoryRoomDoor | undefined>(undefined);
  const door =
    foyer || awaitingDoor
      ? undefined
      : (walk.door(target.problemId) ??
        (withheldMainDoor ? lastShownDoorRef.current : undefined) ??
        (dueMode ? dueQueue.nextDueAfter(null) : undefined) ??
        scopedWalk.doors[0] ??
        walk.doors[0]);
  useEffect(() => {
    lastShownDoorRef.current = door;
  }, [door]);

  const [denied, setDenied] = useState<Readonly<{
    itemId: string;
    reason: 'sign-in' | 'plan';
    slot: 'main' | 'compare';
  }> | null>(null);
  const promptedRef = useRef<Readonly<{ id: string; reason: 'sign-in' | 'plan' }> | null>(null);
  const signInRequestRef = useRef<number | null>(null);
  const selfDismissRef = useRef(false);
  const dismissSignIn = useCallback(() => {
    const id = signInRequestRef.current;
    if (id === null) return;
    signInRequestRef.current = null;
    selfDismissRef.current = true;
    closeAuthDialog({ signedIn: !(auth?.isAnonymous ?? true) }, id);
    selfDismissRef.current = false;
  }, [auth?.isAnonymous]);

  const releaseSignInHold = useCallback(({ signedIn }: { signedIn: boolean }) => {
    setDenied(null);
    if (signedIn) {
      promptedRef.current = null;
      return;
    }
    // Keep the prompt mark until the held door is gone. Clearing it now lets
    // the effect below reopen the dialog on the render that still has the
    // old hash — the panel pops straight back open after a dismissal.
    const fallback: MemoryRoomsHashTarget = { view: 'room' };
    setTarget(fallback);
    writeMemoryRoomsHash(fallback, { replace: true });
  }, []);

  useEffect(() => {
    if (!withheldDoor) {
      promptedRef.current = null;
      return;
    }
    // Asking before the viewer is known would ask the wrong question — a
    // signed-in learner mid-boot reads as a guest — and dismissing it drops
    // the room the link named.
    if (!accessResolved || awaitingDoor || awaitingCompare) return;
    const verdict = verdictFor(withheldDoor.itemId);
    const reason = verdict.reason ?? (verdict.locked ? 'plan' : null);
    if (!reason) return;
    const promptReason = !withheldOffer.signedIn || reason === 'sign-in' ? 'sign-in' : 'plan';
    if (
      promptedRef.current?.id === withheldDoor.itemId &&
      promptedRef.current.reason === promptReason
    )
      return;
    const spendable = reason === 'plan' && withheldOffer.ask === 'token' && withheldOffer.target;
    if (promptReason === 'sign-in') {
      promptedRef.current = { id: withheldDoor.itemId, reason: 'sign-in' };
      setDenied({
        itemId: withheldDoor.itemId,
        reason: 'sign-in',
        slot: withheldMainDoor ? 'main' : 'compare',
      });
      signInRequestRef.current = openAuthDialog({
        tab: 'signup',
        source: 'memory-rooms-door',
        onClose: (result) => {
          signInRequestRef.current = null;
          if (selfDismissRef.current) return;
          releaseSignInHold(result);
        },
      });
      return;
    }
    if (reason === 'plan' && !spendable && !premiumUpgrade) return;
    // 'plan' while the wallet is still loading or failed is a balance of 0, not
    // a spent allowance. Leave the door unprompted so the real ask runs once
    // the balance arrives.
    if (
      reason === 'plan' &&
      withheldOffer.signedIn &&
      (withheldOffer.walletPending || !withheldOffer.walletKnown)
    ) {
      return;
    }
    promptedRef.current = { id: withheldDoor.itemId, reason: promptReason };
    setDenied({
      itemId: withheldDoor.itemId,
      reason: promptReason,
      slot: withheldMainDoor ? 'main' : 'compare',
    });
    if (spendable && withheldOffer.target) {
      promptLockedAccess({
        reason: 'token',
        feature: `“${withheldDoor.title}”`,
        source: 'memory-rooms-door',
        token: withheldOffer.target,
        onUnlocked: () => {
          const next: MemoryRoomsHashTarget = withheldMainDoor
            ? { ...targetRef.current, problemId: withheldDoor.itemId }
            : { ...targetRef.current, compareId: withheldDoor.itemId };
          setTarget(next);
          writeMemoryRoomsHash(next, { replace: true });
        },
      });
      return;
    }
    premiumUpgrade?.open({
      source: 'feature:memory_rooms',
      planId: 'pro',
      eyebrow: 'Pro plan',
      title: `“${withheldDoor.title}” is not open yet`,
      // Memory Rooms are free (migration 464) and tokens are retired
      // (migration 270): only an operator paywall withholds a door now, so the
      // pitch names what Pro adds rather than a balance or "all rooms".
      lede: 'Pro opens this room with its problem, adds hosted runs and verified submissions, and saves your learning to your account on every device.',
      featureLabel: 'Memory House',
      intent:
        withheldMainDoor || !door
          ? { kind: 'open-memory-room', itemId: withheldDoor.itemId }
          : {
              kind: 'compare-memory-room',
              itemId: door.itemId,
              compareItemId: withheldDoor.itemId,
              view: target.view,
            },
    });
  }, [
    withheldDoor,
    withheldMainDoor,
    door,
    target.view,
    accessResolved,
    awaitingDoor,
    awaitingCompare,
    verdictFor,
    premiumUpgrade,
    promptLockedAccess,
    releaseSignInHold,
    withheldOffer.ask,
    withheldOffer.signedIn,
    withheldOffer.target,
    withheldOffer.walletKnown,
    withheldOffer.walletPending,
  ]);

  const rawCompareDoor = target.compareId ? (walk.door(target.compareId) ?? null) : null;
  const compareDoor = rawCompareDoor?.itemId === door?.itemId ? null : rawCompareDoor;

  useEffect(() => {
    if (foyer || !door || awaitingCompare) return;
    if (
      catalogSource !== 'api' &&
      target.problemId &&
      !house.door(target.problemId) &&
      hasMemoryRoomSpecIdentity(target.problemId)
    )
      return;
    // The same for the room held beside it: a comparison link to a room only
    // the full catalog carries must survive the offline catalog's first paint,
    // or a reload quietly drops the comparison.
    if (
      catalogSource !== 'api' &&
      target.compareId &&
      !house.door(target.compareId) &&
      hasMemoryRoomSpecIdentity(target.compareId)
    )
      return;
    // A problem page names its own room: while that room is withheld, the
    // stand-in walk must not rewrite the page to another problem's path.
    if (withheldMainDoor && memoryRoomsUrlIsHosted()) return;
    if (
      withheldDoor &&
      (!accessResolved ||
        (withheldOffer.signedIn && (withheldOffer.walletPending || !withheldOffer.walletKnown)) ||
        (denied?.reason === 'sign-in' && denied.itemId === withheldDoor.itemId) ||
        (promptedRef.current?.reason === 'sign-in' &&
          promptedRef.current.id === withheldDoor.itemId))
    ) {
      return;
    }
    if (target.problemId === door.itemId && (!target.compareId || compareDoor)) return;
    writeMemoryRoomsHash(
      {
        problemId: door.itemId,
        ...(compareDoor ? { compareId: compareDoor.itemId } : {}),
        ...(target.due ? { due: true } : {}),
        ...(target.scope ? { scope: target.scope } : {}),
        ...(target.roomId ? { roomId: target.roomId } : {}),
        view: target.view,
      },
      { replace: true },
    );
  }, [
    accessResolved,
    awaitingCompare,
    catalogSource,
    compareDoor,
    denied,
    door,
    withheldOffer.signedIn,
    withheldOffer.walletKnown,
    withheldOffer.walletPending,
    foyer,
    house,
    target.compareId,
    target.due,
    target.problemId,
    target.roomId,
    target.scope,
    target.view,
    withheldDoor,
    withheldMainDoor,
  ]);

  const go = useCallback(
    (next: Partial<MemoryRoomsHashTarget>, opts?: { replace?: boolean }) => {
      promptedRef.current = null;
      setDenied(null);
      dismissSignIn();
      const merged: MemoryRoomsHashTarget = {
        // While a linked room is still loading there is no door yet; the link
        // itself is the room, and an action taken meanwhile must keep it.
        problemId: door?.itemId ?? target.problemId,
        ...(target.compareId ? { compareId: target.compareId } : {}),
        ...(target.due ? { due: true } : {}),
        ...(target.scope ? { scope: target.scope } : {}),
        ...(target.roomId ? { roomId: target.roomId } : {}),
        view: target.view,
        ...next,
      };
      setTarget(merged);
      writeMemoryRoomsHash(merged, { replace: opts?.replace ?? false });
    },
    [
      dismissSignIn,
      door?.itemId,
      target.problemId,
      target.compareId,
      target.due,
      target.roomId,
      target.scope,
      target.view,
    ],
  );

  const setScope = useCallback(
    (next: WalkScope) => {
      if (walkScopesEqual(next, scope)) return;
      go(
        {
          ...(next.kind === 'none' ? { scope: undefined } : { scope: next }),
          compareId: undefined,
          roomId: undefined,
          view: 'room',
        },
        { replace: false },
      );
    },
    [go, scope],
  );

  const sweepSeed = door?.itemId;
  const sweepWalk = (pagerWalk === walk ? walk : { ...walk, ...pagerWalk }) as typeof walk;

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
      setPaletteOpen(true);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const openDoor = useCallback(
    (itemId: string) =>
      go({ problemId: itemId, compareId: undefined, roomId: undefined, view: 'room' }),
    [go],
  );

  useEffect(() => {
    if (!requestedRoomSlug || !isMemoryRoomsFoyerTarget(targetRef.current)) return;
    setTarget({ problemId: canonicalItemId(requestedRoomSlug), view: 'room' });
  }, [requestedRoomSlug]);

  const goHome = useCallback(() => {
    go(
      { problemId: undefined, compareId: undefined, roomId: undefined, due: undefined, scope: undefined, view: 'room' },
      { replace: false },
    );
    onGoFoyer?.();
  }, [go, onGoFoyer]);

  const onPlanChange = useCallback(
    (itemIds: readonly string[] | null) => {
      const first = itemIds?.[0];
      if (first) openDoor(first);
    },
    [openDoor],
  );

  useEffect(() => {
    if (!denied) return;
    const opened = walk.door(denied.itemId);
    if (!opened) return;
    const { slot } = denied;
    setDenied(null);
    dismissSignIn();
    const alreadyTargeted =
      walk.door(target.problemId)?.itemId === opened.itemId ||
      walk.door(target.compareId)?.itemId === opened.itemId;
    if (alreadyTargeted) return;
    if (slot === 'compare') {
      go({ compareId: opened.itemId }, { replace: true });
    } else {
      go({ problemId: opened.itemId, compareId: undefined, roomId: undefined }, { replace: true });
    }
  }, [denied, dismissSignIn, go, target.compareId, target.problemId, walk]);

  const stepDoor = useCallback(
    (delta: number) => {
      const next = pagerWalk.step(door?.itemId, delta);
      if (!next) return;
      go({ problemId: next.itemId, compareId: undefined, roomId: undefined }, { replace: true });
    },
    [door?.itemId, go, pagerWalk],
  );

  useEffect(() => {
    if (!door || walk.settling) return;
    const canPrefetch = (
      candidate: MemoryRoomDoor | null | undefined,
    ): candidate is MemoryRoomDoor => {
      if (!candidate || candidate.localPreviewOnly || candidate.previewImageUrl) return false;
      if (import.meta.env.DEV && import.meta.env.MODE !== 'test') {
        const verdict = verdictFor(candidate.itemId);
        if (!everyRoom && (verdict.locked || verdict.reason !== undefined)) return false;
      }
      return true;
    };
    const next = pagerWalk.step(door.itemId, 1);
    const previous = pagerWalk.step(door.itemId, -1);
    if (canPrefetch(next)) void pullMemoryRoom(next.itemId);
    if (canPrefetch(previous)) void pullMemoryRoom(previous.itemId);
  }, [door, everyRoom, pagerWalk, verdictFor, walk.settling]);

  const doorIsDue = door ? dueQueue.dueIds.has(door.itemId) : false;
  const dueSeenRef = useRef<{ itemId: string; due: boolean } | null>(null);
  useEffect(() => {
    const seen = dueSeenRef.current;
    dueSeenRef.current = door ? { itemId: door.itemId, due: doorIsDue } : null;
    if (!dueMode || !door || !seen) return;
    if (seen.itemId !== door.itemId || !seen.due || doorIsDue) return;
    const next = dueQueue.nextDueAfter(door.itemId);
    if (next)
      go({ problemId: next.itemId, compareId: undefined, roomId: undefined }, { replace: true });
    else go({ due: undefined }, { replace: true });
  }, [door, doorIsDue, dueMode, dueQueue, go]);

  const toggleDue = useCallback(() => {
    if (dueMode) {
      go({ due: undefined }, { replace: false });
      return;
    }
    const next =
      door && dueQueue.dueIds.has(door.itemId) ? door : dueQueue.nextDueAfter(door?.itemId);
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
  }, [door, dueMode, dueQueue, go]);

  useEffect(() => {
    if (door) writeLastDoor(door.itemId, savePersonalization);
  }, [door, savePersonalization]);

  const effectiveView =
    target.view === 'code' && !compareDoor && withheldCompareDoor ? 'room' : target.view;

  const comparisonOpen = effectiveView === 'code' || Boolean(compareDoor);
  const arrowWalk = useRef({ stepDoor, comparisonOpen, armed: Boolean(door) });
  arrowWalk.current = { stepDoor, comparisonOpen, armed: Boolean(door) };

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

  const lastDoorId = readLastDoor(savePersonalization);
  // Continue is only honest when that door is still on this walk. A withheld
  // last visit must not become a CTA or a "Continue {title}" sentence.
  const lastDoor = lastDoorId ? walk.door(lastDoorId) : undefined;
  /** The house is real and none of it is this viewer's. */
  const guest = walk.doors.length === 0 && walk.withheld > 0;
  const anonymous = Boolean(auth?.isAnonymous);

  return {
    walk,
    house,
    dueQueue,
    door,
    withheldPageTitle: memoryRoomsUrlIsHosted() ? withheldMainDoor?.title : undefined,
    compareDoor,
    pagerWalk,
    dueMode,
    reviewing: pagerWalk === dueQueue.walk,
    planning: planWalk !== null && pagerWalk === planWalk,
    practicing: practiceWalk !== null && pagerWalk === practiceWalk,
    practiceTitle:
      pagerSession?.source === 'practice' ? (pagerSession.filterDescription ?? '') : '',
    plan,
    foyer,
    awaitingDoor,
    guest,
    anonymous,
    empty: house.doors.length === 0 && walk.doors.length === 0,
    lastDoor,
    scope,
    scopedWalk,
    scopeDoors,
    view: effectiveView,
    roomId: target.roomId ?? null,
    sidePanel,
    setSidePanel,
    paletteOpen,
    setPaletteOpen,
    sweepOpen,
    setSweepOpen,
    sweepWalk,
    sweepSeed,
    go,
    goHome,
    stepDoor,
    openDoor,
    setScope,
    toggleDue,
    onPlanChange,
  };
}
