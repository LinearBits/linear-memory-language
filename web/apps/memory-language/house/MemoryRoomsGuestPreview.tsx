/**
 * The house as a viewer with no open door sees it.
 *
 * A guest used to land on "No rooms open to you yet" and a link off the page:
 * the one surface whose whole argument is the paintings showed none of them.
 * The rooms are the pitch, so this walks the free-with-signup set instead —
 * the same doors `useEntitledMemoryRoomWalk` already collected. Rooms a free
 * account cannot reach never enter that list, even when their CDN files exist.
 * The paintings are the argument for creating an account, not a public gallery
 * of the house.
 *
 * What the account buys is deliberately NOT here: the numbered dots, the
 * decoded sentence, the code beside the plate and recall grading all live in
 * the room spec, which only the entitled house fetches (`pullMemoryRoom`, which
 * the server re-checks per room). This preview asks the API for nothing — it
 * reads the published manifest, so it is honest by construction rather than by
 * redaction.
 *
 * It keeps its own index rather than writing the hash: a withheld door in the
 * URL raises the access dialog by design, and a preview that stepped through
 * the hash would raise that dialog on every arrow press.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CoinsIcon,
  CrownIcon,
  ImageOffIcon,
  LogInIcon,
} from 'lucide-react';
import { useMemoryRoomOverlayVersion } from '@/lib/memory/memoryRoomOverlayStore';
import { ContentMark } from '@/components/shared/ContentMark';
import { memoryRoomPlateSrcAttrs } from '@/lib/memory/memoryRoomPlate';
import { isEditableTarget } from '@/lib/utils/keyboard';
import { openAuthDialog } from '@/platform/session/authDialogStore';
import { useOptionalEntitlements } from '@linearbits/shared/billing/EntitlementsProvider';
import { planPayloadUnread } from '@linearbits/shared/billing/helpers';
import { useOptionalPremiumUpgrade } from '@/store/billing/premiumUpgradeContext';
import { useStaffAccess } from '@/store/billing/staffAccess';
import { useTokenPriceSheet } from '@/hooks/tokenPriceSheet';
import {
  liveMeterLine,
  nextAllowanceOn,
  tokenCount,
  useUnlockOffer,
} from '@/surfaces/learning/learn/premium/unlockOutcome';
import { useLockedAccessPrompt } from '@/surfaces/learning/learn/premium/useLockedAccessPrompt';
import {
  TOKEN_ACTION_PROBLEM_UNLOCK,
  TOKEN_TARGET_PROBLEM,
} from '@/surfaces/learning/learn/tokens/tokenActions';
import { useProblemTokenAccess } from '@/surfaces/learning/learn/tokens/useProblemTokenAccess';
import { useOptionalWorkspaceNavigation } from '@/store/workspace';
import { MemoryRoomsCaption } from './MemoryRoomsCaption';
import { problemMemoryRoomsFromPublicArt } from '@/surfaces/learning/learn/memory-room/entitledProblemMemoryRooms';
import type { MemoryRoomWalkLimit } from './useEntitledMemoryRoomWalk';
import {
  isMemoryRoomDoorVisible,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

export function MemoryRoomsGuestPreview({
  doors: sourceDoors,
  total,
  freeAccountRooms,
  limit,
  captionHeadingLevel = 1,
}: Readonly<{
  /** Free-with-signup doors, already narrowed by the entitled walk. */
  doors: readonly MemoryRoomDoor[];
  total: number;
  freeAccountRooms: number;
  limit: MemoryRoomWalkLimit;
  /** Foyer already owns the page h1; embed as h3 there. */
  captionHeadingLevel?: 1 | 3;
}>) {
  const premiumUpgrade = useOptionalPremiumUpgrade();
  const staff = useStaffAccess();
  const navigation = useOptionalWorkspaceNavigation();
  const { promptLockedAccess, planLabel, reloadWallet } = useLockedAccessPrompt();
  const entitlements = useOptionalEntitlements();
  const { targetIdFor } = useProblemTokenAccess();
  // Prices come only from the server; migration 270 retired them, so the
  // copy below names a token only when the server prices a problem again.
  const priceSheet = useTokenPriceSheet();
  const roomPrice = liveMeterLine(
    priceSheet,
    TOKEN_ACTION_PROBLEM_UNLOCK,
    0,
    '',
    (cost) => `${tokenCount(cost)} ${cost === 1 ? 'opens' : 'open'} the problem and its room`,
    '',
  );
  const roomWithProblem = liveMeterLine(
    priceSheet,
    TOKEN_ACTION_PROBLEM_UNLOCK,
    1,
    '1 token opens the problem and its room',
    (cost) => `${tokenCount(cost)} open the problem and its room`,
    'a problem and its room are not counted on your plan',
  );
  const [at, setAt] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const overlays = useMemoryRoomOverlayVersion();

  // The walk already withheld the rooms this viewer cannot reach. Drop a door
  // with no learner-visible plate so the arrows never land on a blank frame.
  const doors = useMemo(() => {
    void overlays;
    return sourceDoors.filter(isMemoryRoomDoorVisible);
  }, [overlays, sourceDoors]);

  const atClamped = doors.length ? ((at % doors.length) + doors.length) % doors.length : 0;
  const door = doors[atClamped];
  const room = useMemo(() => {
    void overlays;
    if (!door) return undefined;
    if (door.previewImageUrl) return { imageUrl: door.previewImageUrl };
    return problemMemoryRoomsFromPublicArt({
      itemId: door.itemId,
      label: door.title,
      pluginId: door.pluginId,
      courseId: door.courseId,
    })[0];
  }, [door, overlays]);

  const step = useCallback(
    (delta: number) => {
      setAt((index) => (index + delta + doors.length) % (doors.length || 1));
    },
    [doors.length],
  );

  useEffect(() => {
    if (!doors.length) return;
    setAt((index) => ((index % doors.length) + doors.length) % doors.length);
  }, [doors.length]);

  // Overlay filtering can swap the visible door without `step()` — a failed
  // load must not stick onto the next plate.
  useEffect(() => {
    setImageFailed(false);
  }, [door?.itemId, room?.imageUrl]);

  // Arrows walk the preview the way they walk the real house. The page's own
  // document handler is still mounted and steps an EMPTY walk — a silent
  // no-op — so this one deliberately ignores `defaultPrevented`, which that
  // handler sets before returning.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (isEditableTarget(event.target) || event.isComposing) return;
      // The sign-in panel this page opens is a dialog of its own: while the
      // learner is in it, the arrows are its.
      if (
        event.target instanceof Element &&
        event.target.closest(
          '[role="dialog"], [aria-modal="true"], [role="tablist"], [role="listbox"]',
        )
      ) {
        return;
      }
      // Focus can rest on <body> while that dialog is up (a click on its copy
      // blurs the field), so the open modal is read from the DOM as well.
      if (document.querySelector('[aria-modal="true"]')) return;
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [step]);

  // A room is the picture of a PROBLEM, so the spend that opens it is that
  // problem's `problem_unlock` — not a second purchase for the room. The
  // walk's `limit` still says how short the walk is, but it cannot say what to
  // OFFER: a signed-in learner holding an allowance is not pitched a plan.
  const tokenTargetId = door ? targetIdFor(door.itemId) : null;
  const offer = useUnlockOffer(
    tokenTargetId
      ? {
          action: TOKEN_ACTION_PROBLEM_UNLOCK,
          targetKind: TOKEN_TARGET_PROBLEM,
          targetId: tokenTargetId,
        }
      : null,
  );
  const ask = offer.ask;
  const signIn = ask === 'sign-in';
  const spendable = ask === 'token' && offer.cost !== null && offer.target;
  const nextAllowance = nextAllowanceOn(offer.periodEnd);
  // `limit` says whether the ACCOUNT alone widens the walk. A visitor whose
  // whole remainder is bought rather than granted still signs in first — the
  // ask is the same — but must not be promised rooms an account does not open.
  const accountOpensRooms = limit === 'sign-in' || freeAccountRooms > 0;
  const planUnread = entitlements?.meError === true && offer.signedIn;
  const planStillUnread = planPayloadUnread(entitlements) && offer.signedIn;
  const unlock = useCallback(() => {
    if (offer.ask === 'sign-in' || !offer.signedIn) {
      openAuthDialog({
        tab: 'signup',
        source: 'memory-rooms-preview',
      });
      return;
    }
    if (planStillUnread) return;
    if (planUnread) {
      void entitlements?.refresh?.();
      return;
    }
    if (offer.ask === 'token' && offer.target) {
      promptLockedAccess({
        reason: 'token',
        feature: 'this memory room',
        source: 'memory-rooms-preview',
        token: offer.target,
      });
      return;
    }
    if (staff) return;
    if (offer.walletPending) return;
    if (offer.walletKnown === false) {
      void reloadWallet();
      return;
    }
    if (premiumUpgrade) {
      premiumUpgrade.open({
        source: 'feature:memory_rooms',
        planId: 'pro',
        eyebrow: `${planLabel} plan`,
        title: 'Walk every memory room',
        lede: `A room comes with its problem — ${
          priceSheet.unlimited
            ? roomWithProblem
            : typeof offer.cost === 'number' && offer.cost > 1
              ? `${tokenCount(offer.cost)} open the problem and its room`
              : roomWithProblem
        }, and ${
          offer.balance > 0 && typeof offer.cost === 'number' && offer.cost > offer.balance
            ? `${tokenCount(offer.balance)} left cannot cover it`
            : 'your allowance is spent'
        }. ${planLabel} opens all ${total} — every plate, its decoded sentence, and the rooms it is easily confused with.`,
        featureLabel: 'Memory House',
      });
      return;
    }
    navigation?.enterPricing();
  }, [
    navigation,
    offer.ask,
    offer.balance,
    offer.cost,
    offer.signedIn,
    offer.target,
    offer.walletKnown,
    offer.walletPending,
    planLabel,
    premiumUpgrade,
    promptLockedAccess,
    entitlements,
    planUnread,
    planStillUnread,
    reloadWallet,
    roomWithProblem,
    priceSheet.unlimited,
    staff,
    total,
  ]);

  if (!door || !room) {
    const EmptyHeading = captionHeadingLevel === 3 ? 'h3' : 'h1';
    return (
      <div className="mroom-page__empty" role="status">
        <ImageOffIcon aria-hidden="true" />
        <EmptyHeading>No rooms open to you yet</EmptyHeading>
        <p>
          {signIn && accountOpensRooms
            ? `Explore ${freeAccountRooms} free-account room previews, then sign in free to walk them.`
            : planStillUnread
              ? 'Checking your plan. Nothing was charged.'
              : planUnread
                ? 'We could not confirm your plan just now. Nothing was charged.'
                : roomPrice
                  ? // Not a subscription wall: each remaining room comes with
                    // its problem, and a priced problem_unlock opens both.
                    `Each remaining room comes with its problem — ${roomPrice}.${
                      !signIn && nextAllowance ? ` Your next tokens land ${nextAllowance}.` : ''
                    }`
                  : signIn
                    ? 'Sign in free to walk these rooms.'
                    : 'Each remaining room opens with its problem.'}
        </p>
        <a className="mroom-page__limit-cta" href="/learn/problems">
          Explore public rooms
        </a>
      </div>
    );
  }

  return (
    <section className="mroom-preview" aria-label="Memory room previews">
      <header className="mroom-page__house-strip">
        <nav className="mroom-page__pager" aria-label="Walk the preview">
          <button tabIndex={0} type="button" onClick={() => step(-1)} aria-label="Previous room">
            <ChevronLeftIcon aria-hidden="true" />
          </button>
          <span className="mroom-preview__count">
            {atClamped + 1} / {doors.length}
          </span>
          <button tabIndex={0} type="button" onClick={() => step(1)} aria-label="Next room">
            <ChevronRightIcon aria-hidden="true" />
          </button>
        </nav>
        <p className="mroom-preview__eyebrow">Public preview</p>
      </header>

      <figure className="mroom-preview__frame">
        <div className="mroom-preview__plate lb-mark-host">
          {imageFailed ? (
            <p className="mroom-preview__missing">
              <ImageOffIcon aria-hidden="true" /> This painting could not be loaded.
            </p>
          ) : (
            <>
              <img
                src={room.imageUrl}
                alt={`Memory room for ${door.title}`}
                decoding="async"
                loading="lazy"
                {...(memoryRoomPlateSrcAttrs(room.imageUrl, '(max-width: 720px) 100vw, 640px') ??
                  {})}
                onError={() => setImageFailed(true)}
              />
              <ContentMark />
            </>
          )}
        </div>
        <figcaption>
          <MemoryRoomsCaption
            door={door}
            headingLevel={captionHeadingLevel}
            titleClassName="mroom-preview__title"
            detail={
              <p className="mroom-preview__address">
                Door {door.ordinal} of {total}
              </p>
            }
          />
        </figcaption>
      </figure>

      <p className="mroom-preview__note">
        Previews show the painting only.{' '}
        {signIn
          ? accountOpensRooms
            ? `A free account opens ${freeAccountRooms} of these rooms to walk`
            : roomPrice
              ? `Sign in free — ${roomPrice}`
              : 'Sign in free to walk these rooms'
          : planStillUnread
            ? 'Checking your plan'
            : planUnread
              ? 'We could not confirm your plan'
              : spendable && offer.cost !== null
                ? `${tokenCount(offer.cost)} opens this problem and the room with it`
                : offer.walletPending
                  ? 'Checking your tokens'
                  : offer.walletKnown === false
                    ? 'Your token balance could not be read just now'
                    : staff
                      ? `This account already opens all ${total} of these rooms`
                      : `${planLabel} opens all ${total} of these rooms to walk`}{' '}
        — with the numbered dots, the decoded sentence, the code beside the plate, and recall.
      </p>

      {staff && !signIn && !(spendable && offer.cost !== null) ? null : (
        <button
          tabIndex={0}
          type="button"
          className="mroom-page__limit-cta mroom-preview__cta"
          data-ask={ask}
          onClick={unlock}
        >
          {signIn ? (
            <>
              <LogInIcon aria-hidden="true" /> Sign in free
            </>
          ) : planStillUnread ? (
            <>Checking your plan…</>
          ) : planUnread ? (
            <>Check again</>
          ) : spendable && offer.cost !== null ? (
            <>
              <CoinsIcon aria-hidden="true" /> Open for {tokenCount(offer.cost)} · {offer.balance}{' '}
              left
            </>
          ) : offer.walletPending ? (
            <>Checking your tokens…</>
          ) : offer.walletKnown === false ? (
            <>Your token balance could not be read</>
          ) : (
            <>
              <CrownIcon aria-hidden="true" /> Go unlimited with {planLabel}
            </>
          )}
        </button>
      )}
    </section>
  );
}
