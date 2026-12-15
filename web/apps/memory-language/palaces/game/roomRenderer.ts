import {
  FLOOR_HORIZON,
  ROOM_HEIGHT,
  ROOM_WIDTH,
  type PlacedProp,
  type SceneVisual,
} from './roomArt';
import type { RoomResident } from './roomIdentity';
import {
  polygon,
  rgba,
  type AssetMap,
  type CharacterRenderState,
  type RoomRenderState,
} from './renderer/canvasPrimitives';
import { drawDoor, drawStaticRoom } from './renderer/roomArchitecture';
import { drawAda, drawBit } from './renderer/roomCharacters';
import { drawFurniture } from './renderer/roomFurniture';
import { drawRoomResident } from './renderer/roomResident';
import { drawSceneObject, drawScenePrompt } from './renderer/roomScenes';

export { drawAda, drawBit, type AssetMap, type CharacterRenderState, type RoomRenderState };

const drawAmbient = (context: CanvasRenderingContext2D, state: RoomRenderState) => {
  context.save();
  const speed = state.reducedMotion ? 0 : state.time / 1300;
  for (let index = 0; index < 30; index += 1) {
    const x = (index * 173 + speed * (8 + (index % 4) * 5)) % ROOM_WIDTH;
    const y = 72 + ((index * 97 + speed * 11) % 500);
    const alpha = 0.12 + (index % 5) * 0.045;
    context.fillStyle =
      state.roomArt.identity.ambient === 'embers'
        ? `rgba(255,178,82,${alpha})`
        : state.roomArt.identity.ambient === 'dust-motes'
          ? `rgba(255,238,197,${alpha})`
          : `rgba(112,230,255,${alpha})`;
    context.beginPath();
    context.arc(x, y, 1.5 + (index % 3), 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
};

const drawLighting = (context: CanvasRenderingContext2D, state: RoomRenderState) => {
  context.save();
  context.globalCompositeOperation = 'screen';
  for (const light of state.roomArt.lights) {
    const flicker =
      light.kind === 'fire' && !state.reducedMotion
        ? 0.88 + Math.sin(state.time / 83 + light.point.x) * 0.07
        : 1;
    const intensity = light.intensity * flicker;
    if (light.kind === 'window') {
      polygon(context, [
        { x: 420, y: FLOOR_HORIZON },
        { x: 860, y: FLOOR_HORIZON },
        { x: light.point.x + light.radiusX, y: 650 },
        { x: light.point.x - light.radiusX, y: 650 },
      ]);
      const beam = context.createLinearGradient(0, FLOOR_HORIZON, 0, 650);
      beam.addColorStop(0, rgba(light.color, intensity * 0.72));
      beam.addColorStop(1, rgba(light.color, 0));
      context.fillStyle = beam;
      context.fill();
    }
    const glow = context.createRadialGradient(
      light.point.x,
      light.point.y,
      4,
      light.point.x,
      light.point.y,
      light.radiusX,
    );
    glow.addColorStop(0, rgba(light.color, intensity));
    glow.addColorStop(0.46, rgba(light.color, intensity * 0.34));
    glow.addColorStop(1, rgba(light.color, 0));
    context.fillStyle = glow;
    context.beginPath();
    context.ellipse(light.point.x, light.point.y, light.radiusX, light.radiusY, 0, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
};

/** Composites a full memory room frame from static architecture, depth-sorted entities, lighting, and HUD prompts. */
export const renderRoom = (context: CanvasRenderingContext2D, state: RoomRenderState) => {
  const staticLayer = drawStaticRoom(state);
  context.drawImage(staticLayer, 0, 0);

  const left = state.roomArt.doors.find((door) => door.side === 'left');
  const right = state.roomArt.doors.find((door) => door.side === 'right');
  if (left) {
    drawDoor(
      context,
      'left',
      state.roomArt.room.accent,
      left.label,
      state.player.x < 175,
      'rear',
      left.style,
    );
  }
  if (right) {
    drawDoor(
      context,
      'right',
      state.roomArt.room.accent,
      right.label,
      state.player.x > 1105,
      'rear',
      right.style,
    );
  }

  for (const prop of state.roomArt.props.filter((item) => item.layer === 'floor')) {
    drawFurniture(context, prop, state.assets);
  }

  const entities: Array<
    | { type: 'prop'; y: number; prop: PlacedProp }
    | { type: 'scene'; y: number; scene: SceneVisual }
    | { type: 'resident'; y: number; resident: RoomResident }
    | { type: 'ada'; y: number }
    | { type: 'bit'; y: number }
  > = [
    ...state.roomArt.props
      .filter((item) => item.layer === 'back')
      .map((prop) => ({ type: 'prop' as const, y: prop.point.y, prop })),
    ...state.roomArt.scenes.map((scene) => ({
      type: 'scene' as const,
      y: scene.point.y + 34,
      scene,
    })),
    {
      type: 'resident' as const,
      y: state.roomArt.memoryIdentity.resident.point.y,
      resident: state.roomArt.memoryIdentity.resident,
    },
    { type: 'ada' as const, y: state.player.y },
    { type: 'bit' as const, y: state.bit.y },
  ].sort((leftEntity, rightEntity) => leftEntity.y - rightEntity.y);

  for (const entity of entities) {
    if (entity.type === 'prop') drawFurniture(context, entity.prop, state.assets);
    if (entity.type === 'scene') drawSceneObject(context, entity.scene, state);
    if (entity.type === 'resident') drawRoomResident(context, entity.resident, state);
    if (entity.type === 'ada') drawAda(context, state);
    if (entity.type === 'bit') drawBit(context, state);
  }

  for (const prop of state.roomArt.props.filter((item) => item.layer === 'front')) {
    drawFurniture(context, prop, state.assets);
  }

  if (left) {
    drawDoor(
      context,
      'left',
      state.roomArt.room.accent,
      '',
      state.player.x < 175,
      'front',
      left.style,
    );
  }
  if (right) {
    drawDoor(
      context,
      'right',
      state.roomArt.room.accent,
      '',
      state.player.x > 1105,
      'front',
      right.style,
    );
  }

  drawLighting(context, state);
  drawAmbient(context, state);

  const vignette = context.createRadialGradient(640, 420, 260, 640, 400, 790);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.28)');
  context.fillStyle = vignette;
  context.fillRect(0, 0, ROOM_WIDTH, ROOM_HEIGHT);

  if (state.routeDestination) {
    const pulse = state.reducedMotion ? 0 : Math.sin(state.time / 300) * 5;
    context.save();
    context.strokeStyle = rgba(state.roomArt.room.accent, 0.8);
    context.lineWidth = 3;
    context.setLineDash([7, 8]);
    context.beginPath();
    context.ellipse(
      state.routeDestination.x,
      state.routeDestination.y,
      25 + pulse,
      12 + pulse * 0.35,
      0,
      0,
      Math.PI * 2,
    );
    context.stroke();
    context.restore();
  }

  for (const scene of state.roomArt.scenes) drawScenePrompt(context, scene, state);
};
