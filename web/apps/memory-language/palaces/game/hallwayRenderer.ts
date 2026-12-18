import { HALLWAY_WIDTH, type HallwayTarget } from './hallwayArt';
import { drawAda, drawBit, type CharacterRenderState } from './roomRenderer';
import {
  drawFarPortal,
  drawHallwayDoor,
  drawPreviousPortal,
  drawStaticHallway,
} from './renderer/hallwayArchitecture';
import {
  clamp,
  fitLabel,
  hallwayDepthScale,
  rgba,
  roundRect,
  type HallwayRenderState,
} from './renderer/hallwayPrimitives';
import { drawHallwayResident } from './renderer/hallwayResident';

export type { HallwayRenderState };

const drawRouteMarker = (context: CanvasRenderingContext2D, state: HallwayRenderState) => {
  if (!state.routeDestination) return;
  const pulse = state.reducedMotion ? 0.5 : (Math.sin(state.time / 180) + 1) / 2;
  context.save();
  context.strokeStyle = rgba(state.palace.palette.glow, 0.5 + pulse * 0.3);
  context.lineWidth = 3;
  context.setLineDash([8, 8]);
  context.beginPath();
  context.ellipse(
    state.routeDestination.x,
    state.routeDestination.y + 8,
    22 + pulse * 5,
    10 + pulse * 2,
    0,
    0,
    Math.PI * 2,
  );
  context.stroke();
  context.restore();
};

const drawLighting = (context: CanvasRenderingContext2D, state: HallwayRenderState) => {
  context.save();
  context.globalCompositeOperation = 'screen';
  for (const light of state.hallwayArt.lights) {
    const glow = context.createRadialGradient(
      light.point.x,
      light.point.y,
      5,
      light.point.x,
      light.point.y,
      light.radiusX,
    );
    glow.addColorStop(0, rgba(light.color, light.intensity));
    glow.addColorStop(0.48, rgba(light.color, light.intensity * 0.32));
    glow.addColorStop(1, rgba(light.color, 0));
    context.fillStyle = glow;
    context.beginPath();
    context.ellipse(light.point.x, light.point.y, light.radiusX, light.radiusY, 0, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
};

const drawAmbient = (context: CanvasRenderingContext2D, state: HallwayRenderState) => {
  const drift = state.reducedMotion ? 0 : state.time / 1450;
  context.save();
  for (let index = 0; index < 24; index += 1) {
    const x = (index * 211 + drift * (5 + (index % 4) * 3)) % HALLWAY_WIDTH;
    const y = 92 + ((index * 83 + drift * 7) % 540);
    const color =
      state.hallwayArt.identity.ambient === 'embers'
        ? '#ffb35e'
        : state.hallwayArt.identity.ambient === 'dust-motes'
          ? '#ffe8ba'
          : state.palace.palette.glow;
    context.fillStyle = rgba(color, 0.12 + (index % 5) * 0.035);
    context.beginPath();
    context.arc(x, y, 1.5 + (index % 3), 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
};

const targetPrompt = (target: HallwayTarget) =>
  target.kind === 'room-door'
    ? `ENTER ROOM ${target.address.roomIndex + 1} · ${target.room.name}`
    : target.label.toUpperCase();

const drawTargetPrompt = (context: CanvasRenderingContext2D, state: HallwayRenderState) => {
  const target = [...state.hallwayArt.doors, ...state.hallwayArt.portals].find(
    (candidate) => candidate.id === state.nearestTargetId,
  );
  if (!target) return;
  const label = targetPrompt(target);
  context.save();
  context.font = '800 13px ui-sans-serif, system-ui, sans-serif';
  const width = Math.min(330, Math.max(190, context.measureText(label).width + 74));
  const centerX = clamp(target.approach.x, width / 2 + 16, HALLWAY_WIDTH - width / 2 - 16);
  const centerY = clamp(target.approach.y - 72, 346, 594);
  context.shadowColor = 'rgba(0,0,0,0.5)';
  context.shadowBlur = 18;
  context.fillStyle = 'rgba(3,7,13,0.92)';
  roundRect(context, centerX - width / 2, centerY - 23, width, 46, 23);
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = rgba(state.palace.palette.glow, 0.58);
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = state.palace.palette.glow;
  roundRect(context, centerX - width / 2 + 10, centerY - 14, 28, 28, 8);
  context.fill();
  context.fillStyle = '#071018';
  context.font = '900 12px ui-sans-serif, system-ui, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText('E', centerX - width / 2 + 24, centerY);
  context.fillStyle = 'rgba(255,255,255,0.9)';
  context.font = '800 13px ui-sans-serif, system-ui, sans-serif';
  context.fillText(fitLabel(context, label, width - 58), centerX + 14, centerY);
  context.restore();
};

export const renderHallway = (context: CanvasRenderingContext2D, state: HallwayRenderState) => {
  context.drawImage(drawStaticHallway(state), 0, 0);
  const nextPortal = state.hallwayArt.portals.find((portal) => portal.direction === 'next');
  const previousPortal = state.hallwayArt.portals.find((portal) => portal.direction === 'previous');
  drawFarPortal(context, nextPortal, state);

  const doors = [...state.hallwayArt.doors].sort((left, right) => left.row - right.row);
  doors.forEach((door) => drawHallwayDoor(context, door, state, 'rear'));
  drawPreviousPortal(context, previousPortal, state);
  drawRouteMarker(context, state);

  const characterState: CharacterRenderState = {
    player: state.player,
    bit: state.bit,
    facing: state.facing,
    moving: state.moving,
    assets: state.assets,
    time: state.time,
    reducedMotion: state.reducedMotion,
    depthScale: hallwayDepthScale,
  };
  const actors = [
    {
      y: state.player.y,
      draw: () => drawAda(context, characterState),
    },
    {
      y: state.bit.y,
      draw: () => drawBit(context, characterState),
    },
    {
      y: state.hallwayArt.resident.point.y,
      draw: () => drawHallwayResident(context, state.hallwayArt.resident, state),
    },
  ].sort((left, right) => left.y - right.y);
  actors.forEach((actor) => actor.draw());

  doors.forEach((door) => drawHallwayDoor(context, door, state, 'front'));
  drawLighting(context, state);
  drawAmbient(context, state);
  drawTargetPrompt(context, state);
};
