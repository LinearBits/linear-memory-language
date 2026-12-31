import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import type { PalaceDefinition } from '../palaces';
import { readCompletedScenes, subscribeSceneHydration, writeCompletedScenes } from '../progress';
import { subscribeAccountSession } from '@/lib/session/accountSession';
import { hallwayObstacles, resolveHallwayArt, type HallwayTarget } from './hallwayArt';
import {
  getInitialHallwayDestination,
  type PalaceDestination,
  type PalaceLocation,
} from './palaceNavigation';
import { resolveRoomArt, roomObstacles, type DoorSpec, type SceneVisual } from './roomArt';
import { screenToRoom, type Point } from './roomEngine';
import { getRoomTransitionDuration } from './roomState';
import {
  followerSpawnForFacing,
  resolvePointerWaypoint,
  type RoomTransition,
} from './palacePhysics';
import { derivePalaceHudMeta, PalaceHudOverlays } from './PalaceHudOverlays';
import { PalaceMasteryDialog, PalaceSceneDialog } from './PalaceSceneDialog';
import { usePalaceGameLoop, usePalaceSimulationRefs } from './usePalaceGameLoop';
import { usePalaceMastery } from './usePalaceMastery';

type PalaceGameProps = {
  palace: PalaceDefinition;
  onExit: () => void;
  /** Off when the page around the game already has a way back. */
  showExit?: boolean | undefined;
};

function PalaceGameComponent({ palace, onExit, showExit = true }: PalaceGameProps) {
  const initialDestination = useMemo(() => getInitialHallwayDestination(), []);
  const [location, setLocation] = useState<PalaceLocation>(initialDestination.location);
  const roomIndex = location.kind === 'room' ? location.roomIndex : null;
  const roomArt = useMemo(
    () => (roomIndex === null ? null : resolveRoomArt(palace, roomIndex)),
    [palace, roomIndex],
  );
  const hallwayArt = useMemo(
    () => (location.kind === 'hallway' ? resolveHallwayArt(palace, location.wingIndex) : null),
    [location, palace],
  );
  const obstacles = useMemo(
    () => (roomArt ? roomObstacles(roomArt) : hallwayArt ? hallwayObstacles(hallwayArt) : []),
    [hallwayArt, roomArt],
  );
  const walkable = useMemo(
    () =>
      roomArt?.walkable ??
      hallwayArt?.walkable ?? {
        x: 64,
        y: 318,
        width: 1152,
        height: 352,
      },
    [hallwayArt, roomArt],
  );
  const worldSpawn = useMemo(() => roomArt?.spawn ?? hallwayArt?.spawn ?? initialDestination.spawn, [hallwayArt, initialDestination.spawn, roomArt]);
  const worldKey = roomArt ? `room:${roomArt.room.id}` : `hallway:${hallwayArt?.wingIndex ?? 0}`;
  const allScenes = useMemo(
    () => palace.rooms.flatMap((room, nextRoomIndex) => room.scenes.map((scene) => ({ scene, room, roomIndex: nextRoomIndex }))),
    [palace],
  );
  const { refs, dom, pendingSpawnRef, pendingFacingRef, transitionTimerRef } =
    usePalaceSimulationRefs(worldSpawn, initialDestination.facing, walkable, obstacles);
  const { canvasRef, stageRef, dialogRef, routeStripRef, roomDetailsRef, sceneListRef, continueDialogButtonRef, solutionAnswerRef, masteryButtonRef } = dom;
  const { pressedKeysRef, joystickRef, routeRef, exitRouteRef, playerRef, bitRef, velocityRef, adaTrailRef, bitRouteRef, bitTargetRef, bitRouteRefreshRef, cameraRef, facingRef, movingRef, transformRef, nearestSceneRef, nearestHallTargetRef, activeSceneRef, completedRef, transitionRef, reducedMotionRef } = refs;

  const [nearestScene, setNearestScene] = useState<SceneVisual | null>(null);
  const [nearestHallTarget, setNearestHallTarget] = useState<HallwayTarget | null>(null);
  const [activeScene, setActiveScene] = useState<SceneVisual | null>(null);
  const [completedScenes, setCompletedScenes] = useState<Set<string>>(new Set());
  const [answerRevealed, setAnswerRevealed] = useState(false);
  const [joystickVisual, setJoystickVisual] = useState<Point>({ x: 0, y: 0 });
  const [transition, setTransition] = useState<RoomTransition | null>(null);
  const [assetsReady, setAssetsReady] = useState(false);
  const [assetFailures, setAssetFailures] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const [saveFailed, setSaveFailed] = useState(false);
  const [masteryOpen, setMasteryOpen] = usePalaceMastery(
    allScenes.length > 0 && completedScenes.size >= allScenes.length,
  );
  const [visitedRooms, setVisitedRooms] = useState<Set<number>>(() => new Set());

  const nextScene = useMemo(
    () => allScenes.find(({ scene }) => !completedScenes.has(scene.id)) ?? null,
    [allScenes, completedScenes],
  );
  const guidedSceneId =
    roomIndex !== null && nextScene?.roomIndex === roomIndex ? nextScene.scene.id : null;
  const currentRoomCompleted = roomArt
    ? roomArt.room.scenes.filter((scene) => completedScenes.has(scene.id)).length
    : hallwayArt
      ? hallwayArt.doors.reduce(
          (total, door) =>
            total + door.room.scenes.filter((scene) => completedScenes.has(scene.id)).length,
          0,
        )
      : 0;
  const progressPercent = allScenes.length
    ? Math.round((completedScenes.size / allScenes.length) * 100)
    : 0;
  const activeRemembered = activeScene ? completedScenes.has(activeScene.scene.id) : false;

  const clearMovement = useCallback(() => {
    pressedKeysRef.current.clear();
    joystickRef.current = { x: 0, y: 0 };
    routeRef.current = [];
    velocityRef.current = { x: 0, y: 0 };
    bitRouteRef.current = [];
    movingRef.current = false;
    setJoystickVisual({ x: 0, y: 0 });
  }, []);

  const closeDialog = useCallback(() => {
    setActiveScene(null);
    setAnswerRevealed(false);
    window.requestAnimationFrame(() => canvasRef.current?.focus());
  }, []);

  const closeMastery = useCallback(() => {
    setMasteryOpen(false);
    window.requestAnimationFrame(() => canvasRef.current?.focus());
  }, []);

  const openScene = useCallback(
    (scene: SceneVisual) => {
      if (activeSceneRef.current || transitionRef.current) return;
      clearMovement();
      roomDetailsRef.current?.removeAttribute('open');
      sceneListRef.current?.removeAttribute('open');
      setActiveScene(scene);
      setAnswerRevealed(false);
      setAnnouncement(`Opened ${scene.scene.title} at the ${scene.kind}`);
    },
    [clearMovement],
  );

  const openNearbyScene = useCallback(() => {
    const scene = nearestSceneRef.current;
    if (scene) openScene(scene);
  }, [openScene]);

  const beginTransition = useCallback(
    (
      destination: PalaceDestination,
      targetName: string,
      direction: RoomTransition['direction'],
      kicker: string,
    ) => {
      if (transitionRef.current || activeSceneRef.current) return;
      clearMovement();
      const nextTransition: RoomTransition = {
        direction,
        destination,
        targetName,
        kicker,
      };
      transitionRef.current = nextTransition;
      pendingSpawnRef.current = { ...destination.spawn };
      pendingFacingRef.current = destination.facing;
      setTransition(nextTransition);
      setAnnouncement(`${kicker}: ${targetName}`);
      const duration = getRoomTransitionDuration(reducedMotionRef.current);
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      transitionTimerRef.current = window.setTimeout(() => {
        if (destination.location.kind === 'room') {
          const destinationRoomIndex = destination.location.roomIndex;
          setVisitedRooms((previous) => {
            const next = new Set(previous);
            next.add(destinationRoomIndex);
            return next;
          });
        }
        setLocation(destination.location);
        setTransition(null);
        transitionTimerRef.current = null;
      }, duration);
    },
    [clearMovement],
  );

  const beginDoorTransition = useCallback(
    (door: DoorSpec) =>
      beginTransition(door.destination, `${palace.name} Hallway`, door.side, 'Back to the hallway'),
    [beginTransition, palace.name],
  );

  const beginHallwayTransition = useCallback(
    (target: HallwayTarget) => {
      if (target.kind === 'room-door') {
        beginTransition(target.destination, target.room.name, target.side, 'Entering room');
        return;
      }
      beginTransition(
        target.destination,
        `Hallway wing ${target.targetWingIndex + 1}`,
        target.direction,
        'Along the hallway',
      );
    },
    [beginTransition],
  );

  const activateNearby = useCallback(() => {
    const hallTarget = nearestHallTargetRef.current;
    if (hallTarget) {
      beginHallwayTransition(hallTarget);
      return;
    }
    openNearbyScene();
  }, [beginHallwayTransition, openNearbyScene]);

  const rememberActiveScene = useCallback(() => {
    if (!activeScene) return;
    const next = new Set(completedRef.current).add(activeScene.scene.id);
    completedRef.current = next;
    const saved = writeCompletedScenes(palace.id, next);
    setCompletedScenes(next);
    setSaveFailed(!saved);
    setAnnouncement(
      saved
        ? `${activeScene.scene.title} remembered`
        : `${activeScene.scene.title} remembered for this visit only: this browser could not save it`,
    );
    // The button just pressed turns off, which would drop focus out of the dialog.
    window.requestAnimationFrame(() => continueDialogButtonRef.current?.focus());
  }, [activeScene, continueDialogButtonRef, palace.id]);

  const cancelTransition = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    transitionRef.current = null;
  }, []);

  const replayPalace = useCallback(() => {
    cancelTransition();
    setTransition(null);
    const saved = writeCompletedScenes(palace.id, []);
    completedRef.current = new Set();
    setCompletedScenes(new Set());
    setSaveFailed(!saved);
    setMasteryOpen(false);
    setVisitedRooms(new Set());
    pendingSpawnRef.current = { ...initialDestination.spawn };
    pendingFacingRef.current = initialDestination.facing;
    setLocation(initialDestination.location);
    setAnnouncement(`${palace.name} is ready to walk again${saved ? '' : ', but this reset was not saved'}`);
    window.requestAnimationFrame(() => canvasRef.current?.focus());
  }, [cancelTransition, initialDestination, palace.id, palace.name]);

  useEffect(() => {
    completedRef.current = completedScenes;
  }, [completedScenes]);

  useEffect(() => {
    activeSceneRef.current = activeScene;
  }, [activeScene]);

  useEffect(() => {
    const strip = routeStripRef.current;
    const current = strip?.querySelector<HTMLElement>("[aria-current='step']");
    if (!strip || !current) return;
    strip.scrollTo({
      left: current.offsetLeft - strip.clientWidth / 2 + current.clientWidth / 2,
      behavior: reducedMotionRef.current ? 'auto' : 'smooth',
    });
  }, [roomIndex]);

  useEffect(() => {
    cancelTransition();
    const frame = window.requestAnimationFrame(() => {
      const loaded = readCompletedScenes(palace);
      completedRef.current = loaded;
      setCompletedScenes(loaded);
      setSaveFailed(false);
      setTransition(null);
      setMasteryOpen(false);
      setVisitedRooms(new Set());
      pendingSpawnRef.current = { ...initialDestination.spawn };
      pendingFacingRef.current = initialDestination.facing;
      setLocation(initialDestination.location);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [cancelTransition, initialDestination, palace]);

  useEffect(() => {
    const reload = () => {
      const loaded = readCompletedScenes(palace);
      completedRef.current = loaded;
      setCompletedScenes(loaded);
    };
    const stops = [subscribeAccountSession(reload), subscribeSceneHydration(palace, reload)];
    return () => stops.forEach((stop) => stop());
  }, [palace]);

  useEffect(() => {
    const spawn = pendingSpawnRef.current ?? worldSpawn;
    const facing = pendingFacingRef.current ?? initialDestination.facing;
    pendingSpawnRef.current = null;
    pendingFacingRef.current = null;
    const bitSpawn = followerSpawnForFacing(spawn, facing, walkable, obstacles);
    playerRef.current = { ...spawn };
    bitRef.current = bitSpawn;
    velocityRef.current = { x: 0, y: 0 };
    adaTrailRef.current = [bitSpawn, { ...spawn }];
    bitRouteRef.current = [];
    bitTargetRef.current = bitSpawn;
    bitRouteRefreshRef.current = 0;
    cameraRef.current = { ...spawn };
    facingRef.current = facing;
    transitionRef.current = null;
    routeRef.current = [];
    nearestSceneRef.current = null;
    nearestHallTargetRef.current = null;
    const frame = window.requestAnimationFrame(() => {
      setNearestScene(null);
      setNearestHallTarget(null);
      setAnnouncement(
        roomArt
          ? `Entered ${roomArt.room.name}. ${roomArt.room.description}`
          : `Entered ${hallwayArt?.title ?? `${palace.name} Hallway`}. Doors on both sides connect every room.`,
      );
      canvasRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [
    hallwayArt,
    initialDestination.facing,
    obstacles,
    palace.name,
    roomArt,
    walkable,
    worldKey,
    worldSpawn,
  ]);

  useEffect(
    () => () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    },
    [],
  );

  usePalaceGameLoop({
    palace,
    roomArt,
    hallwayArt,
    walkable,
    obstacles,
    guidedSceneId,
    nextRoomIndex: nextScene?.roomIndex ?? null,
    activeScene,
    answerRevealed,
    masteryOpen,
    canvasRef,
    stageRef,
    dialogRef,
    solutionAnswerRef,
    masteryButtonRef,
    refs,
    clearMovement,
    activateNearby,
    closeDialog,
    closeMastery,
    setAssetsReady,
    setAssetFailures,
    setNearestScene,
    setNearestHallTarget,
    setAnnouncement,
    beginDoorTransition,
    beginHallwayTransition,
  });

  const setWaypointFromPointer = useCallback(
    (event: ReactPointerEvent<HTMLCanvasElement>) => {
      if (event.button !== 0 || activeSceneRef.current || transitionRef.current) return;
      event.currentTarget.focus();
      const rect = event.currentTarget.getBoundingClientRect();
      const roomPoint = screenToRoom(
        { x: event.clientX - rect.left, y: event.clientY - rect.top },
        transformRef.current,
      );
      const outcome = resolvePointerWaypoint({
        roomPoint,
        player: playerRef.current,
        walkable,
        obstacles,
        hallwayArt,
        roomArt,
      });
      if (!outcome) return;
      if (outcome.kind === 'hall-target') {
        beginHallwayTransition(outcome.target);
        return;
      }
      if (outcome.kind === 'open-scene') {
        openScene(outcome.scene);
        return;
      }
      routeRef.current = outcome.route;
      if (outcome.exitDoor) {
        exitRouteRef.current = { door: outcome.exitDoor, route: outcome.route };
      }
      setAnnouncement(outcome.announcement);
    },
    [beginHallwayTransition, hallwayArt, obstacles, openScene, roomArt, walkable],
  );

  const updateJoystick = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (activeSceneRef.current || transitionRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const radius = rect.width * 0.34;
    let x = event.clientX - (rect.left + rect.width / 2);
    let y = event.clientY - (rect.top + rect.height / 2);
    const magnitude = Math.hypot(x, y);
    if (magnitude > radius) {
      x = (x / magnitude) * radius;
      y = (y / magnitude) * radius;
    }
    joystickRef.current = { x: x / radius, y: y / radius };
    routeRef.current = [];
    setJoystickVisual({ x, y });
  }, []);

  const beginJoystick = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (activeSceneRef.current || transitionRef.current) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      canvasRef.current?.focus();
      updateJoystick(event);
    },
    [updateJoystick],
  );

  const endJoystick = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    joystickRef.current = { x: 0, y: 0 };
    setJoystickVisual({ x: 0, y: 0 });
  }, []);

  const joystickStyle = {
    transform: `translate3d(${joystickVisual.x}px, ${joystickVisual.y}px, 0)`,
  } satisfies CSSProperties;

  const {
    worldTitle,
    worldSubtitle,
    worldDescription,
    worldAccent,
    worldMemoryTotal,
    guideHint,
    nearbyActionReady,
    nearbyActionLabel,
  } = derivePalaceHudMeta({
    palace,
    roomIndex,
    roomArt,
    hallwayArt,
    nextScene,
    nearestScene,
    nearestHallTarget,
  });

  return (
    <div className="palace-game" data-palace={palace.id} data-location={location.kind}>
      <div className="palace-game__stage" ref={stageRef}>
        <canvas
          ref={canvasRef}
          className="palace-game__canvas"
          onPointerDown={setWaypointFromPointer}
          tabIndex={0}
          role="application"
          aria-label={`${palace.name}. ${worldTitle}. Walk Ada with W A S D, arrow keys, click, tap, or the joystick. Press E near ${hallwayArt ? 'a doorway' : 'an object'}.`}
        />

        <PalaceHudOverlays
          palace={palace}
          roomIndex={roomIndex}
          roomArt={roomArt}
          hallwayArt={hallwayArt}
          worldKey={worldKey}
          worldTitle={worldTitle}
          worldSubtitle={worldSubtitle}
          worldDescription={worldDescription}
          worldAccent={worldAccent}
          worldMemoryTotal={worldMemoryTotal}
          currentRoomCompleted={currentRoomCompleted}
          totalScenes={allScenes.length}
          completedScenes={completedScenes}
          progressPercent={progressPercent}
          visitedRooms={visitedRooms}
          nextSceneTitle={nextScene?.scene.title ?? null}
          guideHint={guideHint}
          routeStripRef={routeStripRef}
          roomDetailsRef={roomDetailsRef}
          sceneListRef={sceneListRef}
          joystickStyle={joystickStyle}
          nearbyActionReady={nearbyActionReady}
          nearbyActionLabel={nearbyActionLabel}
          nearestHallTarget={nearestHallTarget}
          nearestScene={nearestScene}
          assetsReady={assetsReady}
          assetFailures={assetFailures}
          transition={transition}
          announcement={announcement}
          onExit={showExit ? onExit : undefined}
          onOpenScene={openScene}
          onBeginHallwayTransition={beginHallwayTransition}
          onActivateNearby={activateNearby}
          onBeginJoystick={beginJoystick}
          onUpdateJoystick={updateJoystick}
          onEndJoystick={endJoystick}
        />
      </div>

      {activeScene && roomArt ? (
        <PalaceSceneDialog
          activeScene={activeScene}
          roomName={roomArt.room.name}
          activeRemembered={activeRemembered}
          saveFailed={saveFailed}
          answerRevealed={answerRevealed}
          dialogRef={dialogRef}
          continueDialogButtonRef={continueDialogButtonRef}
          solutionAnswerRef={solutionAnswerRef}
          onRevealAnswer={() => setAnswerRevealed(true)}
          onRemember={rememberActiveScene}
          onClose={closeDialog}
        />
      ) : null}

      {masteryOpen && !activeScene ? (
        <PalaceMasteryDialog
          palaceName={palace.name}
          sceneCount={allScenes.length}
          dialogRef={dialogRef}
          masteryButtonRef={masteryButtonRef}
          onContinue={closeMastery}
          onReplay={replayPalace}
          onExit={onExit}
        />
      ) : null}
    </div>
  );
}

const PalaceGame = memo(
  PalaceGameComponent,
  (previous, next) =>
    previous.palace.id === next.palace.id &&
    previous.onExit === next.onExit &&
    previous.showExit === next.showExit,
);

export default PalaceGame;
