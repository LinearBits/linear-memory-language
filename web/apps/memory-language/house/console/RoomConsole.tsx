import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type ReactNode,
} from 'react';
import {
  Code2Icon,
  LayersIcon,
  Layers3Icon,
  NotebookTextIcon,
  SparklesIcon,
  type LucideIcon,
} from 'lucide-react';
import type { MemoryRoomsHashTarget } from '@/lib/navigation/memoryRoomsRoute';
import { rovingKeyDown } from '@/lib/utils/rovingFocus';
import {
  MemoryRoomDepth,
  MemoryRoomPlateAsides,
  MemoryRoomStudyPlate,
  MemoryRoomStudyRail,
} from '../../rooms/houseConsole';
import { OrbitButton } from '@/surfaces/learning/learn/orbit/OrbitButton';
import { OrbitReactionBar } from '@/surfaces/learning/learn/orbit/OrbitReactionBar';
import { useMemoryRoomStudy } from '../../rooms/study';
import { MemoryRoomOperatorInfo } from '@/surfaces/learning/learn/operator/MemoryRoomOperatorInfo';
import { TOUR_ANCHORS, tourAnchor } from '@/surfaces/learning/learn/tour';
import { MemoryRoomsCaption } from '../MemoryRoomsCaption';
import type { HouseDrawerPanel } from '../MemoryRoomsHouseDrawer';
import { LensBar } from '../signs/LensBar';
import { SignAnnouncer } from '../signs/SignAnnouncer';
import { SignRibbon } from '../signs/SignRibbon';
import { SignsMetRecorder } from '../signs/SignsMetRecorder';
import { SpatialFace } from '../signs/SpatialFace';
import { SimilarFace } from '../similar/SimilarFace';
import { CodeFace } from '../transmission/CodeFace';
import { DecodeBeam } from '../transmission/DecodeBeam';
import type { EntitledMemoryRoomWalk } from '../useEntitledMemoryRoomWalk';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import {
  CONSOLE_FACES,
  consolePanelId,
  consoleTabId,
  useRoomConsole,
  type ConsoleFace,
} from './consoleContext';
import { FACE_KEY, FACE_LABEL } from './consoleControls';
import { ConsolePaletteActions } from './ConsolePaletteActions';
import { ConsoleStateAttrs } from './ConsoleStateAttrs';
import { RecallFaceSync } from './RecallFaceSync';
import { RoomDock } from './RoomDock';
import { RoomToolsMenu } from './RoomToolsMenu';
import { useConsoleKeys } from './useConsoleKeys';
import './memory-rooms-console.css';

const MemoryRoomProblemLaunches = lazy(() =>
  import('../MemoryRoomProblemLaunches').then((module) => ({
    default: module.MemoryRoomProblemLaunches,
  })),
);
const ProblemScratchButton = lazy(() =>
  import('@/shell/ProblemScratchButton').then((module) => ({
    default: module.ProblemScratchButton,
  })),
);

const FACE_ICON: Readonly<Record<ConsoleFace, LucideIcon>> = {
  code: Code2Icon,
  depth: Layers3Icon,
  spatial: SparklesIcon,
  similar: LayersIcon,
  dossier: NotebookTextIcon,
};

/** An attribute-selector value, quoted: item ids are slugs, but a quote must not end it. */
function quoted(value: string): string {
  return `"${value.replace(/["\\]/g, '\\$&')}"`;
}

/**
 * One face of the console. A face stays mounted after its first visit, so a
 * type-along run, a pane's scroll and a pending reveal survive a face change.
 * Hidden faces are inert and out of the accessibility tree. Every face but
 * Code scrolls itself; Code's scroller is the solution pane's own source.
 */
function ConsoleFacePanel({
  face,
  current,
  scrolls = true,
  children,
}: Readonly<{ face: ConsoleFace; current: ConsoleFace; scrolls?: boolean; children: ReactNode }>) {
  const active = face === current;
  return (
    <div
      className="mroom-console__face"
      role="tabpanel"
      id={consolePanelId(face)}
      aria-labelledby={consoleTabId(face)}
      data-face={face}
      data-active={active ? 'true' : 'false'}
      {...(scrolls ? { 'data-mroom-scroller': '' } : {})}
      {...(active ? {} : { inert: true, 'aria-hidden': true })}
    >
      {children}
    </div>
  );
}

/**
 * The single-room view: one instrument. The stage holds the painting in its
 * dark viewport, the dock that decides how to read it, the plaque, the decode
 * line and the sign ribbon; the glass panel beside it holds the four faces —
 * Code, Spatial, Similar, and the Dossier the rail's prompts live in.
 *
 * Mounted once and kept across doors (never keyed by one), so the keys bind
 * once and a face, a scroll position or a lane spotlight survive a step. It
 * never reads the scene itself; everything that moves with a hover lives in
 * the leaves at the bottom.
 */
export function RoomConsole({
  door,
  walk,
  turn,
  onGo,
  onOpenSweep,
  blitzDisabled,
  onOpenHousePanel,
  revealTick,
  focusSimilarItem,
  onFocusedSimilarItem,
  identityConcealed = false,
}: Readonly<{
  door: MemoryRoomDoor;
  walk: EntitledMemoryRoomWalk;
  turn: string;
  onGo: (next: Partial<MemoryRoomsHashTarget>) => void;
  onOpenSweep: () => void;
  blitzDisabled: boolean;
  onOpenHousePanel: (panel: HouseDrawerPanel) => void;
  revealTick: number;
  focusSimilarItem: string | null;
  onFocusedSimilarItem: () => void;
  identityConcealed?: boolean;
}>) {
  const { face, setFace } = useRoomConsole();
  const { room, setHelpOpen } = useMemoryRoomStudy();
  const [visitedFaces, setVisitedFaces] = useState<ReadonlySet<ConsoleFace>>(() => new Set([face]));
  useEffect(() => {
    setVisitedFaces((visited) => (visited.has(face) ? visited : new Set([...visited, face])));
  }, [face]);
  const hasVisited = (candidate: ConsoleFace) => face === candidate || visitedFaces.has(candidate);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useConsoleKeys(setFace);

  // A face picked from the dock or a key while the panel sits under the plate
  // (stacked layouts) is brought into view; beside the plate it already is.
  const revealedTick = useRef(revealTick);
  useEffect(() => {
    if (revealTick === revealedTick.current) return;
    revealedTick.current = revealTick;
    const stage = stageRef.current;
    const panel = panelRef.current;
    if (!stage || !panel || typeof panel.scrollIntoView !== 'function') return;
    const box = panel.getBoundingClientRect();
    if (box.top < stage.getBoundingClientRect().bottom) return;
    if (box.top >= 0 && box.bottom <= window.innerHeight) return;
    panel.scrollIntoView({ block: 'start', behavior: 'auto' });
  }, [revealTick]);

  // Closing a comparison lands back here on Similar: hand focus to the row
  // that was being compared, or to the Similar tab when that row is gone.
  useEffect(() => {
    if (!focusSimilarItem) return;
    if (face === 'similar') {
      const row = rootRef.current?.querySelector<HTMLElement>(
        `.mroom-similar__row[data-item-id=${quoted(focusSimilarItem)}] .mroom-similar__open`,
      );
      (row ?? document.getElementById(consoleTabId('similar')))?.focus();
    }
    onFocusedSimilarItem();
  }, [face, focusSimilarItem, onFocusedSimilarItem]);

  // A face changed from inside the one leaving (its own button, a key pressed
  // on one of its rows) strands focus: inside a face that has just gone
  // inert, or on `<body>` when the control unmounted with it. The new face's
  // tab takes it. The faces report where focus last was, because a removed
  // control leaves no trace in `document.activeElement`.
  const focusedFace = useRef<ConsoleFace | null>(null);
  const shownFace = useRef(face);
  useEffect(() => {
    const left = shownFace.current;
    shownFace.current = face;
    if (left === face) return;
    const active = document.activeElement;
    const stranded =
      document.getElementById(consolePanelId(left))?.contains(active) ||
      ((!active || active === document.body) && focusedFace.current === left);
    if (stranded) document.getElementById(consoleTabId(face))?.focus();
  }, [face]);
  const noteFocus = useCallback((event: FocusEvent<HTMLElement>) => {
    const panel = (event.target as Element).closest<HTMLElement>('.mroom-console__face');
    focusedFace.current = (panel?.dataset.face as ConsoleFace | undefined) ?? null;
  }, []);
  // A null relatedTarget is the control being removed (or the window losing
  // focus), not focus moving on.
  const forgetFocus = useCallback((event: FocusEvent<HTMLElement>) => {
    const next = event.relatedTarget;
    if (next instanceof Node && !event.currentTarget.contains(next)) focusedFace.current = null;
  }, []);

  const showSimilar = useCallback(() => setFace('similar'), [setFace]);
  const openRoom = useCallback(
    (itemId: string) =>
      onGo({ problemId: itemId, roomId: undefined, compareId: undefined, view: 'room' }),
    [onGo],
  );
  const compareRoom = useCallback(
    (itemId: string) => onGo({ compareId: itemId, view: 'room' }),
    [onGo],
  );
  const compareCode = useCallback(
    (itemId: string) => onGo({ compareId: itemId, view: 'code' }),
    [onGo],
  );

  return (
    <>
      <div ref={rootRef} className="mroom-console" data-memory-room-study data-face={face}>
        <div
          ref={stageRef}
          className="mroom-console__stage"
          {...tourAnchor(TOUR_ANCHORS.roomsStage)}
        >
          <div className="mroom-console__viewport">
            {/* The viewport is sized to the painting alone; anything stacked
                under it would spill over the dock. The family card reads in
                the Depth face instead. */}
            <MemoryRoomStudyPlate caption="pin" concealIdentity={identityConcealed} asides="none" />
          </div>
          <RoomDock onOpenSweep={onOpenSweep} blitzDisabled={blitzDisabled} />
          <div className="mroom-console__plaque">
            <MemoryRoomsCaption
              density="plaque"
              door={door}
              detail={
                <>
                  {/* The HUD's title steps aside on a phone; this copy takes its
                      place there. The HUD's h1 stays for assistive tech. */}
                  <p className="mroom-console__plaque-title" aria-hidden="true">
                    {identityConcealed
                      ? `Which ${door.previewInferenceLabel ?? 'memory'} problem is this?`
                      : door.title}
                  </p>
                  <p className="mroom-page__turn" aria-live="polite">
                    {turn}
                  </p>
                </>
              }
            />
            <div className="mroom-console__tools" role="group" aria-label="Room tools">
              <RoomToolsMenu
                onOpenShortcuts={() => setHelpOpen(true)}
                operatorInfo={<MemoryRoomOperatorInfo itemId={door.itemId} room={room} />}
                launches={
                  !door.localPreviewOnly ? (
                    <Suspense fallback={null}>
                      <MemoryRoomProblemLaunches
                        itemId={door.itemId}
                        pluginId={door.pluginId}
                        title={door.title}
                        difficulty={door.difficulty}
                      />
                    </Suspense>
                  ) : null
                }
                scratch={
                  !door.localPreviewOnly && !identityConcealed ? (
                    <Suspense fallback={null}>
                      <ProblemScratchButton
                        itemId={door.itemId}
                        itemTitle={door.title}
                        variant="masthead"
                        className="mroom-page__scratch shrink-0"
                      />
                    </Suspense>
                  ) : null
                }
                discussion={
                  !door.localPreviewOnly ? (
                    <OrbitButton
                      entityType="memory_room"
                      entityId={door.itemId}
                      title={door.title}
                      label="Room discussion"
                      variant="chip"
                    />
                  ) : null
                }
                reactions={
                  !door.localPreviewOnly ? (
                    <OrbitReactionBar
                      entityType="memory_room"
                      entityId={door.itemId}
                      label="React to this memory room"
                      className="mroom-console__reactions"
                    />
                  ) : null
                }
              />
            </div>
          </div>
          <LensBar />
          <SignRibbon />
        </div>

        <div ref={panelRef} className="mroom-console__panel">
          <div
            className="mroom-console__tabs"
            role="tablist"
            aria-label="Room console"
            onKeyDown={(event) =>
              rovingKeyDown(event, '[role="tab"]', { orientation: 'horizontal' })
            }
          >
            {CONSOLE_FACES.map((candidate) => {
              const Icon = FACE_ICON[candidate];
              const key = FACE_KEY[candidate];
              const selected = face === candidate;
              return (
                <button
                  key={candidate}
                  type="button"
                  role="tab"
                  className="mroom-console__tab"
                  id={consoleTabId(candidate)}
                  data-face={candidate}
                  aria-selected={selected}
                  aria-controls={consolePanelId(candidate)}
                  tabIndex={selected ? 0 : -1}
                  title={key ? `${FACE_LABEL[candidate]} (${key})` : undefined}
                  onClick={() => setFace(candidate)}
                >
                  <Icon aria-hidden="true" />
                  <span>{FACE_LABEL[candidate]}</span>
                  {key ? <kbd aria-hidden="true">{key}</kbd> : null}
                </button>
              );
            })}
          </div>
          <div className="mroom-console__faces" onFocus={noteFocus} onBlur={forgetFocus}>
            <ConsoleFacePanel face="code" current={face} scrolls={false}>
              {identityConcealed ? (
                <p className="mroom-page__turn">
                  Name the problem and its algorithm domain from the room first, then reveal the
                  code.
                </p>
              ) : hasVisited('code') ? (
                <CodeFace active={face === 'code'} onCompareSimilar={showSimilar} />
              ) : null}
            </ConsoleFacePanel>
            <ConsoleFacePanel face="depth" current={face}>
              {identityConcealed ? (
                <p className="mroom-page__turn">
                  Name the problem and its Design domain from the room first, then go deeper.
                </p>
              ) : hasVisited('depth') ? (
                <>
                  <MemoryRoomPlateAsides />
                  <MemoryRoomDepth className="mroom-console__depth" />
                </>
              ) : null}
            </ConsoleFacePanel>
            <ConsoleFacePanel face="spatial" current={face}>
              {hasVisited('spatial') ? <SpatialFace active={face === 'spatial'} /> : null}
            </ConsoleFacePanel>
            <ConsoleFacePanel face="similar" current={face}>
              {hasVisited('similar') ? (
                <SimilarFace
                  active={face === 'similar'}
                  door={door}
                  walk={walk}
                  onOpen={openRoom}
                  onCompareRoom={compareRoom}
                  onCompareCode={compareCode}
                />
              ) : null}
            </ConsoleFacePanel>
            <ConsoleFacePanel face="dossier" current={face}>
              {identityConcealed ? (
                <p className="mroom-page__turn">
                  Reveal the problem and domain to read its technical dossier.
                </p>
              ) : hasVisited('dossier') ? (
                <MemoryRoomStudyRail className="mroom-console__dossier" />
              ) : null}
            </ConsoleFacePanel>
          </div>
        </div>

        {face === 'code' || face === 'spatial' ? (
          <DecodeBeam frame=".mroom-console" target={face === 'spatial' ? 'lens' : 'code'} />
        ) : null}

        <RecallFaceSync />
        <SignAnnouncer />
        <SignsMetRecorder />
        <ConsolePaletteActions onOpenHousePanel={onOpenHousePanel} />
      </div>
      {/* After the root, not inside it: a child's layout effect runs before its
        parent's ref attaches, so on first mount it would find no root. */}
      <ConsoleStateAttrs target={rootRef} />
    </>
  );
}
