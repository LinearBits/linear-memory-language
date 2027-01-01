import { useCallback, useEffect, useMemo, useRef } from 'react';
import { isEditableTarget } from '@/lib/utils/keyboard';
import {
  CLOSE_MEMORY_ROOM_EVENT,
  REOPEN_MEMORY_ROOM_EVENT,
} from '@/lib/navigation/memoryRoomRequest';
import {
  closeOverlay,
  openOverlay,
  updateOverlay,
  useOverlayClaim,
  useOverlayParam,
} from '@/lib/navigation/overlayRoute';
import { canonicalItemId } from '@/lib/content/itemAliases';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import {
  type StudioPagerDirection,
  useMemoryRoomChoices,
  useOptionalPremiumUpgrade,
  useOptionalWorkspaceNavigation,
  usePersonalizationAccess,
  useProblemPagerNavigation,
  useTokens,
} from '@/shell/memoryLanguageHostSeam';
import { openAuthDialog } from '@/platform/session/authDialogStore';
import { BrainIcon, CoinsIcon, LockIcon } from 'lucide-react';
import {
  hasMemoryRoomSpecIdentity,
  hasPublishedSceneBookMemoryRooms,
} from '@/shell/memoryLanguageContentSeam';
import {
  depthSceneOf,
  MemoryRoomDialogShell,
  MemoryRoomPreview,
  problemMemoryRoomsForPayload,
  problemMemoryRoomsFromPublicArt,
  resolveEntitledProblemMemoryRoom,
  useDepthRooms,
  useMemoryRoomPreview,
} from '@/shell/memoryLanguageRoomSeam';
import { useMemoryRoomOverlayVersion } from '@/lib/memory/memoryRoomOverlayStore';
import { useMemoryRoomPayload } from './useMemoryRoomPayload';
import { useFeatureFlag } from '@/platform/config/useSiteConfigFeatures';
import { ensureMemoryRoomMirrorsLoaded } from '@/shell/config/loadMemoryRoomOverrides';
import { useOptionalEntitlements } from '@linearbits/shared/billing/EntitlementsProvider';
import { planPayloadUnread } from '@linearbits/shared/billing/helpers';
import {
  DEPTH_ROOMS,
  PREMIUM_CONTENT,
  PROBLEM_SCENES,
  tokenCount,
  useCatalogItemAccess,
  usePremiumFeature,
  useUnlockPrompt,
} from '@/shell/memoryLanguageAccessSeam';
import { ProblemMemoryRoomViewer } from './ProblemMemoryRoomViewer';
import { localWoodenRodRoom } from './localWoodenRodRoom';
import { DepthRoomLockChip } from './DepthRoomLockChip';
import { MemoryRoomDoorGlyph, UnpaintedFrameGlyph } from './MemoryRoomArt';
import { clearMemoryRoomCache } from '@/platform/api/memoryRoomsApi';
import './problem-memory-room-button.css';

/**
 * The memory-room chip for a problem this viewer cannot open: same brain, same
 * place, with the ask instead of the dialog — a coin when a token opens it, a
 * lock when nothing the viewer holds does.
 *
 * It draws nothing from the room — no name, no painting, no anchor — because
 * the room was never fetched. What it says is that this problem HAS one, which
 * the catalog already publishes.
 */
function LockedMemoryRoomChip({
  label,
  className,
}: Readonly<{ label: string; className?: string }>) {
  const { ask, offer, planLabel, prompt, reloadWallet } = useUnlockPrompt();
  const tokens = useTokens();
  const entitlements = useOptionalEntitlements();
  const planStillUnread = planPayloadUnread(entitlements) && offer.signedIn;
  const planUnread = entitlements?.meError === true && offer.signedIn;
  // A failed token read is not an empty allowance. A plan that has not arrived
  // is not a price either: the room comes with the problem, and the problem's
  // plan may already be paid.
  const balanceUnread = tokens.signedIn && tokens.errored && !offer.unlimited && !planUnread;
  const title = planStillUnread
    ? `${label} has a memory room — checking your plan`
    : planUnread
      ? `${label} has a memory room — we could not confirm your plan`
      : ask === 'sign-in'
        ? `${label} has a memory room — sign in free to walk it`
        : balanceUnread
          ? `${label} has a memory room — your token balance could not be read`
          : ask === 'token' && offer.cost !== null
            ? // The room is not its own purchase: one problem_unlock covers the whole
              // problem and the room comes with it, so the chip prices the problem.
              `${label} has a memory room — ${tokenCount(offer.cost)} opens this problem, its room with it — ${offer.balance} left`
            : offer.balance > 0 && typeof offer.cost === 'number' && offer.cost > offer.balance
              ? `${label} has a memory room — ${tokenCount(offer.balance)} left cannot cover it. ${tokenCount(offer.cost)} open this problem, and ${planLabel} opens it`
              : typeof offer.cost === 'number' && offer.cost > 1
                ? `${label} has a memory room — ${tokenCount(offer.cost)} open this problem, and ${planLabel} opens it`
                : `${label} has a memory room — ${planLabel} opens it`;
  return (
    <button
      tabIndex={0}
      type="button"
      className={[
        'problem-memory-room-button',
        'problem-memory-room-button--locked',
        'nb-chip',
        'nb-chip--orange',
        'nb-chip--button',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-memory-room-locked=""
      data-ask={ask}
      aria-label={title}
      title={title}
      // Unanchored access dialog — same as the Game Dojo chip.
      onClick={() => {
        if (planStillUnread) return;
        if (planUnread) {
          void entitlements?.refresh?.();
          return;
        }
        if (balanceUnread) {
          void reloadWallet();
          return;
        }
        prompt({
          source: 'locked-memory-room',
          featureLabel: 'the memory room',
        });
      }}
    >
      <BrainIcon className="problem-memory-room-button__brain" aria-hidden="true" />
      {ask === 'token' && !planStillUnread && !planUnread ? (
        <CoinsIcon className="problem-memory-room-button__lock" aria-hidden="true" />
      ) : (
        <LockIcon className="problem-memory-room-button__lock" aria-hidden="true" />
      )}
    </button>
  );
}

export function ProblemMemoryRoomButton({
  itemId,
  label,
  pluginId,
  courseId,
  difficulty,
  tags,
  className,
}: Readonly<{
  itemId: string;
  label: string;
  pluginId?: string | undefined;
  courseId?: string | undefined;
  difficulty?: string | undefined;
  tags?: readonly string[] | undefined;
  className?: string;
}>) {
  const runtime = useAppRuntime();
  const roomsEnabled = useFeatureFlag('memory_rooms');
  // A memory room is the picture of a PROBLEM, so it follows that problem's
  // access — the same rule /learn/memory-rooms walks by and the one the server
  // applies on `GET /api/learn/memory-rooms/:id`. `problem_scenes` alone is
  // not the key: every plan holds it (migration 270), while a Pro-library
  // problem (migration 306) keeps its room, like its Run and solutions, for
  // premium_content holders. The item verdict already folds both in, and a
  // readable preview answers `locked`, so the room stays shut on it.
  const itemAccess = useCatalogItemAccess(itemId);
  const publishedAllowed = roomsEnabled && itemAccess.state === 'open';
  const hasPublishedSpec = hasMemoryRoomSpecIdentity(
    canonicalItemId(itemId),
    pluginId ? canonicalItemId(pluginId) : undefined,
  );
  useEffect(() => {
    if (publishedAllowed && import.meta.env.MODE !== 'test') ensureMemoryRoomMirrorsLoaded();
  }, [publishedAllowed]);
  const navigation = useOptionalWorkspaceNavigation();
  const premiumUpgrade = useOptionalPremiumUpgrade();
  const identity = useMemo(
    () => ({ itemId, label, pluginId, courseId }),
    [courseId, itemId, label, pluginId],
  );
  // The depth rooms carry Pro specs, so this button, mounted on every problem
  // page, asks for them by the walk's rule: only for a viewer who opens every
  // room and holds Depth Rooms (the API checks the same), or in a local authoring build. A plan that
  // lapses mid-visit drops rooms already loaded, as the walk does.
  const { allowed: scenesAllowed } = usePremiumFeature(PROBLEM_SCENES);
  const { allowed: libraryAllowed } = usePremiumFeature(PREMIUM_CONTENT);
  const { allowed: depthAllowed } = usePremiumFeature(DEPTH_ROOMS);
  const loadsDepthRooms = (scenesAllowed && libraryAllowed && depthAllowed) || import.meta.env.DEV;
  const depth = useDepthRooms(itemId, pluginId, label, loadsDepthRooms);
  const localAuthorPreview = depth.primary;
  const localSecondPreview = depth.second;
  const hasPublishedReplacement = hasPublishedSceneBookMemoryRooms([itemId, pluginId]);
  const localPreviewAllowed =
    import.meta.env.DEV &&
    !hasPublishedReplacement &&
    Boolean(localAuthorPreview || localSecondPreview);
  const roomAllowed = publishedAllowed || localPreviewAllowed;
  const roomPayload = useMemoryRoomPayload(itemId, pluginId, publishedAllowed && hasPublishedSpec);
  const overlays = useMemoryRoomOverlayVersion();
  const rooms = useMemo(() => {
    void overlays;
    const published = !publishedAllowed
      ? []
      : roomPayload.payload
        ? problemMemoryRoomsForPayload(roomPayload.payload, identity)
        : problemMemoryRoomsFromPublicArt(identity);
    if (hasPublishedReplacement) return published;
    const preview = publishedAllowed ? localWoodenRodRoom(itemId, label) : null;
    if (localAuthorPreview || localSecondPreview)
      return [
        ...published,
        ...(localAuthorPreview ? [localAuthorPreview] : []),
        ...(localSecondPreview ? [localSecondPreview] : []),
      ];
    if (preview) return [...published, preview];
    // Keep the chip from published plates while the payload loads, when the
    // rooms API is down, and after an override mirror lands — an empty list
    // here hides the chip, which looks like "this problem has no room".
    return published;
  }, [
    identity,
    hasPublishedReplacement,
    itemId,
    label,
    localAuthorPreview,
    localSecondPreview,
    overlays,
    publishedAllowed,
    roomPayload.payload,
  ]);
  const [choices] = useMemoryRoomChoices();
  const { canMark } = usePersonalizationAccess();
  const { navigate: navigateProblem } = useProblemPagerNavigation();
  // `?memroom={itemId}`: a refresh reopens the room, Back closes it, and paging
  // the studio under it carries the room to the next problem — through one
  // with no room, too, so the next painted one opens again.
  const claimed = useOverlayClaim('memroom', itemId, { follow: true });
  // The arrows only look around (`&plate=`); the saved pick moves when the
  // learner says so (the plate's "Set as my room").
  const plateParam = useOverlayParam('plate');
  const viewedRoomId = claimed ? plateParam : null;
  const selectedRoom =
    (viewedRoomId ? rooms.find((option) => option.id === viewedRoomId) : undefined) ??
    resolveEntitledProblemMemoryRoom(rooms, canMark ? choices[canonicalItemId(itemId)] : undefined);
  const selectedLocalPreview =
    selectedRoom &&
    [localAuthorPreview, localSecondPreview].some((option) => option?.id === selectedRoom.id);
  const room =
    !viewedRoomId && !roomPayload.payload && !roomPayload.loading && localPreviewAllowed
      ? selectedLocalPreview
        ? selectedRoom
        : (localAuthorPreview ?? localSecondPreview ?? selectedRoom)
      : selectedRoom;
  const localPreviewOpenable = depthSceneOf(room) !== null;
  const canOpenDialog = roomAllowed && Boolean(roomPayload.payload || localPreviewOpenable);
  const open = claimed && canOpenDialog;
  const navigateProblemRef = useRef(navigateProblem);
  navigateProblemRef.current = navigateProblem;

  const preview = useMemoryRoomPreview();

  const roomIndex = room ? rooms.findIndex((option) => option.id === room.id) : -1;
  const stepRoom = useCallback(
    (delta: number) => {
      if (rooms.length < 2 || !room) return;
      const index = rooms.findIndex((option) => option.id === room.id);
      const next = rooms[(index + delta + rooms.length) % rooms.length]!;
      updateOverlay({ plate: next.id });
    },
    [room, rooms],
  );

  const close = useCallback(() => {
    preview.suppressNextFocus();
    closeOverlay('memroom');
  }, [preview]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onReopen = (event: Event) => {
      const detail = (event as CustomEvent<{ itemId?: string }>).detail;
      if (detail?.itemId !== itemId || rooms.length === 0 || open) return;
      if (canOpenDialog) {
        openOverlay('memroom', itemId);
        return;
      }
      navigation?.enterMemoryRooms(itemId);
    };
    window.addEventListener(REOPEN_MEMORY_ROOM_EVENT, onReopen);
    return () => window.removeEventListener(REOPEN_MEMORY_ROOM_EVENT, onReopen);
  }, [canOpenDialog, itemId, navigation, open, rooms.length]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onCloseRequest = (event: Event) => {
      const requestedItemId = (event as CustomEvent<{ itemId?: string }>).detail?.itemId;
      if (requestedItemId && requestedItemId !== itemId) return;
      close();
    };
    window.addEventListener(CLOSE_MEMORY_ROOM_EVENT, onCloseRequest);
    return () => window.removeEventListener(CLOSE_MEMORY_ROOM_EVENT, onCloseRequest);
  }, [close, itemId]);

  useEffect(() => {
    if (!claimed || typeof document === 'undefined') return;
    const onKey = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return;
      }
      if (isEditableTarget(event.target) || event.isComposing) return;
      if (
        event.target instanceof Element &&
        event.target.closest(
          '[role="slider"], [role="tablist"], [role="radiogroup"], [role="listbox"], [role="menu"], [role="spinbutton"]',
        )
      ) {
        return;
      }
      // A dialog stacked above this room (the City Decoder quiz, a billing
      // sheet) owns the keyboard — judged from the DOM, not from focus, the
      // same way the study provider yields. Paging the problem under a
      // foreign modal would tear the whole stack down mid-use.
      const foreignModal = [...document.querySelectorAll('[aria-modal="true"]')].some(
        (modal) =>
          !modal.matches('[data-memory-room-dialog-shell]') &&
          !modal.querySelector('[data-memory-room-dialog-shell]') &&
          !modal.closest('[data-memory-room-dialog-shell]'),
      );
      if (foreignModal) return;
      const direction: StudioPagerDirection = event.key === 'ArrowLeft' ? 'prev' : 'next';
      if (navigateProblemRef.current(direction)) event.preventDefault();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [claimed]);

  /**
   * A withheld room is SHOWN as withheld rather than hidden.
   *
   * The chip used to vanish, which meant a visitor on a locked problem had no
   * way to learn the memory room existed — the read tier's whole premise is
   * that you can see where the value is and cannot take it. The room's own
   * payload is still never fetched (`roomAllowed` remains the fetch gate), so
   * nothing withheld reaches the browser; `hasMemoryRoomSpecIdentity` is a
   * prose-free id set, which is what lets this promise a room without one.
   */
  if (!roomsEnabled && !localPreviewAllowed) return null;
  if (!roomAllowed) {
    // Only once the verdict has actually landed on `locked`. While it is still
    // resolving nothing is drawn: flashing a lock at a subscriber whose billing
    // snapshot has not arrived is the one failure mode worse than a late chip.
    if (itemAccess.state !== 'locked') return null;
    if (!hasPublishedSpec) return null;
    return <LockedMemoryRoomChip label={label} {...(className ? { className } : {})} />;
  }
  if (!room) return null;

  return (
    <>
      <button
        type="button"
        className={[
          'problem-memory-room-button',
          'nb-chip',
          'nb-chip--orange',
          'nb-chip--button',
          'memory-room-preview-anchor',
          open ? 'nb-chip--on' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        aria-label={`Open memory room for ${label}`}
        aria-haspopup={canOpenDialog ? 'dialog' : undefined}
        aria-expanded={canOpenDialog ? open : undefined}
        title={`Open memory room for ${label}`}
        tabIndex={0}
        {...preview.triggerProps}
        onClick={() => {
          preview.dismiss();
          if (canOpenDialog) {
            openOverlay('memroom', itemId);
            return;
          }
          navigation?.enterMemoryRooms(itemId);
        }}
      >
        <BrainIcon className="problem-memory-room-button__brain" aria-hidden="true" />
        <MemoryRoomPreview
          visible={preview.visible && !open}
          scene={{
            id: room.id,
            title: label,
            sceneName: room.name,
            room:
              room.kind === 'problem'
                ? 'Problem room'
                : room.kind === 'structure'
                  ? 'Structure room'
                  : 'Technique room',
            anchor: room.variant || 'Memory room',
            imageSrc: room.imageUrl,
          }}
        />
      </button>
      <DepthRoomLockChip itemId={itemId} pluginId={pluginId} label={label} />
      {claimed && roomAllowed && !canOpenDialog ? (
        // The frame opens on the click (and on a refreshed `?memroom=`); the
        // room fills it when the payload lands. A failed read says so and
        // offers a retry instead of leaving the key in the URL with no dialog.
        <MemoryRoomDialogShell
          open
          onClose={close}
          variant="dialog"
          mode="modal"
          ariaLabel={`${label} memory room`}
          closeLabel="Close memory room"
          header={<h2 className="problem-memory-room__pending-title">{label}</h2>}
        >
          {roomPayload.loading ? (
            <div className="problem-memory-room__pending" role="status" aria-live="polite">
              <MemoryRoomDoorGlyph className="problem-memory-room__pending-glyph" />
              <p>Opening the room…</p>
            </div>
          ) : (
            <div className="problem-memory-room__pending" role="alert">
              <UnpaintedFrameGlyph className="problem-memory-room__pending-glyph" />
              <p>
                {roomPayload.status === 401
                  ? 'Sign in to walk this room.'
                  : roomPayload.status === 402
                    ? 'This room is part of Pro.'
                    : 'The room could not be loaded right now.'}
              </p>
              {roomPayload.status === 401 ? (
                <button
                  tabIndex={0}
                  type="button"
                  className="problem-memory-room__pending-primary"
                  onClick={() => openAuthDialog({ source: 'memory-room-dialog' })}
                >
                  Sign in
                </button>
              ) : roomPayload.status === 402 ? (
                premiumUpgrade ? (
                  <button
                    tabIndex={0}
                    type="button"
                    className="problem-memory-room__pending-primary"
                    onClick={() =>
                      premiumUpgrade.open({
                        source: 'memory-room-dialog',
                        planId: 'pro',
                        featureLabel: 'Memory Rooms',
                        title: 'Walk this room with Pro',
                        lede: 'Upgrade to Pro to unlock this problem and its memory room.',
                      })
                    }
                  >
                    Upgrade to Pro
                  </button>
                ) : null
              ) : (
                <button tabIndex={0} type="button" onClick={() => clearMemoryRoomCache(runtime)}>
                  Try again
                </button>
              )}
            </div>
          )}
        </MemoryRoomDialogShell>
      ) : null}
      {canOpenDialog ? (
        <ProblemMemoryRoomViewer
          open={open}
          onClose={close}
          room={room}
          rooms={rooms}
          roomIndex={roomIndex}
          roomCount={rooms.length}
          itemId={itemId}
          label={label}
          payload={roomPayload.payload}
          onStepRoom={stepRoom}
          {...(pluginId ? { pluginId } : {})}
          {...(courseId ? { courseId } : {})}
          {...(difficulty ? { difficulty } : {})}
          {...(tags ? { tags } : {})}
        />
      ) : null}
    </>
  );
}
