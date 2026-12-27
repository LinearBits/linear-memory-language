import type { CSSProperties, PointerEvent as ReactPointerEvent, RefObject } from 'react';
import type { PalaceDefinition } from '../palaces';
import type { HallwayTarget } from './hallwayArt';
import { getHallDoorAddress } from './palaceNavigation';
import type { ResolvedHallwayArt, ResolvedRoomArt, RoomTransition } from './palacePhysics';
import type { SceneVisual } from './roomArt';

/** Derives HUD labels, guided route hints, and proximity action copy for the active room or hallway. */
export function derivePalaceHudMeta({
  palace,
  roomIndex,
  roomArt,
  hallwayArt,
  nextScene,
  nearestScene,
  nearestHallTarget,
}: {
  palace: PalaceDefinition;
  roomIndex: number | null;
  roomArt: ResolvedRoomArt | null;
  hallwayArt: ResolvedHallwayArt | null;
  nextScene: { scene: { id: string; title: string }; roomIndex: number } | null;
  nearestScene: SceneVisual | null;
  nearestHallTarget: HallwayTarget | null;
}) {
  const hallwaySceneTotal = hallwayArt
    ? hallwayArt.doors.reduce((total, door) => total + door.room.scenes.length, 0)
    : 0;
  const worldTitle = roomArt?.room.name ?? hallwayArt?.title ?? palace.name;
  const worldSubtitle = roomArt?.room.subtitle ?? hallwayArt?.subtitle ?? 'Palace hallway';
  const worldDescription =
    roomArt?.room.description ??
    'A central walkable hall with lesson rooms on the left and right. Enter any marked doorway and return here when you finish.';
  const worldAccent = roomArt?.room.accent ?? palace.palette.glow;
  const worldMemoryTotal = roomArt?.room.scenes.length ?? hallwaySceneTotal;
  const guidedHallDoor = hallwayArt?.doors.find(
    (door) => door.address.roomIndex === nextScene?.roomIndex,
  );
  const nextDoorAddress = nextScene ? getHallDoorAddress(nextScene.roomIndex) : null;
  const guideHint = nextScene
    ? roomArt
      ? nextScene.roomIndex === roomIndex
        ? `Find the ${roomArt.scenes.find((scene) => scene.scene.id === nextScene.scene.id)?.kind ?? 'memory object'}`
        : `Return to the hallway, then find Room ${nextScene.roomIndex + 1}`
      : guidedHallDoor
        ? `Find the ${guidedHallDoor.side} door · Room ${guidedHallDoor.address.roomIndex + 1}`
        : `${(nextDoorAddress?.wingIndex ?? 0) < (hallwayArt?.wingIndex ?? 0) ? 'Return' : 'Continue'} to hallway wing ${(nextDoorAddress?.wingIndex ?? 0) + 1}`
    : 'Every object has released its memory.';
  const nearbyActionReady = Boolean(nearestScene || nearestHallTarget);
  const nearbyActionLabel = nearestHallTarget
    ? nearestHallTarget.kind === 'room-door'
      ? `Enter ${nearestHallTarget.room.name}`
      : nearestHallTarget.label
    : nearestScene
      ? `Use ${nearestScene.kind}`
      : hallwayArt
        ? 'Move closer to a doorway'
        : 'Move closer to an object';

  return {
    worldTitle,
    worldSubtitle,
    worldDescription,
    worldAccent,
    worldMemoryTotal,
    guideHint,
    nearbyActionReady,
    nearbyActionLabel,
  };
}

interface PalaceHudOverlaysProps {
  palace: PalaceDefinition;
  roomIndex: number | null;
  roomArt: ResolvedRoomArt | null;
  hallwayArt: ResolvedHallwayArt | null;
  worldKey: string;
  worldTitle: string;
  worldSubtitle: string;
  worldDescription: string;
  worldAccent: string;
  worldMemoryTotal: number;
  currentRoomCompleted: number;
  totalScenes: number;
  completedScenes: ReadonlySet<string>;
  progressPercent: number;
  visitedRooms: ReadonlySet<number>;
  nextSceneTitle: string | null;
  guideHint: string;
  routeStripRef: RefObject<HTMLOListElement | null>;
  roomDetailsRef: RefObject<HTMLDetailsElement | null>;
  sceneListRef: RefObject<HTMLDetailsElement | null>;
  joystickStyle: CSSProperties;
  nearbyActionReady: boolean;
  nearbyActionLabel: string;
  nearestHallTarget: HallwayTarget | null;
  nearestScene: SceneVisual | null;
  assetsReady: boolean;
  assetFailures: number;
  transition: RoomTransition | null;
  announcement: string;
  /** Left out when the page around the game already has a way back. */
  onExit: (() => void) | undefined;
  onOpenScene: (scene: SceneVisual) => void;
  onBeginHallwayTransition: (target: HallwayTarget) => void;
  onActivateNearby: () => void;
  onBeginJoystick: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onUpdateJoystick: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onEndJoystick: (event: ReactPointerEvent<HTMLDivElement>) => void;
}

/** Top navigation bar, room metadata drawers, guided route card, touch joystick, and live banners. */
export function PalaceHudOverlays({
  palace,
  roomIndex,
  roomArt,
  hallwayArt,
  worldKey,
  worldTitle,
  worldSubtitle,
  worldDescription,
  worldAccent,
  worldMemoryTotal,
  currentRoomCompleted,
  totalScenes,
  completedScenes,
  progressPercent,
  visitedRooms,
  nextSceneTitle,
  guideHint,
  routeStripRef,
  roomDetailsRef,
  sceneListRef,
  joystickStyle,
  nearbyActionReady,
  nearbyActionLabel,
  nearestHallTarget,
  nearestScene,
  assetsReady,
  assetFailures,
  transition,
  announcement,
  onExit,
  onOpenScene,
  onBeginHallwayTransition,
  onActivateNearby,
  onBeginJoystick,
  onUpdateJoystick,
  onEndJoystick,
}: PalaceHudOverlaysProps) {
  return (
    <>
      <header className="palace-game__topbar">
        {onExit ? (
          <button
            tabIndex={0}
            className="palace-game__exit"
            type="button"
            onClick={onExit}
            aria-label="Return to palace gallery"
            title="Palace gallery"
          >
            <span aria-hidden="true">←</span>
            <span>Palace gallery</span>
          </button>
        ) : (
          <span />
        )}
        <div className="palace-game__identity">
          <span>
            {hallwayArt
              ? hallwayArt.subtitle
              : `${roomArt?.identity.roomLabel ?? 'Room'} ${(roomIndex ?? 0) + 1} of ${palace.rooms.length}`}
          </span>
          <strong>{worldTitle}</strong>
          <ol ref={routeStripRef} className="palace-game__route" aria-label="Palace room route">
            {palace.rooms.map((room, index) => (
              <li
                key={room.id}
                className={
                  index === roomIndex ? 'is-current' : visitedRooms.has(index) ? 'is-visited' : ''
                }
                aria-current={index === roomIndex ? 'step' : undefined}
                title={room.name}
              >
                <span>{index + 1}</span>
              </li>
            ))}
          </ol>
        </div>
        <div
          className="palace-game__progress"
          role="progressbar"
          aria-label="Scenes remembered"
          aria-valuemin={0}
          aria-valuemax={totalScenes}
          aria-valuenow={completedScenes.size}
        >
          <span className="palace-game__progress-count">
            {completedScenes.size}
            <small> / {totalScenes}</small>
          </span>
          <span className="palace-game__progress-track" aria-hidden="true">
            <span style={{ width: `${progressPercent}%` }} />
          </span>
        </div>
      </header>

      <details
        key={worldKey}
        ref={roomDetailsRef}
        className="palace-game__room-hud"
        onToggle={(event) => {
          if (event.currentTarget.open) sceneListRef.current?.removeAttribute('open');
        }}
      >
        <summary>
          <span>
            <span className="palace-game__room-number">{worldSubtitle}</span>
            <h2>{worldTitle}</h2>
          </span>
          <span
            className="palace-game__room-count"
            aria-label={`${currentRoomCompleted} of ${worldMemoryTotal} objects remembered`}
          >
            {currentRoomCompleted}/{worldMemoryTotal}
          </span>
        </summary>
        <div className="palace-game__room-details" aria-live="polite">
          <p>{worldDescription}</p>
          <div className="palace-game__room-meta">
            <span className="palace-game__room-swatch" style={{ backgroundColor: worldAccent }} />
            <span>
              {currentRoomCompleted} of {worldMemoryTotal} objects remembered
            </span>
          </div>
        </div>
      </details>

      <aside className="palace-game__guide" aria-label="Guided route">
        <span className="palace-game__guide-kicker">Follow the gold thread</span>
        {nextSceneTitle ? (
          <>
            <strong>{nextSceneTitle}</strong>
            <span>{guideHint}</span>
          </>
        ) : (
          <>
            <strong>Palace mastered</strong>
            <span>Every object has released its memory.</span>
          </>
        )}
      </aside>

      <details
        key={`${worldKey}-objects`}
        ref={sceneListRef}
        className="palace-game__scene-list"
        onToggle={(event) => {
          if (event.currentTarget.open) roomDetailsRef.current?.removeAttribute('open');
        }}
      >
        <summary title={hallwayArt ? 'Hallway doors' : 'Room objects'}>
          <span>{hallwayArt ? 'Hallway doors' : 'Room objects'}</span>
          <span aria-hidden="true">{hallwayArt?.doors.length ?? roomArt?.scenes.length ?? 0}</span>
        </summary>
        <div>
          {hallwayArt ? (
            <>
              {hallwayArt.doors.map((door) => (
                <button
                  tabIndex={0}
                  key={door.id}
                  type="button"
                  onClick={() => onBeginHallwayTransition(door)}
                >
                  <span aria-hidden="true">{door.side === 'left' ? '←' : '→'}</span>
                  <span>
                    Room {door.address.roomIndex + 1}
                    <small>{door.room.name}</small>
                  </span>
                </button>
              ))}
              {hallwayArt.portals.map((portal) => (
                <button
                  tabIndex={0}
                  key={portal.id}
                  type="button"
                  onClick={() => onBeginHallwayTransition(portal)}
                >
                  <span aria-hidden="true">{portal.direction === 'previous' ? '↓' : '↑'}</span>
                  <span>
                    Hallway passage<small>{portal.label}</small>
                  </span>
                </button>
              ))}
            </>
          ) : (
            roomArt?.scenes.map((scene) => (
              <button
                tabIndex={0}
                key={scene.scene.id}
                type="button"
                onClick={() => onOpenScene(scene)}
              >
                <span aria-hidden="true">{completedScenes.has(scene.scene.id) ? '✓' : '○'}</span>
                <span>
                  {scene.kind}
                  <small>{scene.scene.title}</small>
                  {completedScenes.has(scene.scene.id) ? (
                    <span className="palace-game__sr-only">, remembered</span>
                  ) : null}
                </span>
              </button>
            ))
          )}
        </div>
      </details>

      <div className="palace-game__keyboard-hint" aria-hidden="true">
        <span>
          <kbd>WASD</kbd> move Ada
        </span>
        <span>
          <kbd>Click</kbd> walk around furniture
        </span>
        <span>
          <kbd>E</kbd> {hallwayArt ? 'enter doorway' : 'use object'}
        </span>
      </div>

      <div className="palace-game__mobile-controls">
        <div
          className="palace-game__joystick"
          role="group"
          aria-label="Movement joystick"
          onPointerDown={onBeginJoystick}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) onUpdateJoystick(event);
          }}
          onPointerUp={onEndJoystick}
          onPointerCancel={onEndJoystick}
        >
          <span className="palace-game__joystick-ring" aria-hidden="true" />
          <span className="palace-game__joystick-knob" style={joystickStyle} aria-hidden="true" />
        </div>
        <button
          tabIndex={!nearbyActionReady ? -1 : 0}
          className={`palace-game__action${nearbyActionReady ? ' is-ready' : ''}`}
          type="button"
          onClick={onActivateNearby}
          disabled={!nearbyActionReady}
          aria-label={nearbyActionLabel}
        >
          <span aria-hidden="true">E</span>
          <small>{nearestHallTarget ? 'Enter' : nearestScene ? 'Remember' : 'Get closer'}</small>
        </button>
      </div>

      {!assetsReady ? (
        <div className="palace-game__loading" role="status">
          <span className="palace-game__loading-orbit" aria-hidden="true" />
          <strong>Illustrating {worldTitle}</strong>
          <small>Preparing Ada, Bit, and the {hallwayArt ? 'palace doors' : 'room objects'}…</small>
        </div>
      ) : assetFailures > 0 ? (
        <span className="palace-game__asset-note" aria-live="polite">
          Some art did not load, so simple drawings stand in.
        </span>
      ) : null}

      {transition ? (
        <div className={`palace-game__transition is-${transition.direction}`} aria-live="polite">
          <span>{transition.kicker}</span>
          <strong>{transition.targetName}</strong>
        </div>
      ) : null}

      <p className="palace-game__sr-only" aria-live="polite">
        {announcement}
      </p>
    </>
  );
}
