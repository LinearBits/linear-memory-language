import "./problem-memory-room.css";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { ExternalLink } from "lucide-react";
import { memoryHubPath } from '@/lib/navigation/memoryHubRoute';
import { memoryRoomsHashBody } from '@/lib/navigation/memoryRoomsRoute';
import {
  MemoryRoomDialogShell,
  type MemoryRoomDialogContext,
} from "@/surfaces/learning/learn/memory-room/MemoryRoomDialogShell";
import { MemoryRoomPager } from "./MemoryRoomPager";
import { memoryRoomSolutionLabel } from "./memoryRoomSolutionLabels";
import { useMemoryRoomSceneSpec } from "./useMemoryRoomSceneSpec";
import { WOODEN_ROD_ROOM_ID, WOODEN_ROD_TURN } from "./localWoodenRodRoom";
import { withSceneBookMemoryRoom } from "@/surfaces/learning/learn/memory-room/localSceneBookMemoryRooms";
import {
  depthSceneOf,
  withDepthScene,
} from "@/surfaces/learning/learn/memory-room/depthRoomScene";
import { useMemoryRoomScene } from "./decoder";
import {
  MemoryRoomPlateAsides,
  MemoryRoomStudyCode,
  MemoryRoomStudyPlate,
  MemoryRoomStudyProvider,
  MemoryRoomStudyRail,
  MemoryRoomStudyToolbar,
  useMemoryRoomStudy,
  type MemoryRoomStudyControl,
  type MemoryRoomStudySubject,
} from "./study";
import type { MemoryRoomPayload } from "@/lib/memory/roomSpec";
import type { ProblemMemoryRoom } from "@/lib/memory/problemMemoryRoom";
import { MemoryRoomDepth } from "./study/MemoryRoomDepth";
import { isEditableTarget } from "@/lib/utils/keyboard";
import {
  DepthLadderGlyph,
  MemoryRoomDoorGlyph,
  PaintingsGlyph,
  StudyToolsGlyph,
  TurnQuoteGlyph,
} from "./MemoryRoomArt";

function roomTitle(room: ProblemMemoryRoom): string {
  return room.variant ? `${room.name} (${room.variant})` : room.name;
}

function roomKindLabel(room: ProblemMemoryRoom): string {
  if (room.kind === "problem") return "Problem room";
  if (room.kind === "structure") return "Structure room";
  return "Technique room";
}

/**
 * The per-problem memory room, as a dialog.
 *
 * The same study as `/learn/memory-rooms`, as a triptych: the painting in the
 * middle with its arrows and dots riding on it, the room's story in a rail on
 * the left, the study tools and the other paintings in a rail on the right.
 * Expanding turns it into a desk (the solution under the plate, the study
 * tabs in the rail), and "Full plate" lifts the painting over everything.
 * Nothing here decodes a room differently from the page; the provider
 * underneath is the same.
 *
 * The painting opens clean. Its annotations stay off until asked for, and
 * the plate signals that they are there instead of drawing them.
 *
 * The hover zoom the corner card used to have is gone on purpose: this panel
 * is already 52.8rem wide and grows when the code opens, so scaling it by half
 * again ran it off the screen — and "bigger" now has a real mode of its own.
 * For the same reason the shell's computer-fullscreen button is off here:
 * two ways to fill the screen with different names is one too many, and a
 * layer portaled to the body cannot paint inside a fullscreened panel anyway.
 *
 * Nothing mounts while the dialog is closed. Every problem and lesson
 * masthead carries this button, and a closed dialog that still decoded its
 * room and fetched the studio stylesheet was a cost paid on every page.
 */

/** What the study offers in each form of the dialog; the keys follow suit.
 * Spatial is here so it can be opened on demand — opening the room shows
 * the painting, and the City Decoder stays closed until Spatial is chosen. */
const COMPACT_CONTROLS: readonly MemoryRoomStudyControl[] = [
  "annotations",
  "walk",
  "code",
  "language",
  "immersive",
  "page",
];
const EXPANDED_CONTROLS: readonly MemoryRoomStudyControl[] = [
  "annotations",
  "walk",
  "recall",
  "language",
  "immersive",
  "page",
];
export function ProblemMemoryRoomViewer({
  open,
  onClose,
  room,
  rooms,
  roomIndex,
  roomCount,
  itemId,
  label,
  payload,
  onStepRoom,
  difficulty,
  pluginId,
}: Readonly<{
  open: boolean;
  onClose: () => void;
  room: ProblemMemoryRoom;
  rooms: readonly ProblemMemoryRoom[];
  roomIndex: number;
  roomCount: number;
  itemId: string;
  label: string;
  payload: MemoryRoomPayload | null;
  onStepRoom: (delta: number) => void;
  difficulty?: string;
  tags?: readonly string[];
  pluginId?: string | undefined;
  courseId?: string | undefined;
}>) {
  if (!open) return null;
  return (
    <OpenViewer
      onClose={onClose}
      room={room}
      rooms={rooms}
      roomIndex={roomIndex}
      roomCount={roomCount}
      itemId={itemId}
      label={label}
      payload={payload}
      onStepRoom={onStepRoom}
      {...(difficulty ? { difficulty } : {})}
      {...(pluginId ? { pluginId } : {})}
    />
  );
}

function OpenViewer({
  onClose,
  room,
  rooms,
  roomIndex,
  roomCount,
  itemId,
  label,
  payload,
  onStepRoom,
  difficulty,
  pluginId,
}: Readonly<{
  onClose: () => void;
  room: ProblemMemoryRoom;
  rooms: readonly ProblemMemoryRoom[];
  roomIndex: number;
  roomCount: number;
  itemId: string;
  label: string;
  payload: MemoryRoomPayload | null;
  onStepRoom: (delta: number) => void;
  difficulty?: string;
  pluginId?: string | undefined;
}>) {
  const titleId = useId();
  const descriptionId = useId();
  const title = roomTitle(room);
  const woodenRodPreview = room.id === WOODEN_ROD_ROOM_ID;
  // A depth room carries the scene it lays over its base (depthRoomScene.ts),
  // from the entitlement-checked API or, in a local authoring build, the
  // authoring modules. Nothing is loaded here.
  const depthScene = depthSceneOf(room);
  const depthPreview = depthScene !== null;
  const blurb = woodenRodPreview
    ? WOODEN_ROD_TURN
    : depthPreview
      ? room.blurb
      : (payload?.summary.turn ?? room.blurb ?? "");
  const sceneDifficulty = difficulty ?? payload?.summary.rug.difficulty;
  const [expanded, setExpanded] = useState(false);
  const onPresentationChange = useCallback(
    (context: MemoryRoomDialogContext) =>
      setExpanded(context.showExpandedContent),
    [],
  );
  const sceneBase = useMemo(
    () => ({
      key: `${itemId}:${room.imageAssetKey}`,
      assetPath: room.imageLogicalPath,
      assetKey: room.imageAssetKey,
      title: label,
      roomName: room.name,
      kindLabel: roomKindLabel(room),
      encoding: blurb,
      route: `Memory House / ${roomKindLabel(room)} / ${room.name}`,
      ordinal: roomIndex + 1,
      total: roomCount,
      hasMotion: Boolean(room.videoUrl),
      imageWidth: room.imageWidth,
      imageHeight: room.imageHeight,
      ...(room.variant ? { variantLabel: room.variant } : {}),
      ...(sceneDifficulty ? { difficulty: sceneDifficulty } : {}),
    }),
    [blurb, itemId, label, room, roomCount, roomIndex, sceneDifficulty],
  );
  const baseScene = useMemoryRoomSceneSpec({
    base: sceneBase,
    itemId,
    roomId: room.id,
    payload: woodenRodPreview || depthPreview ? null : payload,
  });
  const scene = useMemo(() => {
    if (room.id.startsWith("scene-book-memory-")) {
      const authored = withSceneBookMemoryRoom(baseScene, itemId, room.id);
      return authored === baseScene && pluginId
        ? withSceneBookMemoryRoom(baseScene, pluginId, room.id)
        : authored;
    }
    return depthScene
      ? withDepthScene(baseScene, depthScene, room.name)
      : baseScene;
  }, [baseScene, depthScene, itemId, pluginId, room.id, room.name]);

  const subject = useMemo<MemoryRoomStudySubject>(
    () => ({
      itemId,
      pluginId,
      title: label,
      difficulty: sceneDifficulty,
      turn: scene.turn,
    }),
    [itemId, label, pluginId, sceneDifficulty, scene.turn],
  );

  const pageHref = useMemo(() => {
    const body = memoryRoomsHashBody({
      problemId: itemId,
      roomId: room.id,
      view: 'room',
    });
    return `${memoryHubPath('rooms')}${body ? `#${body}` : ''}`;
  }, [itemId, room.id]);

  return (
    <MemoryRoomStudyProvider
      subject={subject}
      rooms={rooms}
      room={room}
      roomIndex={roomIndex}
      scene={scene}
      onStepRoom={onStepRoom}
      withSolution="on-demand"
      pageHref={pageHref}
      controls={expanded ? EXPANDED_CONTROLS : COMPACT_CONTROLS}
      autoOpenLanguageQuiz={false}
      annotationsOnOpen="hidden"
    >
      <DialogShell
        onClose={onClose}
        onPresentationChange={onPresentationChange}
        titleId={titleId}
        descriptionId={descriptionId}
        itemId={itemId}
        label={label}
        title={title}
        room={room}
        roomCount={roomCount}
        turn={scene.turn ?? blurb}
        pageHref={pageHref}
      />
    </MemoryRoomStudyProvider>
  );
}

/**
 * Inside the providers, so it can consult the scene: Escape lets go of a
 * pinned cue before it collapses or closes anything.
 */
function DialogShell({
  onClose,
  onPresentationChange,
  titleId,
  descriptionId,
  itemId,
  label,
  title,
  room,
  roomCount,
  turn,
  pageHref,
}: Readonly<{
  onClose: () => void;
  onPresentationChange: (context: MemoryRoomDialogContext) => void;
  titleId: string;
  descriptionId: string;
  itemId: string;
  label: string;
  title: string;
  room: ProblemMemoryRoom;
  roomCount: number;
  turn: string;
  pageHref: string;
}>) {
  const { pinnedFocus, clearFocus, mode } = useMemoryRoomScene();
  const { onStepRoom, rooms } = useMemoryRoomStudy();
  const solutionLabel = memoryRoomSolutionLabel(itemId, room) ?? room.variant;
  const beforeEscape = useCallback(() => {
    if (!pinnedFocus) return false;
    clearFocus();
    return true;
  }, [clearFocus, pinnedFocus]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // The same guards as the problem pager it falls back from: a chord
      // (Alt+→ is the browser's Forward), a composite widget's own arrows, and
      // a dialog stacked above the room must never repaint the plate.
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (isEditableTarget(e.target) || e.isComposing) return;
      if (
        e.target instanceof Element &&
        e.target.closest(
          '[role="slider"], [role="tablist"], [role="radiogroup"], [role="listbox"], [role="menu"], [role="spinbutton"]',
        )
      ) {
        return;
      }
      const foreignModal = [
        ...document.querySelectorAll('[aria-modal="true"]'),
      ].some(
        (modal) =>
          !modal.matches("[data-memory-room-dialog-shell]") &&
          !modal.querySelector("[data-memory-room-dialog-shell]") &&
          !modal.closest("[data-memory-room-dialog-shell]"),
      );
      if (foreignModal) return;
      // Wraps, like the arrows on the painting: the paintings are a ring,
      // not a corridor with a dead end.
      const total = roomCount ?? rooms?.length ?? 1;
      if (total < 2 || !onStepRoom) return;
      e.preventDefault();
      onStepRoom(e.key === "ArrowLeft" ? -1 : 1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onStepRoom, roomCount, rooms]);

  return (
    <MemoryRoomDialogShell
      open
      onClose={onClose}
      onPresentationChange={onPresentationChange}
      beforeEscape={beforeEscape}
      nativeFullscreen={false}
      panelProps={{
        "data-item-id": itemId,
        "data-room-id": room.id,
        "data-scene-id": room.sceneId,
        "data-room-count": roomCount,
        "data-has-video": room.videoUrl ? "true" : "false",
        "data-memory-room-study": "",
      }}
      className="problem-memory-room"
      scrimClassName="problem-memory-room__scrim"
      scrimTestId="problem-intro-scrim"
      variant="dialog"
      mode="modal"
      labelledBy={titleId}
      describedBy={descriptionId}
      closeLabel={`Close the ${label} memory room`}
      header={
        <div className="problem-memory-room__identity">
          <span className="problem-memory-room__glyph" aria-hidden="true">
            <MemoryRoomDoorGlyph />
          </span>
          <p className="problem-memory-room__eyebrow">Memory room</p>
          <h2 id={titleId}>{room.name}</h2>
          {/* The method's name answers half of recall; it waits with the plate. */}
          {solutionLabel && mode !== "recall" ? (
            <span className="problem-memory-room__variant">
              {solutionLabel}
            </span>
          ) : null}
        </div>
      }
      actions={
        <a
          className="memory-room-dialog-shell__control problem-memory-room__page-link"
          href={pageHref}
          aria-label="Open full memory room"
          title="Open this room on the Memory Rooms page"
        >
          <ExternalLink aria-hidden="true" />
        </a>
      }
    >
      {({ showExpandedContent }) => (
        <>
          <p className="sr-only" id={descriptionId}>
            {`Memory room for ${label}: ${title}. ${turn}`}
          </p>
          <Triptych
            expanded={showExpandedContent}
            turn={turn}
            room={room}
            roomCount={roomCount}
          />
        </>
      )}
    </MemoryRoomDialogShell>
  );
}

/**
 * Painting in the middle, a rail on either side.
 *
 * Left is the story: the room's one-line turn, then the depth ladder that
 * reads the painting down to the code it builds. Right is the work: the study
 * tools as labelled rows, the other paintings of this problem, and the
 * solution when it is asked for. Nothing sits under the plate — the arrows
 * and dots that page it ride on the painting itself.
 *
 * Expanded, the dialog becomes a desk: the solution takes the room under the
 * plate and the tools rail adds the study tabs.
 */
function Triptych({
  expanded,
  turn,
  room,
  roomCount,
}: Readonly<{
  expanded: boolean;
  turn: string;
  room: ProblemMemoryRoom;
  roomCount: number;
}>) {
  const { codeOpen, roomIndex } = useMemoryRoomStudy();
  const { mode, setMode } = useMemoryRoomScene();
  // The compact dialog offers no recall (no prompts, no button, no `r`), so a
  // collapse from recall must uncover the room, the way entering the full
  // plate does — otherwise the turn stays covered with no way back.
  useEffect(() => {
    if (!expanded && mode === "recall") setMode("study");
  }, [expanded, mode, setMode]);
  // Recall covers the plate; the turn is the room's own sentence, so it is
  // covered with it rather than left printed beside the answer prompts.
  const covered = mode === "recall";
  const showCompactCode = !expanded && codeOpen;
  return (
    <div
      className="problem-memory-room__triptych"
      data-expanded={expanded ? "true" : "false"}
      data-code-open={showCompactCode ? "true" : "false"}
    >
      <aside
        className="problem-memory-room__rail"
        data-rail="story"
        aria-label="Room story"
      >
        <div
          className="problem-memory-room__rail-scroll"
          data-mroom-scroller=""
        >
          <section className="problem-memory-room__turn">
            <p className="problem-memory-room__rail-eyebrow">
              <TurnQuoteGlyph className="problem-memory-room__quote" />
              The turn
            </p>
            {covered ? (
              <p className="problem-memory-room__turn-text" data-covered="true">
                Covered while you recall — say the turn from memory first.
              </p>
            ) : (
              <p className="problem-memory-room__turn-text">{turn}</p>
            )}
            <ul
              className="problem-memory-room__facts"
              aria-label="About this room"
            >
              <li>{roomKindLabel(room)}</li>
              {roomCount > 1 && roomIndex >= 0 ? (
                <li>
                  Painting {roomIndex + 1} of {roomCount}
                </li>
              ) : null}
            </ul>
          </section>
          <section className="problem-memory-room__rail-section">
            <p className="problem-memory-room__rail-eyebrow">
              <DepthLadderGlyph />
              Read it in depth
            </p>
            <MemoryRoomDepth
              layout="rail"
              className="problem-memory-room__depth"
            />
          </section>
          <MemoryRoomPlateAsides compact />
        </div>
      </aside>

      <div
        className="problem-memory-room__stage"
        data-expanded={expanded ? "true" : "false"}
      >
        <MemoryRoomStudyPlate
          caption={expanded ? "badge" : "none"}
          asides="none"
          className="problem-memory-room__media"
        />
        {expanded ? (
          <MemoryRoomStudyCode className="problem-memory-room__code" />
        ) : null}
      </div>

      <aside
        className="problem-memory-room__rail"
        data-rail="tools"
        aria-label="Study tools"
      >
        <div
          className="problem-memory-room__rail-scroll"
          data-mroom-scroller=""
        >
          <section className="problem-memory-room__rail-section">
            <p className="problem-memory-room__rail-eyebrow">
              <StudyToolsGlyph />
              Study
            </p>
            {/* While the solution holds the rail, the tools fold to a row of
                icons above it — each keeps its name and its key. */}
            <MemoryRoomStudyToolbar
              controls={expanded ? EXPANDED_CONTROLS : COMPACT_CONTROLS}
              className="problem-memory-room__tools"
              layout={showCompactCode ? "bar" : "list"}
              dense={showCompactCode}
            />
          </section>
          {showCompactCode ? <CompactCode /> : null}
          {roomCount > 1 ? (
            <section className="problem-memory-room__rail-section">
              <p className="problem-memory-room__rail-eyebrow">
                <PaintingsGlyph />
                Paintings
                <span className="problem-memory-room__rail-count">
                  {roomCount}
                </span>
              </p>
              <MemoryRoomPager />
            </section>
          ) : null}
          {expanded ? (
            <MemoryRoomStudyRail className="problem-memory-room__study-rail" />
          ) : null}
        </div>
      </aside>
    </div>
  );
}

/** The solution in the tools rail, brought into view as it opens. */
function CompactCode() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (node && typeof node.scrollIntoView === "function") {
      node.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, []);
  return (
    <div
      ref={ref}
      className="problem-memory-room__rail-section problem-memory-room__code-section"
    >
      <MemoryRoomStudyCode
        compact
        className="problem-memory-room__compact-code"
      />
    </div>
  );
}
