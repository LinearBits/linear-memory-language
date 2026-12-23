import type { PalaceDefinition } from '../palaces';
import type { HallwayTarget } from './hallwayArt';
import { renderHallway } from './hallwayRenderer';
import {
  stepPalaceSimulation,
  type PalaceSimulationRefs,
  type ResolvedHallwayArt,
  type ResolvedRoomArt,
} from './palacePhysics';
import type { BoundedCanvasCache } from './renderer/canvasCache';
import { ROOM_HEIGHT, ROOM_WIDTH, type DoorSpec, type SceneVisual } from './roomArt';
import { createViewTransform, type Rect } from './roomEngine';
import { renderRoom } from './roomRenderer';

export interface StartPalaceAssetPreloadArgs {
  readonly sources: readonly string[];
  readonly onStart: () => void;
  readonly onComplete: (images: Map<string, HTMLImageElement>, failures: number) => void;
}

/** Preloads palace art images on a macrotask and ignores late completion after cleanup. */
export function startPalaceAssetPreload({
  sources,
  onStart,
  onComplete,
}: StartPalaceAssetPreloadArgs): () => void {
  let stopped = false;
  const load = async () => {
    onStart();
    const images = new Map<string, HTMLImageElement>();
    let failures = 0;
    await Promise.all(
      sources.map(
        (src) =>
          new Promise<void>((resolve) => {
            const image = new Image();
            image.decoding = 'async';
            image.onload = () => {
              images.set(src, image);
              resolve();
            };
            image.onerror = () => {
              failures += 1;
              resolve();
            };
            image.src = src;
          }),
      ),
    );
    if (stopped) return;
    onComplete(images, failures);
  };
  const timer = window.setTimeout(() => void load(), 0);
  return () => {
    stopped = true;
    window.clearTimeout(timer);
  };
}

export interface PalaceRenderLoopController {
  readonly ensureLoopRunning: () => void;
  readonly pauseLoop: () => void;
  readonly drawSnapshot: () => void;
  readonly dispose: () => void;
}

export interface StartPalaceRenderLoopArgs {
  readonly canvas: HTMLCanvasElement;
  readonly context: CanvasRenderingContext2D;
  readonly palace: PalaceDefinition;
  readonly roomArt: ResolvedRoomArt | null;
  readonly hallwayArt: ResolvedHallwayArt | null;
  readonly walkable: Rect;
  readonly obstacles: readonly Rect[];
  readonly guidedSceneId: string | null;
  readonly nextRoomIndex: number | null;
  readonly refs: PalaceSimulationRefs;
  readonly staticRoomCache: BoundedCanvasCache;
  readonly staticHallwayCache: BoundedCanvasCache;
  readonly shouldPause: () => boolean;
  readonly setNearestScene: (scene: SceneVisual | null) => void;
  readonly setNearestHallTarget: (target: HallwayTarget | null) => void;
  readonly setAnnouncement: (text: string) => void;
  readonly beginDoorTransition: (door: DoorSpec) => void;
  readonly beginHallwayTransition: (target: HallwayTarget) => void;
}

/** Runs the physics + 2D canvas render loop until `dispose()` is called. */
export function startPalaceRenderLoop({
  palace,
  context,
  roomArt,
  hallwayArt,
  walkable,
  obstacles,
  guidedSceneId,
  nextRoomIndex,
  refs,
  staticRoomCache,
  staticHallwayCache,
  shouldPause,
  setNearestScene,
  setNearestHallTarget,
  setAnnouncement,
  beginDoorTransition,
  beginHallwayTransition,
}: StartPalaceRenderLoopArgs): PalaceRenderLoopController {
  let frame = 0;
  let running = true;
  let lastTime = performance.now();

  const renderFrame = (time: number, deltaSeconds: number) => {
    stepPalaceSimulation({
      time,
      deltaSeconds,
      refs,
      walkable,
      obstacles,
      roomArt,
      hallwayArt,
      setNearestScene,
      setNearestHallTarget,
      setAnnouncement,
      beginDoorTransition,
      beginHallwayTransition,
    });

    const { width, height, dpr } = refs.metricsRef.current;
    const transform = createViewTransform(
      width,
      height,
      ROOM_WIDTH,
      ROOM_HEIGHT,
      refs.cameraRef.current,
    );
    refs.transformRef.current = transform;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, width, height);
    context.fillStyle = palace.palette.background;
    context.fillRect(0, 0, width, height);
    context.save();
    context.translate(transform.offsetX, transform.offsetY);
    context.scale(transform.scale, transform.scale);
    const characterState = {
      player: refs.playerRef.current,
      bit: refs.bitRef.current,
      facing: refs.facingRef.current,
      moving: refs.movingRef.current,
      assets: refs.assetsRef.current,
      time,
      reducedMotion: refs.reducedMotionRef.current,
    };
    if (roomArt) {
      renderRoom(context, {
        palace,
        roomArt,
        ...characterState,
        completed: refs.completedRef.current,
        nearestSceneId: refs.nearestSceneRef.current?.scene.id ?? null,
        guidedSceneId,
        routeDestination: refs.routeRef.current.at(-1) ?? null,
        staticCache: staticRoomCache,
      });
    } else if (hallwayArt) {
      renderHallway(context, {
        palace,
        hallwayArt,
        ...characterState,
        completed: refs.completedRef.current,
        nearestTargetId: refs.nearestHallTargetRef.current?.id ?? null,
        guidedRoomIndex: nextRoomIndex,
        routeDestination: refs.routeRef.current.at(-1) ?? null,
        staticCache: staticHallwayCache,
      });
    }
    context.restore();
  };

  const update = (time: number) => {
    frame = 0;
    if (!running) return;
    const deltaSeconds = Math.min(0.034, Math.max(0, (time - lastTime) / 1000));
    lastTime = time;
    renderFrame(time, deltaSeconds);
    if (!shouldPause()) {
      frame = window.requestAnimationFrame(update);
    }
  };

  const ensureLoopRunning = () => {
    if (!running || frame !== 0 || shouldPause()) return;
    lastTime = performance.now();
    frame = window.requestAnimationFrame(update);
  };

  const pauseLoop = () => {
    if (frame !== 0 && shouldPause()) {
      window.cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  const drawSnapshot = () => {
    if (running) renderFrame(performance.now(), 0);
  };

  const dispose = () => {
    running = false;
    if (frame !== 0) {
      window.cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  renderFrame(lastTime, 0);
  ensureLoopRunning();

  return { ensureLoopRunning, pauseLoop, drawSnapshot, dispose };
}
