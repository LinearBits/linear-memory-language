import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Code2, Columns2, Sparkles } from 'lucide-react';
import { recordEngagement } from '@/lib/analytics/engagement';
import { useFeatureFlag } from '@/platform/config/useSiteConfigFeatures';
import { MemoryRoomHost, type MemoryRoomStudySubject } from '../rooms/house';
import {
  MemoryRoomStudySlotsContext,
  type MemoryRoomSceneFact,
  type MemoryRoomStudySlots,
} from '../rooms/houseConsole';
import type { MemoryRoomsHashTarget } from '@/lib/navigation/memoryRoomsRoute';
import {
  closeOverlay,
  openOverlay,
  updateOverlay,
  useOverlayParam,
} from '@/lib/navigation/overlayRoute';
import { RoomConsole } from './console/RoomConsole';
import { RoomConsoleProviders } from './console/RoomConsoleProviders';
import { type ConsoleFace, type RoomConsoleValue } from './console/consoleContext';
import {
  COMPARE_CONTROLS,
  DOSSIER_OMIT_TAB_IDS,
  FACE_KEY,
  NO_LEADING_TABS,
  PAGE_KEY_ROWS,
  PAGE_STUDY_CONTROLS,
} from './console/consoleControls';
import { HoloDecode } from './console/HoloDecode';
import { LetterKeysToggle } from './console/LetterKeysToggle';
import { CompareRail } from './console/CompareRail';
import { HouseMinimap } from './HouseMinimap';
import { HouseRecord } from './HouseRecord';
import { HouseStrip } from './hud/HouseStrip';
import { clearGalleryPagerSession } from '@/store/study/galleryPagerSession';
import {
  HOUSE_DRAWER_PANELS,
  MemoryRoomsHouseDrawer,
  type HouseDrawerPanel,
} from './MemoryRoomsHouseDrawer';
import { SessionPlanner } from './SessionPlanner';
import type { SessionPlan } from './sessionPlan';
import { CityDecoderLauncher } from './signs/CityDecoderLauncher';
import { SignGlyph } from './signs/CipherSign';
import type { SignLane } from './signs/lanes';
import { useMemoryRoomView } from './useMemoryRoomView';
import { NO_WALK_SCOPE, walkScopeLabel, type WalkScope } from './walkScope';
import type { DueMemoryRoomWalk } from './useDueMemoryRoomWalk';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';
import type {
  MemoryRoomDoor,
  MemoryRoomWalk,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

const CodeCompare = lazy(() =>
  import('./CodeCompare').then((module) => ({ default: module.CodeCompare })),
);
const RoomCompare = lazy(() =>
  import('./RoomCompare').then((module) => ({ default: module.RoomCompare })),
);

export type SidePanel = 'decode' | 'similar';

const stripLead = (fact: MemoryRoomSceneFact) => <SignGlyph fact={fact} />;

/** The single room's extras on the shared study layers: the console's full plate and cheat sheet. */
const ROOM_SLOTS: MemoryRoomStudySlots = {
  immersiveVariant: 'console',
  immersiveSlot: <HoloDecode />,
  helpExtras: PAGE_KEY_ROWS,
  helpFooter: <LetterKeysToggle />,
  stripLead,
};

const CONCEALED_ROOM_SLOTS: MemoryRoomStudySlots = {
  ...ROOM_SLOTS,
  immersiveSlot: undefined,
  concealIdentity: true,
};

/**
 * A comparison has no console, so its face letters are dead and the sheet
 * must not offer them; the search key still works.
 */
const COMPARE_SLOTS: MemoryRoomStudySlots = {
  helpExtras: PAGE_KEY_ROWS.filter((row) => !Object.values(FACE_KEY).includes(row.keys)),
};

function isHouseDrawerPanel(value: string | null): value is HouseDrawerPanel {
  return (HOUSE_DRAWER_PANELS as readonly (string | null)[]).includes(value);
}

/** `?quiz=signs` trains the room's next unstamped sign; `signs:{artKey}` that one sign. */
function signQuizRequestFrom(param: string | null): Readonly<{ artKey: string | null }> | null {
  if (param === 'signs') return { artKey: null };
  if (param?.startsWith('signs:') && param.length > 'signs:'.length) {
    return { artKey: param.slice('signs:'.length) };
  }
  return null;
}

/**
 * Split from the outer component so the room hooks mount against a door that is
 * known to exist — hooks cannot be called conditionally, and "no door yet" is a
 * real state while the catalog is still arriving.
 */
export function MemoryRoomsWorkspace({
  door,
  compareDoor,
  walk,
  pagerWalk,
  dueMode,
  reviewing,
  planning,
  practicing = false,
  practiceTitle = '',
  dueQueue,
  onToggleDue,
  view,
  sidePanel,
  onSidePanel,
  onStepDoor,
  platePin = null,
  onGo,
  house,
  scope,
  onScope,
  scopedWalk,
  scopeDoors,
  onOpenPalette,
  onOpenSweep,
  onPlanChange,
  onGoHome,
  plan,
  onEndPlan,
}: Readonly<{
  door: MemoryRoomDoor;
  compareDoor: MemoryRoomDoor | null;
  walk: EntitledMemoryRoomWalk;
  /** What the arrows step: the due queue when it is on, else the house. */
  pagerWalk: MemoryRoomWalk;
  /** The due chip is pressed. Says nothing about what the pager ended up with. */
  dueMode: boolean;
  /**
   * The pager is ACTUALLY stepping the due queue / the session plan. Distinct
   * from the flags on purpose: a stale `#due` whose queue is empty degrades to
   * the browse walk, and calling that "N due today" is a lie the hash told.
   */
  reviewing: boolean;
  planning: boolean;
  /** The arrows walk the Practice set this room was opened from. */
  practicing?: boolean;
  practiceTitle?: string;
  dueQueue: DueMemoryRoomWalk;
  onToggleDue: () => void;
  view: 'room' | 'code';
  sidePanel: SidePanel;
  onSidePanel: (panel: SidePanel) => void;
  onStepDoor: (delta: number) => void;
  /** Plate pinned by the hash when arriving from another surface. */
  platePin?: string | null;
  onGo: (next: Partial<MemoryRoomsHashTarget>, opts?: { replace?: boolean }) => void;
  /** Every room that exists, so the map can grey the ones this viewer cannot open. */
  house: MemoryRoomWalk;
  scope: WalkScope;
  onScope: (scope: WalkScope) => void;
  /** The entitled walk narrowed by the scope alone, for telling suspended from empty. */
  scopedWalk: EntitledMemoryRoomWalk;
  /** The doors the scope matches — empty when it matches none. */
  scopeDoors: readonly MemoryRoomDoor[];
  onOpenPalette: () => void;
  onOpenSweep: () => void;
  /** Fired when a session plan starts or is cleared; the page walks to its first room. */
  onPlanChange: (itemIds: readonly string[] | null) => void;
  /** Clears the hash and returns to the foyer. */
  onGoHome: () => void;
  /** Tonight's walk, whether or not it is the walk the arrows follow. */
  plan: SessionPlan | null;
  onEndPlan: () => void;
}>) {
  const [roomPin, setRoomPin] = useState<string | null>(platePin ?? null);
  const [comparePin, setComparePin] = useState<string | null>(null);
  // `?house={panel}`: the drawer is a page overlay, so a refresh reopens it and
  // Back closes it. The last panel stays rendered through the closing slide.
  const houseParam = useOverlayParam('house');
  const houseOpen = isHouseDrawerPanel(houseParam);
  const [lastHousePanel, setLastHousePanel] = useState<HouseDrawerPanel>('map');
  if (houseOpen && houseParam !== lastHousePanel) setLastHousePanel(houseParam);
  const housePanel: HouseDrawerPanel = houseOpen ? houseParam : lastHousePanel;
  const [face, setFaceState] = useState<ConsoleFace>('code');
  const [laneFocus, setLaneFocus] = useState<SignLane | null>(null);
  const [pairsOpen, setPairsOpen] = useState(false);
  const [pairsDecoyId, setPairsDecoyId] = useState<string | null>(null);
  const quizParam = useOverlayParam('quiz');
  const memoryLanguageEnabled = useFeatureFlag('memory_language');
  const quizRequest = useMemo(() => signQuizRequestFrom(quizParam), [quizParam]);
  const [revealTick, setRevealTick] = useState(0);
  const [focusSimilarItem, setFocusSimilarItem] = useState<string | null>(null);
  // Local preview rooms open with the problem, code, depth, and dossier visible.
  // Hide answer conceals this room only, until Reveal answer or another room.
  const [concealedInferenceItemId, setConcealedInferenceItemId] = useState<string | null>(null);

  useEffect(() => setRoomPin(platePin), [door.itemId, platePin]);
  useEffect(() => setComparePin(null), [compareDoor?.itemId]);

  const primary = useMemoryRoomView(door, roomPin);
  const openedRoomRef = useRef('');
  useEffect(() => {
    if (primary.payloadLoading || !primary.room) return;
    const key = `${door.itemId}:${primary.room.id}`;
    if (openedRoomRef.current === key) return;
    openedRoomRef.current = key;
    recordEngagement('room_opened', {
      section: 'memory_rooms',
      feature: 'memory_room',
      problemId: door.itemId,
      roomId: primary.room.id,
    });
  }, [door.itemId, primary.payloadLoading, primary.room]);
  // The comparison always resolves a view, even with nothing to compare
  // against, because a hook cannot be called conditionally. It falls back to
  // the open door, and nothing renders it unless `compareDoor` is set — so
  // until then it stays disabled rather than fetching and decoding the open
  // room a second time on every door step.
  const secondary = useMemoryRoomView(compareDoor ?? door, comparePin, Boolean(compareDoor));

  const stepPrimaryRoom = useCallback(
    (delta: number) => {
      if (primary.rooms.length < 2) return;
      const index = primary.roomIndex < 0 ? 0 : primary.roomIndex;
      const next = primary.rooms[(index + delta + primary.rooms.length) % primary.rooms.length];
      setRoomPin(next?.id ?? null);
      recordEngagement('room_interaction', {
        section: 'memory_rooms',
        feature: 'navigation',
        action: 'step',
        problemId: door.itemId,
        roomId: primary.room?.id,
      });
    },
    [door.itemId, primary.room?.id, primary.roomIndex, primary.rooms],
  );

  const stepSecondaryRoom = useCallback(
    (delta: number) => {
      if (secondary.rooms.length < 2) return;
      const index = secondary.roomIndex < 0 ? 0 : secondary.roomIndex;
      const next =
        secondary.rooms[(index + delta + secondary.rooms.length) % secondary.rooms.length];
      setComparePin(next?.id ?? null);
    },
    [secondary.roomIndex, secondary.rooms],
  );

  const swap = useCallback(() => {
    if (!compareDoor) return;
    // The pinned painting belongs to the door leaving the left side.
    onGo({ problemId: compareDoor.itemId, roomId: undefined, compareId: door.itemId });
  }, [compareDoor, door.itemId, onGo]);

  // Stable: the console's key listener, the dock and the palette actions all
  // hold it, and the study provider's capture listener holds `focusCodeFace`.
  const setFace = useCallback<RoomConsoleValue['setFace']>((next, options) => {
    setFaceState(next);
    if (options?.reveal) setRevealTick((tick) => tick + 1);
  }, []);
  const focusCodeFace = useCallback(() => setFace('code', { reveal: true }), [setFace]);
  const trainSign = useCallback(
    (artKey: string | null) => openOverlay('quiz', artKey ? `signs:${artKey}` : 'signs'),
    [],
  );
  const closeQuiz = useCallback(() => {
    closeOverlay('quiz');
  }, []);
  const openPairs = useCallback(
    (decoyId?: string) => {
      setFace('similar');
      setPairsDecoyId(decoyId ?? null);
      setPairsOpen(true);
    },
    [setFace],
  );
  const closePairs = useCallback(() => setPairsOpen(false), []);
  // The drill belongs to the Similar face of this door: leaving either ends
  // it, or coming back later would reopen a sheet nobody asked for (and its
  // modal flag would keep holding the page keys meanwhile).
  useEffect(() => {
    if (face !== 'similar') setPairsOpen(false);
  }, [face]);
  useEffect(() => setPairsOpen(false), [door.itemId]);
  const clearFocusSimilarItem = useCallback(() => setFocusSimilarItem(null), []);

  /**
   * Close is "pick another": the console comes back on Similar with the row
   * that was being compared under focus, so the next candidate is one Tab
   * away. The button pressed unmounts with the comparison, so focus must be
   * placed, not left to fall to `<body>`. A code comparison leaves its view
   * too: a lone solution has no console to land on.
   */
  const closeComparison = useCallback(() => {
    setFace('similar');
    setFocusSimilarItem(compareDoor?.itemId ?? null);
    onGo({ compareId: undefined, view: 'room' });
  }, [compareDoor?.itemId, onGo, setFace]);

  // Named from the scope's own population, never the pager's — and never from
  // a degraded walk, which is somebody else's floor.
  const scopeName = walkScopeLabel(scope, scopeDoors);
  // `useScopedMemoryRoomWalk` degrades an empty slice to the whole walk rather
  // than handing back a dead pager, so identity is how we tell the two apart.
  const scopeEmpty = scope.kind !== 'none' && scopedWalk === walk;
  // Reviewing and tonight's walk both outrank a scope; the chip must not imply
  // it is still filtering what the arrows do.
  const scopeSuspended = !scopeEmpty && scope.kind !== 'none' && pagerWalk !== scopedWalk;

  const comparingRooms = view === 'room' && Boolean(compareDoor);
  const comparingCode = view === 'code';
  const comparing = comparingRooms || comparingCode;
  const identityConcealed =
    import.meta.env.DEV &&
    !comparing &&
    Boolean(door.previewInferenceLabel) &&
    concealedInferenceItemId === door.itemId;

  // Starting a comparison unmounts the console and the button that asked for
  // it; the view switch is what stays, so a keyboard lands on what is shown.
  // Only on the way in: a pasted comparison link keeps the page's own focus.
  const viewsRef = useRef<HTMLDivElement>(null);
  const wasComparing = useRef(comparing);
  useLayoutEffect(() => {
    const entered = comparing && !wasComparing.current;
    wasComparing.current = comparing;
    if (!entered) return;
    const active = document.activeElement;
    if (active && active !== document.body) return;
    const views = viewsRef.current;
    (
      views?.querySelector<HTMLElement>('button[aria-pressed="true"]:not(:disabled)') ??
      views?.querySelector<HTMLElement>('button:not(:disabled)')
    )?.focus();
  }, [comparing]);

  const turn =
    primary.scene.turn ??
    primary.payload?.summary.turn ??
    (primary.payloadLoading
      ? 'Loading authored room cues…'
      : 'Authored room cues are unavailable.');

  const subject = useMemo<MemoryRoomStudySubject>(
    () => ({
      itemId: door.itemId,
      pluginId: door.pluginId,
      title: door.title,
      difficulty: door.difficulty,
      courseTitle: door.courseTitle,
      topicTitle: door.topicTitle,
      turn,
    }),
    [door, turn],
  );

  const consoleValue = useMemo<RoomConsoleValue>(
    () => ({
      door,
      payload: primary.payload,
      payloadLoading: primary.payloadLoading,
      face,
      setFace,
      laneFocus: null,
      setLaneFocus,
      trainSign: memoryLanguageEnabled ? trainSign : null,
      pairsOpen,
      pairsDecoyId,
      openPairs,
      closePairs,
    }),
    [
      closePairs,
      door,
      face,
      memoryLanguageEnabled,
      openPairs,
      pairsDecoyId,
      pairsOpen,
      primary.payload,
      primary.payloadLoading,
      setFace,
      trainSign,
    ],
  );

  const openDoor = useCallback(
    (itemId: string) => {
      // The drawer's own entry would be left as a duplicate of the room it
      // opened over; the jump takes its place so Back lands on that room.
      const replace = closeOverlay('house');
      // A new door starts on its own painting: the old door's `roomId` would
      // otherwise ride along in the link.
      onGo(
        { problemId: itemId, roomId: undefined, compareId: undefined, view: 'room' },
        { replace },
      );
    },
    [onGo],
  );

  const openHousePanel = useCallback((panel: HouseDrawerPanel) => {
    setLastHousePanel(panel);
    openOverlay('house', panel);
  }, []);
  const showHousePanel = useCallback((panel: HouseDrawerPanel) => {
    setLastHousePanel(panel);
    updateOverlay({ house: panel });
  }, []);
  const closeHouse = useCallback(() => {
    closeOverlay('house');
  }, []);

  const houseContent = useMemo(() => {
    switch (housePanel) {
      case 'map':
        return (
          <HouseMinimap
            door={door}
            walk={walk}
            house={house}
            scope={scope}
            onGo={openDoor}
            onScope={onScope}
          />
        );
      case 'plan':
        return (
          <SessionPlanner
            door={door}
            walk={walk}
            dueIds={dueQueue.dueIds}
            onGo={openDoor}
            onPlanChange={onPlanChange}
          />
        );
      case 'record':
        return <HouseRecord walk={walk} />;
    }
  }, [door, dueQueue.dueIds, house, housePanel, onPlanChange, onScope, openDoor, scope, walk]);

  const blitzDisabled = pagerWalk.doors.length < 2;

  const clearScope = useCallback(() => onScope(NO_WALK_SCOPE), [onScope]);
  const stripPill = useMemo(
    () => ({
      scope,
      scopeName,
      scopeEmpty,
      scopeSuspended,
      onClearScope: clearScope,
      dueScheduled: dueQueue.scheduled,
      dueCount: dueQueue.walk.doors.length,
      dueMode,
      nextDueInDays: dueQueue.nextDueInDays,
      onToggleDue,
      plan,
      planning,
      onEndPlan,
      practicing,
      practiceTitle,
      onLeavePractice: clearGalleryPagerSession,
    }),
    [
      clearScope,
      dueMode,
      dueQueue.nextDueInDays,
      dueQueue.scheduled,
      dueQueue.walk.doors.length,
      onEndPlan,
      onToggleDue,
      plan,
      planning,
      practiceTitle,
      practicing,
      scope,
      scopeEmpty,
      scopeName,
      scopeSuspended,
    ],
  );

  return (
    <RoomConsoleProviders value={consoleValue} laneFocus={laneFocus} setLaneFocus={setLaneFocus}>
      <MemoryRoomStudySlotsContext.Provider
        value={comparing ? COMPARE_SLOTS : identityConcealed ? CONCEALED_ROOM_SLOTS : ROOM_SLOTS}
      >
        <MemoryRoomHost
          subject={subject}
          rooms={primary.rooms}
          room={primary.room}
          roomIndex={primary.roomIndex}
          scene={primary.scene}
          onStepRoom={stepPrimaryRoom}
          controls={comparing ? COMPARE_CONTROLS : PAGE_STUDY_CONTROLS}
          // A comparison has no annotations control and is read dot by dot:
          // its plates keep the learner's stored setting. A single door opens
          // clean and says its marks are there.
          annotationsOnOpen={comparing ? 'remembered' : 'hidden'}
          defaultCodeOpen
          onFocusSolution={focusCodeFace}
          leadingTabs={NO_LEADING_TABS}
          omitTabIds={DOSSIER_OMIT_TAB_IDS}
        >
          <div
            className="mroom-page mroom-page__workspace"
            data-view={comparingCode ? 'code' : comparingRooms ? 'compare' : 'room'}
          >
            <div className="mroom-page__chrome">
              <HouseStrip
                door={door}
                pagerWalk={pagerWalk}
                reviewing={reviewing}
                planning={planning}
                practicing={practicing}
                practiceTitle={practiceTitle}
                onStepDoor={onStepDoor}
                onGoHome={onGoHome}
                pill={stripPill}
                houseOpen={houseOpen}
                onToggleHouse={() => (houseOpen ? closeHouse() : openHousePanel(housePanel))}
                onOpenPalette={onOpenPalette}
                identityConcealed={identityConcealed}
                onToggleIdentity={() =>
                  setConcealedInferenceItemId((current) =>
                    current === door.itemId ? null : door.itemId,
                  )
                }
                views={
                  comparing ? (
                    <div
                      ref={viewsRef}
                      className="mroom-page__views"
                      role="group"
                      aria-label="What to show"
                    >
                      <button
                        type="button"
                        aria-pressed={view === 'room' && !compareDoor}
                        aria-label="Room"
                        title="Back to this room alone"
                        onClick={() => {
                          onSidePanel('decode');
                          onGo({ view: 'room', compareId: undefined });
                        }}
                      >
                        <Sparkles aria-hidden="true" />
                        <span>Room</span>
                      </button>
                      <button
                        type="button"
                        aria-pressed={comparingRooms}
                        aria-label="Compare rooms"
                        disabled={!compareDoor}
                        title={compareDoor ? 'Compare rooms' : 'Pick a second room from Similar'}
                        onClick={() => onGo({ view: 'room' })}
                      >
                        <Columns2 aria-hidden="true" />
                        <span>Rooms</span>
                      </button>
                      <button
                        type="button"
                        aria-pressed={comparingCode}
                        aria-label="Compare code"
                        disabled={!compareDoor}
                        title={compareDoor ? 'Compare code' : 'Pick a second room from Similar'}
                        onClick={() => onGo({ view: 'code' })}
                      >
                        <Code2 aria-hidden="true" />
                        <span>Code</span>
                      </button>
                    </div>
                  ) : null
                }
              />
            </div>

            {/*
              ONE scene provider around the whole body (inside the study provider),
              holding the OPEN room's scene. The plate and every panel that explains
              it share scene state or the link between a clue and its dot is
              severed. In a comparison the second plate brings its own provider
              (see RoomCompare) so the two sides stay independent.
            */}
            {comparing ? (
              <div className="mroom-page__body">
                <section className="mroom-page__stage" aria-labelledby="mroom-stage-heading">
                  <h2 className="sr-only" id="mroom-stage-heading">
                    {comparingCode ? 'Solutions, side by side' : 'Rooms, side by side'}
                  </h2>
                  <Suspense
                    fallback={
                      <p className="mroom-page__loading" role="status">
                        Loading comparison…
                      </p>
                    }
                  >
                    {comparingCode ? (
                      <CodeCompare
                        left={door}
                        right={compareDoor}
                        onSwap={swap}
                        onClear={closeComparison}
                      />
                    ) : (
                      <RoomCompare
                        left={primary}
                        right={secondary}
                        onSwap={swap}
                        onClear={closeComparison}
                      />
                    )}
                  </Suspense>
                </section>

                <CompareRail
                  door={door}
                  compareDoor={compareDoor}
                  walk={walk}
                  face={sidePanel}
                  onFace={onSidePanel}
                  plateOnScreen={!comparingCode}
                  onOpen={(itemId) =>
                    onGo({
                      problemId: itemId,
                      roomId: undefined,
                      compareId: undefined,
                      view: 'room',
                    })
                  }
                  onCompareRoom={(itemId) => onGo({ compareId: itemId, view: 'room' })}
                  onCompareCode={(itemId) => onGo({ compareId: itemId, view: 'code' })}
                  onNextPainting={
                    comparingRooms && secondary.rooms.length > 1
                      ? () => stepSecondaryRoom(1)
                      : undefined
                  }
                />
              </div>
            ) : (
              <section className="mroom-page__study" aria-labelledby="mroom-stage-heading">
                <h2 className="sr-only" id="mroom-stage-heading">
                  This room
                </h2>
                <RoomConsole
                  door={door}
                  walk={walk}
                  turn={turn}
                  onGo={onGo}
                  onOpenSweep={onOpenSweep}
                  blitzDisabled={blitzDisabled}
                  onOpenHousePanel={openHousePanel}
                  revealTick={revealTick}
                  focusSimilarItem={focusSimilarItem}
                  onFocusedSimilarItem={clearFocusSimilarItem}
                  identityConcealed={identityConcealed}
                />
              </section>
            )}
            <MemoryRoomsHouseDrawer
              open={houseOpen}
              panel={housePanel}
              onPanel={showHousePanel}
              onClose={closeHouse}
              onBlitz={onOpenSweep}
              blitzDisabled={blitzDisabled}
            >
              {houseContent}
            </MemoryRoomsHouseDrawer>
            {/* Mounted only while asked for: it reads the scene, which moves on every hover. */}
            {quizRequest && memoryLanguageEnabled ? (
              <CityDecoderLauncher request={quizRequest} onClose={closeQuiz} />
            ) : null}
          </div>
        </MemoryRoomHost>
      </MemoryRoomStudySlotsContext.Provider>
    </RoomConsoleProviders>
  );
}
