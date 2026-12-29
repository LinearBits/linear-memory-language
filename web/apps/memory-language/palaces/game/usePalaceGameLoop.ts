import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { listFocusables } from '@linearbits/shared/ui/focusable';
import type { PalaceDefinition } from '../palaces';
import type { HallwayTarget } from './hallwayArt';
import { startPalaceAssetPreload, startPalaceRenderLoop } from './palaceLoopController';
import {
  followerSpawnForFacing,
  isEditableTarget,
  type CanvasMetrics,
  type PalaceSimulationRefs,
  type ResolvedHallwayArt,
  type ResolvedRoomArt,
  type RoomTransition,
} from './palacePhysics';
import { createBoundedCanvasCache } from './renderer/canvasCache';
import {
  getAllArtAssetSources,
  ROOM_HEIGHT,
  ROOM_WIDTH,
  type DoorSpec,
  type Facing,
  type SceneVisual,
} from './roomArt';
import { createViewTransform, type Point, type Rect, type ViewTransform } from './roomEngine';
import type { AssetMap } from './roomRenderer';

/** Allocates all mutable DOM, simulation, and timer refs used across a PalaceGame instance. */
export function usePalaceSimulationRefs(
  worldSpawn: Point,
  initialFacing: Facing,
  walkable: Rect,
  obstacles: readonly Rect[],
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const routeStripRef = useRef<HTMLOListElement>(null);
  const roomDetailsRef = useRef<HTMLDetailsElement>(null);
  const sceneListRef = useRef<HTMLDetailsElement>(null);
  const continueDialogButtonRef = useRef<HTMLButtonElement>(null);
  const solutionAnswerRef = useRef<HTMLDivElement>(null);
  const masteryButtonRef = useRef<HTMLButtonElement>(null);
  const pressedKeysRef = useRef(new Set<string>());
  const joystickRef = useRef<Point>({ x: 0, y: 0 });
  const routeRef = useRef<Point[]>([]);
  // The exit door a click is walking to; it counts only while that route is still followed.
  const exitRouteRef = useRef<{ door: DoorSpec; route: Point[] } | null>(null);
  const playerRef = useRef<Point>({ ...worldSpawn });
  const initialBit = followerSpawnForFacing(worldSpawn, initialFacing, walkable, obstacles);
  const bitRef = useRef<Point>(initialBit);
  const velocityRef = useRef<Point>({ x: 0, y: 0 });
  const adaTrailRef = useRef<Point[]>([initialBit, { ...worldSpawn }]);
  const bitRouteRef = useRef<Point[]>([]);
  const bitTargetRef = useRef<Point>(initialBit);
  const bitRouteRefreshRef = useRef(0);
  const cameraRef = useRef<Point>({ ...worldSpawn });
  const facingRef = useRef<Facing>(initialFacing);
  const movingRef = useRef(false);
  const metricsRef = useRef<CanvasMetrics>({ width: 1, height: 1, dpr: 1 });
  const transformRef = useRef<ViewTransform>(
    createViewTransform(1, 1, ROOM_WIDTH, ROOM_HEIGHT, worldSpawn),
  );
  const nearestSceneRef = useRef<SceneVisual | null>(null);
  const nearestHallTargetRef = useRef<HallwayTarget | null>(null);
  const activeSceneRef = useRef<SceneVisual | null>(null);
  const completedRef = useRef(new Set<string>());
  const assetsRef = useRef<AssetMap>(new Map());
  const transitionRef = useRef<RoomTransition | null>(null);
  const pendingSpawnRef = useRef<Point | null>(null);
  const pendingFacingRef = useRef<Facing | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);
  const hiddenRef = useRef(typeof document !== 'undefined' && document.hidden);

  const refs = useMemo<PalaceSimulationRefs>(
    () => ({
      pressedKeysRef,
      joystickRef,
      routeRef,
      exitRouteRef,
      playerRef,
      bitRef,
      velocityRef,
      adaTrailRef,
      bitRouteRef,
      bitTargetRef,
      bitRouteRefreshRef,
      cameraRef,
      facingRef,
      movingRef,
      metricsRef,
      transformRef,
      nearestSceneRef,
      nearestHallTargetRef,
      activeSceneRef,
      completedRef,
      assetsRef,
      transitionRef,
      reducedMotionRef,
      hiddenRef,
    }),
    [],
  );

  return {
    refs,
    dom: {
      canvasRef,
      stageRef,
      dialogRef,
      routeStripRef,
      roomDetailsRef,
      sceneListRef,
      continueDialogButtonRef,
      solutionAnswerRef,
      masteryButtonRef,
    },
    pendingSpawnRef,
    pendingFacingRef,
    transitionTimerRef,
  };
}

interface UsePalaceGameLoopArgs {
  palace: PalaceDefinition;
  roomArt: ResolvedRoomArt | null;
  hallwayArt: ResolvedHallwayArt | null;
  walkable: Rect;
  obstacles: readonly Rect[];
  guidedSceneId: string | null;
  nextRoomIndex: number | null;
  activeScene: SceneVisual | null;
  answerRevealed: boolean;
  masteryOpen: boolean;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  stageRef: RefObject<HTMLDivElement | null>;
  dialogRef: RefObject<HTMLDivElement | null>;
  solutionAnswerRef: RefObject<HTMLDivElement | null>;
  masteryButtonRef: RefObject<HTMLButtonElement | null>;
  refs: PalaceSimulationRefs;
  clearMovement: () => void;
  activateNearby: () => void;
  closeDialog: () => void;
  closeMastery: () => void;
  setAssetsReady: (ready: boolean) => void;
  setAssetFailures: (failures: number) => void;
  setNearestScene: (scene: SceneVisual | null) => void;
  setNearestHallTarget: (target: HallwayTarget | null) => void;
  setAnnouncement: (text: string) => void;
  beginDoorTransition: (door: DoorSpec) => void;
  beginHallwayTransition: (target: HallwayTarget) => void;
}

/** Manages art preloading, canvas sizing, keyboard/focus traps, and the RAF physics+render loop. */
export function usePalaceGameLoop({
  palace,
  roomArt,
  hallwayArt,
  walkable,
  obstacles,
  guidedSceneId,
  nextRoomIndex,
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
}: UsePalaceGameLoopArgs) {
  const inViewRef = useRef(true);
  const masteryOpenRef = useRef(masteryOpen);
  masteryOpenRef.current = masteryOpen;
  const ensureLoopRunningRef = useRef<() => void>(() => {});
  const pauseLoopRef = useRef<() => void>(() => {});
  const drawSnapshotRef = useRef<() => void>(() => {});
  const staticRoomCacheRef = useRef<ReturnType<typeof createBoundedCanvasCache> | null>(null);
  const staticHallwayCacheRef = useRef<ReturnType<typeof createBoundedCanvasCache> | null>(null);
  if (!staticRoomCacheRef.current) staticRoomCacheRef.current = createBoundedCanvasCache(8);
  if (!staticHallwayCacheRef.current) staticHallwayCacheRef.current = createBoundedCanvasCache(8);

  useEffect(
    () => () => {
      staticRoomCacheRef.current?.clear();
      staticHallwayCacheRef.current?.clear();
    },
    [],
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => {
      refs.reducedMotionRef.current = media.matches;
    };
    updatePreference();
    media.addEventListener('change', updatePreference);
    return () => media.removeEventListener('change', updatePreference);
  }, [refs.reducedMotionRef]);

  useEffect(
    () =>
      startPalaceAssetPreload({
        sources: getAllArtAssetSources(palace.id),
        onStart: () => setAssetsReady(false),
        onComplete: (images, failures) => {
          refs.assetsRef.current = images;
          setAssetFailures(failures);
          setAssetsReady(true);
          drawSnapshotRef.current();
          ensureLoopRunningRef.current();
        },
      }),
    [palace.id, refs.assetsRef, setAssetFailures, setAssetsReady],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
      refs.metricsRef.current = {
        width: Math.max(1, rect.width),
        height: Math.max(1, rect.height),
        dpr,
      };
      canvas.width = Math.round(refs.metricsRef.current.width * dpr);
      canvas.height = Math.round(refs.metricsRef.current.height * dpr);
      drawSnapshotRef.current();
      ensureLoopRunningRef.current();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    window.addEventListener('resize', resize);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [canvasRef, refs.metricsRef, stageRef]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === 'undefined') {
      inViewRef.current = true;
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry) return;
      inViewRef.current = entry.isIntersecting;
      if (entry.isIntersecting) {
        ensureLoopRunningRef.current();
      } else {
        pauseLoopRef.current();
      }
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [stageRef]);

  useEffect(() => {
    refs.activeSceneRef.current = activeScene;
    masteryOpenRef.current = masteryOpen;
    if (activeScene !== null || masteryOpen) {
      pauseLoopRef.current();
    } else {
      ensureLoopRunningRef.current();
    }
  }, [activeScene, masteryOpen, refs.activeSceneRef]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey) return;
      const key = event.key.toLowerCase();
      if (isEditableTarget(event.target) || document.activeElement !== canvasRef.current) return;
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)) {
        event.preventDefault();
        if (!refs.activeSceneRef.current && !refs.transitionRef.current) {
          refs.routeRef.current = [];
          refs.pressedKeysRef.current.add(key);
          ensureLoopRunningRef.current();
        }
      }
      if ((key === 'e' || key === 'enter') && !event.repeat) {
        event.preventDefault();
        activateNearby();
        ensureLoopRunningRef.current();
      }
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      refs.pressedKeysRef.current.delete(event.key.toLowerCase());
    };
    const clear = () => clearMovement();
    const handleVisibility = () => {
      refs.hiddenRef.current = document.hidden;
      if (document.hidden) {
        clear();
        pauseLoopRef.current();
      } else {
        ensureLoopRunningRef.current();
      }
    };
    const handlePointerWake = () => {
      ensureLoopRunningRef.current();
    };
    refs.hiddenRef.current = document.hidden;
    const stage = stageRef.current;
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', clear);
    document.addEventListener('visibilitychange', handleVisibility);
    stage?.addEventListener('pointerdown', handlePointerWake, { passive: true });
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', clear);
      document.removeEventListener('visibilitychange', handleVisibility);
      stage?.removeEventListener('pointerdown', handlePointerWake);
    };
  }, [
    activateNearby,
    canvasRef,
    clearMovement,
    refs.activeSceneRef,
    refs.hiddenRef,
    refs.pressedKeysRef,
    refs.routeRef,
    refs.transitionRef,
    stageRef,
  ]);

  useEffect(() => {
    if (!activeScene && !masteryOpen) return;
    if (dialogRef.current) dialogRef.current.scrollTop = 0;
    const frame = window.requestAnimationFrame(() => {
      clearMovement();
      if (dialogRef.current) dialogRef.current.scrollTop = 0;
      // Focus the dialog top without scrolling so short viewports never jump
      // past the title and close button down to the offscreen Reveal control.
      if (activeScene) dialogRef.current?.focus({ preventScroll: true });
      else masteryButtonRef.current?.focus({ preventScroll: true });
    });
    const handleDialogKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (activeScene) closeDialog();
        else closeMastery();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = listFocusables(dialogRef.current);
      if (focusable.length === 0) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      if (!dialogRef.current.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
      if (
        event.shiftKey &&
        (document.activeElement === first || document.activeElement === dialogRef.current)
      ) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleDialogKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', handleDialogKeyDown);
    };
  }, [
    activeScene,
    clearMovement,
    closeDialog,
    closeMastery,
    dialogRef,
    masteryButtonRef,
    masteryOpen,
  ]);

  useEffect(() => {
    if (!activeScene || !answerRevealed) return;
    const frame = window.requestAnimationFrame(() => {
      solutionAnswerRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeScene, answerRevealed, solutionAnswerRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const controller = startPalaceRenderLoop({
      canvas,
      context,
      palace,
      roomArt,
      hallwayArt,
      walkable,
      obstacles,
      guidedSceneId,
      nextRoomIndex,
      refs,
      staticRoomCache: staticRoomCacheRef.current!,
      staticHallwayCache: staticHallwayCacheRef.current!,
      shouldPause: () =>
        refs.hiddenRef.current ||
        !inViewRef.current ||
        refs.activeSceneRef.current !== null ||
        masteryOpenRef.current,
      setNearestScene,
      setNearestHallTarget,
      setAnnouncement,
      beginDoorTransition,
      beginHallwayTransition,
    });
    ensureLoopRunningRef.current = controller.ensureLoopRunning;
    pauseLoopRef.current = controller.pauseLoop;
    drawSnapshotRef.current = controller.drawSnapshot;
    return () => {
      controller.dispose();
      ensureLoopRunningRef.current = () => {};
      pauseLoopRef.current = () => {};
      drawSnapshotRef.current = () => {};
    };
  }, [
    beginDoorTransition,
    beginHallwayTransition,
    canvasRef,
    guidedSceneId,
    hallwayArt,
    nextRoomIndex,
    obstacles,
    palace,
    refs,
    roomArt,
    setAnnouncement,
    setNearestHallTarget,
    setNearestScene,
    walkable,
  ]);
}
