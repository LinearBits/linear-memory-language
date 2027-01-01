import { lazy, Suspense, useEffect, useMemo, type ComponentProps } from 'react';
import './memory-rooms-page.css';
import { MemoryRoomDoorGlyph, UnpaintedFrameGlyph } from '../rooms/MemoryRoomArt';
import { canonicalItemId } from '@/lib/content/itemAliases';
import { useAppHeader } from '@/shell/AppHeaderContext';
import { useDrillLog, useRecallLog } from '../rooms/house';
import { usePersonalizationAccess } from '@/shell/memoryLanguageHostSeam';
import { MemoryRoomsFoyer } from './foyer/MemoryRoomsFoyer';
import { usePaletteActions, type JumpPaletteAction } from './hud/paletteActions';
import { MemoryRoomsGuestPreview } from './MemoryRoomsGuestPreview';
import {
  clearSessionPlan,
  markSessionRoomDone,
  useSessionPlan,
  type SessionPlan,
} from './sessionPlan';
import { useMemoryRoomsPageState } from './useMemoryRoomsPageState';
import { NO_WALK_SCOPE } from './walkScope';

export { LAST_DOOR_KEY } from './lastDoor';

const JumpPalette = lazy(() =>
  import('./JumpPalette').then((module) => ({ default: module.JumpPalette })),
);
const BlitzSweep = lazy(() =>
  import('./BlitzSweep').then((module) => ({ default: module.BlitzSweep })),
);
const MemoryRoomsWorkspace = lazy(() =>
  import('./MemoryRoomsWorkspace').then((module) => ({ default: module.MemoryRoomsWorkspace })),
);

/**
 * The Memory House, open.
 *
 * State lives in the URL: a bare visit is the foyer; a door, a due walk, or a
 * scoped walk opens the study workspace. Every view is shareable and survives
 * a reload.
 */
export interface MemoryRoomsContentProps {
  readonly embedded?: boolean | undefined;
  readonly requestedRoomSlug?: string | undefined;
  readonly onGoFoyer?: (() => void) | undefined;
}

export function MemoryRoomsContent({
  embedded = false,
  requestedRoomSlug,
  onGoFoyer,
}: MemoryRoomsContentProps = {}) {
  const page = useMemoryRoomsPageState({ requestedRoomSlug, onGoFoyer });
  const plan = useSessionPlan();
  const { canSave: savePersonalization } = usePersonalizationAccess();

  const roomTitle = page.withheldPageTitle ?? page.door?.title;
  useAppHeader(
    embedded
      ? { title: '', enabled: false }
      : { title: roomTitle ? `Memory room · ${roomTitle}` : 'Memory House' },
  );

  // The house-wide `>` actions: each one is a control the HUD or the House
  // already shows, offered by name. The room console adds its own.
  const { dueMode, toggleDue, setScope, setSweepOpen } = page;
  const dueScheduled = page.dueQueue.scheduled;
  const dueCount = page.dueQueue.walk.doors.length;
  const blitzDisabled = page.pagerWalk.doors.length < 2;
  const scoped = page.scope.kind !== 'none';
  const pageActions = useMemo<readonly JumpPaletteAction[]>(() => {
    const actions: JumpPaletteAction[] = [];
    if (dueScheduled > 0) {
      actions.push({
        id: 'walk-due',
        label: dueMode ? 'Stop walking only the rooms due today' : 'Walk only rooms due today',
        group: 'House',
        disabled: !dueMode && dueCount === 0,
        run: toggleDue,
      });
    }
    if (scoped) {
      actions.push({
        id: 'walk-whole-house',
        label: 'Walk the whole house again',
        group: 'House',
        run: () => setScope(NO_WALK_SCOPE),
      });
    }
    actions.push({
      id: 'blitz-sweep',
      label: 'Blitz sweep',
      group: 'Practice',
      disabled: blitzDisabled,
      run: () => setSweepOpen(true),
    });
    return actions;
  }, [blitzDisabled, dueCount, dueMode, dueScheduled, scoped, setScope, setSweepOpen, toggleDue]);

  return (
    <>
      {page.empty ? (
        <NoRoomsYet />
      ) : page.door ? (
        <MemoryRoomsWorkspace
          door={page.door}
          compareDoor={page.compareDoor}
          walk={page.walk}
          pagerWalk={page.pagerWalk}
          dueMode={page.dueMode}
          reviewing={page.reviewing}
          planning={page.planning}
          practicing={page.practicing}
          practiceTitle={page.practiceTitle}
          dueQueue={page.dueQueue}
          onToggleDue={page.toggleDue}
          view={page.view}
          sidePanel={page.sidePanel}
          onSidePanel={page.setSidePanel}
          onStepDoor={page.stepDoor}
          platePin={page.roomId}
          onGo={page.go}
          house={page.house}
          scope={page.scope}
          onScope={page.setScope}
          scopedWalk={page.scopedWalk}
          scopeDoors={page.scopeDoors}
          onOpenPalette={() => page.setPaletteOpen(true)}
          onOpenSweep={() => page.setSweepOpen(true)}
          onPlanChange={page.onPlanChange}
          onGoHome={page.goHome}
          plan={plan}
          onEndPlan={() => clearSessionPlan(savePersonalization)}
          inlineStrip={embedded}
        />
      ) : page.foyer ? (
        <MemoryRoomsFoyer
          embedded={embedded}
          walk={page.walk}
          dueQueue={page.dueQueue}
          lastDoor={page.lastDoor}
          guest={page.guest}
          anonymous={page.anonymous}
          onOpenDoor={page.openDoor}
          onOpenPalette={() => page.setPaletteOpen(true)}
        />
      ) : page.awaitingDoor ? (
        <OpeningRoom />
      ) : page.guest ? (
        <MemoryRoomsGuestPreview
          doors={page.walk.freeAccountDoors}
          total={page.walk.total}
          freeAccountRooms={page.walk.freeAccountRooms}
          limit={page.walk.limit}
          captionHeadingLevel={embedded ? 2 : 1}
        />
      ) : (
        <NoRoomsYet />
      )}
      {page.paletteOpen ? (
        <Suspense
          fallback={
            <span className="sr-only" role="status">
              Loading palette…
            </span>
          }
        >
          <HouseJumpPalette
            pageActions={pageActions}
            onClose={() => page.setPaletteOpen(false)}
            walk={page.walk}
            house={page.house}
            onOpenDoor={page.openDoor}
            onCompareRoom={(itemId) => page.go({ compareId: itemId, view: 'room' })}
            onCompareCode={(itemId) => page.go({ compareId: itemId, view: 'code' })}
            onScope={page.setScope}
          />
        </Suspense>
      ) : null}
      {page.sweepOpen ? (
        <Suspense
          fallback={
            <span className="sr-only" role="status">
              Loading blitz sweep…
            </span>
          }
        >
          <BlitzSweep
            open
            onClose={() => page.setSweepOpen(false)}
            walk={page.sweepWalk}
            {...(page.sweepSeed ? { startAt: page.sweepSeed } : {})}
            onOpenRoom={page.openDoor}
          />
        </Suspense>
      ) : null}
      {plan && page.door ? <SessionPlanProgress plan={plan} itemId={page.door.itemId} /> : null}
    </>
  );
}

/**
 * The open palette, with the page's actions and then whatever the room console
 * has registered. The registry is read here, in a leaf that exists only while
 * the palette is open, so a console re-registering never re-renders the house.
 */
function HouseJumpPalette({
  pageActions,
  ...props
}: Readonly<
  Omit<ComponentProps<typeof JumpPalette>, 'open' | 'actions'> & {
    pageActions: readonly JumpPaletteAction[];
  }
>) {
  const registered = usePaletteActions();
  const actions = useMemo(() => [...pageActions, ...registered], [pageActions, registered]);
  return <JumpPalette open {...props} actions={actions} />;
}

/** A linked room whose door the house is still loading — never a stand-in room. */
function OpeningRoom() {
  return (
    <div className="mroom-page__empty" role="status" aria-busy="true">
      <MemoryRoomDoorGlyph className="mroom-page__empty-glyph" />
      <h2>Opening the room…</h2>
      <p>The house is still loading this door.</p>
    </div>
  );
}

function NoRoomsYet() {
  return (
    <div className="mroom-page__empty" role="status">
      <UnpaintedFrameGlyph className="mroom-page__empty-glyph" />
      <h2>No rooms yet</h2>
      <p>The catalog has not finished loading, or no problem in it has a room written.</p>
    </div>
  );
}

/**
 * A planned room counts as done once it has been probed TONIGHT — a recall
 * attempt or a drill score stamped at or after the plan started. Visiting is
 * not doing: a plan that ticked itself off as you paged past would measure
 * nothing.
 *
 * A leaf that renders nothing, so the log subscriptions it needs re-render only
 * it — held at the page root, every drill write anywhere re-rendered the house.
 */
function SessionPlanProgress({ plan, itemId }: Readonly<{ plan: SessionPlan; itemId: string }>) {
  const { canSave: savePersonalization } = usePersonalizationAccess();
  const recallLog = useRecallLog();
  const drillLog = useDrillLog();
  useEffect(() => {
    if (!plan.itemIds.includes(itemId) || plan.done.includes(itemId)) return;
    const logId = canonicalItemId(itemId);
    const probed =
      (recallLog[logId] ?? []).some((attempt) => attempt.at >= plan.startedAt) ||
      (drillLog[logId] ?? []).some((score) => score.at >= plan.startedAt);
    if (probed) markSessionRoomDone(itemId, savePersonalization);
  }, [drillLog, itemId, plan, recallLog, savePersonalization]);
  return null;
}
