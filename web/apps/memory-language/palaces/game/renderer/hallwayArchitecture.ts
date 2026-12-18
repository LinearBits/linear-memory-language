import {
  HALLWAY_HEIGHT,
  HALLWAY_HORIZON,
  HALLWAY_WIDTH,
  type HallwayDoorArt,
  type HallwayWingPortalArt,
} from '../hallwayArt';
import { createBoundedCanvasCache } from './canvasCache';
import { fitLabel, polygon, rgba, roundRect, type HallwayRenderState } from './hallwayPrimitives';

const staticHallwayCache = createBoundedCanvasCache(8);

const drawThemeWallDetails = (context: CanvasRenderingContext2D, state: HallwayRenderState) => {
  const { architecture, trim } = state.hallwayArt.theme;
  context.save();
  if (architecture === 'riveted-transit') {
    context.strokeStyle = rgba(trim, 0.52);
    context.lineWidth = 7;
    for (const side of [-1, 1]) {
      context.beginPath();
      context.moveTo(640 + side * 190, 72);
      context.lineTo(640 + side * 620, 720);
      context.stroke();
      for (let row = 0; row < 7; row += 1) {
        const amount = row / 6;
        const x = 640 + side * (190 + amount * 430);
        const y = 72 + amount * 648;
        context.fillStyle = rgba(state.palace.palette.glow, 0.62);
        context.beginPath();
        context.arc(x, y, 3 + amount * 3, 0, Math.PI * 2);
        context.fill();
      }
    }
  } else if (architecture === 'timber-lodge') {
    context.strokeStyle = rgba(trim, 0.7);
    context.lineWidth = 14;
    for (const side of [-1, 1]) {
      context.beginPath();
      context.moveTo(640 + side * 190, 72);
      context.lineTo(640 + side * 620, 720);
      context.stroke();
      for (let row = 0; row < 5; row += 1) {
        const y = 120 + row * 126;
        const inner = 430 - row * 82;
        const outer = 590 - row * 20;
        context.beginPath();
        context.moveTo(640 + side * inner, y - 68);
        context.lineTo(640 + side * outer, y + 54);
        context.stroke();
      }
    }
  } else {
    context.strokeStyle = rgba(trim, 0.5);
    context.lineWidth = 5;
    for (const side of [-1, 1]) {
      for (let panel = 0; panel < 5; panel += 1) {
        const y = 92 + panel * 118;
        const depth = panel / 4;
        const centerX = 640 + side * (238 + depth * 310);
        const width = 112 + depth * 70;
        const height = 76 + depth * 24;
        roundRect(context, centerX - width / 2, y, width, height, 17);
        context.stroke();
      }
    }
  }
  context.restore();
};

const drawFloor = (context: CanvasRenderingContext2D, state: HallwayRenderState) => {
  const { floorFar, floorNear, runner, trim } = state.hallwayArt.theme;
  polygon(context, [
    { x: 450, y: HALLWAY_HORIZON },
    { x: 830, y: HALLWAY_HORIZON },
    { x: HALLWAY_WIDTH, y: HALLWAY_HEIGHT },
    { x: 0, y: HALLWAY_HEIGHT },
  ]);
  const floor = context.createLinearGradient(0, HALLWAY_HORIZON, 0, HALLWAY_HEIGHT);
  floor.addColorStop(0, floorFar);
  floor.addColorStop(1, floorNear);
  context.fillStyle = floor;
  context.fill();

  polygon(context, [
    { x: 550, y: HALLWAY_HORIZON },
    { x: 730, y: HALLWAY_HORIZON },
    { x: 890, y: HALLWAY_HEIGHT },
    { x: 390, y: HALLWAY_HEIGHT },
  ]);
  const runnerGradient = context.createLinearGradient(0, HALLWAY_HORIZON, 0, HALLWAY_HEIGHT);
  runnerGradient.addColorStop(0, rgba(runner, 0.5));
  runnerGradient.addColorStop(1, rgba(runner, 0.92));
  context.fillStyle = runnerGradient;
  context.fill();
  context.strokeStyle = rgba(trim, 0.72);
  context.lineWidth = 4;
  context.stroke();

  const rows = 10;
  for (let row = 1; row <= rows; row += 1) {
    const amount = row / rows;
    const y = HALLWAY_HORIZON + (HALLWAY_HEIGHT - HALLWAY_HORIZON) * amount ** 1.55;
    context.strokeStyle = rgba(state.palace.palette.glow, 0.08 + amount * 0.08);
    context.lineWidth = 1 + amount * 1.5;
    context.beginPath();
    context.moveTo(450 * (1 - amount), y);
    context.lineTo(HALLWAY_WIDTH - 450 * (1 - amount), y);
    context.stroke();
  }
  for (const nearX of [120, 390, 640, 890, 1160]) {
    context.strokeStyle = 'rgba(255,255,255,0.07)';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(640 + (nearX - 640) * 0.28, HALLWAY_HORIZON);
    context.lineTo(nearX, HALLWAY_HEIGHT);
    context.stroke();
  }
};

export const drawStaticHallway = (state: HallwayRenderState) => {
  const cacheKey = [
    state.palace.id,
    state.hallwayArt.wingIndex,
    state.hallwayArt.theme.architecture,
    state.hallwayArt.doors.map((door) => door.room.id).join(','),
  ].join(':');
  const cached = staticHallwayCache.get(cacheKey);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  canvas.width = HALLWAY_WIDTH;
  canvas.height = HALLWAY_HEIGHT;
  const context = canvas.getContext('2d');
  if (!context) return canvas;
  const { hallwayArt, palace } = state;
  const { wallFar, wallNear, trim } = hallwayArt.theme;

  const background = context.createLinearGradient(0, 0, 0, HALLWAY_HEIGHT);
  background.addColorStop(0, palace.palette.background);
  background.addColorStop(0.54, palace.palette.surface);
  background.addColorStop(1, hallwayArt.theme.floorNear);
  context.fillStyle = background;
  context.fillRect(0, 0, HALLWAY_WIDTH, HALLWAY_HEIGHT);

  polygon(context, [
    { x: 0, y: 0 },
    { x: HALLWAY_WIDTH, y: 0 },
    { x: 826, y: 72 },
    { x: 454, y: 72 },
  ]);
  const ceiling = context.createLinearGradient(0, 0, 0, 86);
  ceiling.addColorStop(0, 'rgba(2,4,8,0.96)');
  ceiling.addColorStop(1, rgba(trim, 0.24));
  context.fillStyle = ceiling;
  context.fill();

  const leftWall = context.createLinearGradient(0, 0, 470, 0);
  leftWall.addColorStop(0, wallNear);
  leftWall.addColorStop(1, wallFar);
  polygon(context, [
    { x: 0, y: 0 },
    { x: 454, y: 72 },
    { x: 450, y: HALLWAY_HORIZON },
    { x: 0, y: HALLWAY_HEIGHT },
  ]);
  context.fillStyle = leftWall;
  context.fill();

  const rightWall = context.createLinearGradient(HALLWAY_WIDTH, 0, 810, 0);
  rightWall.addColorStop(0, wallNear);
  rightWall.addColorStop(1, wallFar);
  polygon(context, [
    { x: HALLWAY_WIDTH, y: 0 },
    { x: 826, y: 72 },
    { x: 830, y: HALLWAY_HORIZON },
    { x: HALLWAY_WIDTH, y: HALLWAY_HEIGHT },
  ]);
  context.fillStyle = rightWall;
  context.fill();

  const backWall = context.createLinearGradient(0, 70, 0, HALLWAY_HORIZON);
  backWall.addColorStop(0, rgba(wallFar, 0.94));
  backWall.addColorStop(1, rgba(palace.palette.background, 0.96));
  context.fillStyle = backWall;
  context.fillRect(450, 72, 380, HALLWAY_HORIZON - 72);
  context.strokeStyle = rgba(trim, 0.52);
  context.lineWidth = 6;
  context.strokeRect(450, 72, 380, HALLWAY_HORIZON - 72);

  drawThemeWallDetails(context, state);
  drawFloor(context, state);

  context.fillStyle = 'rgba(3,6,11,0.82)';
  roundRect(context, 520, 82, 240, 54, 18);
  context.fill();
  context.strokeStyle = rgba(trim, 0.58);
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = 'rgba(255,255,255,0.9)';
  context.font = '800 17px ui-sans-serif, system-ui, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(hallwayArt.title, 640, 103);
  context.fillStyle = rgba(palace.palette.glow, 0.9);
  context.font = '800 11px ui-sans-serif, system-ui, sans-serif';
  context.fillText(hallwayArt.subtitle.toUpperCase(), 640, 123);

  const vignette = context.createRadialGradient(640, 390, 180, 640, 390, 760);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.4)');
  context.fillStyle = vignette;
  context.fillRect(0, 0, HALLWAY_WIDTH, HALLWAY_HEIGHT);

  staticHallwayCache.set(cacheKey, canvas);
  return canvas;
};

const drawDoorDetail = (context: CanvasRenderingContext2D, door: HallwayDoorArt, trim: string) => {
  const { point, width, height, style } = door;
  const x = point.x - width / 2;
  const y = point.y - height;
  if (style === 'city-airlock') {
    context.strokeStyle = rgba(door.accent, 0.72);
    context.lineWidth = Math.max(2, 3 * door.scale);
    context.beginPath();
    context.moveTo(point.x, y + 12);
    context.lineTo(point.x, point.y - 9);
    context.stroke();
    for (let stripe = 0; stripe < 4; stripe += 1) {
      context.fillStyle = rgba(stripe % 2 === 0 ? door.accent : trim, 0.5);
      roundRect(
        context,
        x + width * 0.16,
        y + height * (0.24 + stripe * 0.14),
        width * 0.68,
        Math.max(5, height * 0.055),
        5,
      );
      context.fill();
    }
  } else if (style === 'cabin-plank') {
    context.strokeStyle = 'rgba(255,230,188,0.2)';
    context.lineWidth = Math.max(1, 2 * door.scale);
    for (let plank = 1; plank < 5; plank += 1) {
      const plankX = x + (width / 5) * plank;
      context.beginPath();
      context.moveTo(plankX, y + 14);
      context.lineTo(plankX, point.y - 10);
      context.stroke();
    }
    context.strokeStyle = rgba(trim, 0.85);
    context.lineWidth = Math.max(4, 8 * door.scale);
    context.beginPath();
    context.moveTo(x + 10, y + height * 0.33);
    context.lineTo(x + width - 10, y + height * 0.72);
    context.moveTo(x + width - 10, y + height * 0.33);
    context.lineTo(x + 10, y + height * 0.72);
    context.stroke();
  } else {
    context.strokeStyle = rgba(trim, 0.84);
    context.lineWidth = Math.max(1.5, 2.6 * door.scale);
    for (let panel = 0; panel < 3; panel += 1) {
      roundRect(
        context,
        x + width * 0.17,
        y + height * (0.22 + panel * 0.23),
        width * 0.66,
        height * 0.17,
        10 * door.scale,
      );
      context.stroke();
    }
  }
};

export const drawHallwayDoor = (
  context: CanvasRenderingContext2D,
  door: HallwayDoorArt,
  state: HallwayRenderState,
  phase: 'rear' | 'front',
) => {
  const { point, width, height } = door;
  const active = state.nearestTargetId === door.id;
  const guided = state.guidedRoomIndex === door.address.roomIndex;
  const remembered = door.room.scenes.filter((scene) => state.completed.has(scene.id)).length;
  const complete = remembered === door.room.scenes.length;
  const x = point.x - width / 2;
  const y = point.y - height;
  const corridorEdge = door.side === 'left' ? x + width : x;
  const trim = state.hallwayArt.theme.trim;
  context.save();
  context.globalAlpha = 0.7 + door.row * 0.13;

  if (phase === 'front') {
    context.shadowColor = 'rgba(0,0,0,0.48)';
    context.shadowBlur = 12 * door.scale;
    context.fillStyle = rgba(trim, 0.92);
    roundRect(
      context,
      corridorEdge - 6 * door.scale,
      y - 8 * door.scale,
      12 * door.scale,
      height + 18 * door.scale,
      5 * door.scale,
    );
    context.fill();
    context.restore();
    return;
  }

  context.shadowColor = complete
    ? 'rgba(100,242,172,0.62)'
    : guided
      ? 'rgba(248,202,92,0.7)'
      : rgba(door.accent, active ? 0.7 : 0.28);
  context.shadowBlur = active || guided ? 28 * door.scale : 13 * door.scale;
  roundRect(
    context,
    x - 10 * door.scale,
    y - 13 * door.scale,
    width + 20 * door.scale,
    height + 18 * door.scale,
    34 * door.scale,
  );
  context.fillStyle = 'rgba(7,7,11,0.95)';
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = complete ? '#64eeb0' : guided ? '#f4c65d' : rgba(trim, 0.92);
  context.lineWidth = Math.max(3, 6 * door.scale);
  context.stroke();

  const leaf = context.createLinearGradient(x, y, x + width, point.y);
  if (door.style === 'city-airlock') {
    leaf.addColorStop(0, rgba(door.accent, 0.34));
    leaf.addColorStop(1, 'rgba(2,8,18,0.98)');
  } else if (door.style === 'cabin-plank') {
    leaf.addColorStop(0, '#815332');
    leaf.addColorStop(1, '#2e1b12');
  } else {
    leaf.addColorStop(0, rgba(door.accent, 0.28));
    leaf.addColorStop(1, '#2b1a18');
  }
  roundRect(context, x, y, width, height, 27 * door.scale);
  context.fillStyle = leaf;
  context.fill();
  context.strokeStyle = rgba(trim, 0.86);
  context.lineWidth = Math.max(2, 3.5 * door.scale);
  context.stroke();
  drawDoorDetail(context, door, trim);

  context.fillStyle = 'rgba(4,7,12,0.9)';
  roundRect(
    context,
    x + width * 0.11,
    point.y - height * 0.17,
    width * 0.78,
    height * 0.12,
    8 * door.scale,
  );
  context.fill();
  context.strokeStyle = rgba(door.accent, 0.56);
  context.lineWidth = 1.5;
  context.stroke();
  context.fillStyle = complete ? '#8af3c4' : 'rgba(255,255,255,0.88)';
  context.font = `800 ${Math.max(8, 10.5 * door.scale)}px ui-sans-serif, system-ui, sans-serif`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(
    fitLabel(context, door.room.name, width * 0.68),
    point.x,
    point.y - height * 0.11,
  );

  context.fillStyle = complete ? '#66efb0' : guided ? '#f5ca62' : door.accent;
  context.beginPath();
  context.arc(
    door.side === 'left' ? x + width * 0.79 : x + width * 0.21,
    y + height * 0.57,
    Math.max(3, 5.5 * door.scale),
    0,
    Math.PI * 2,
  );
  context.fill();

  polygon(context, [
    { x: door.side === 'left' ? x + width - 6 : x + 6, y: point.y - 4 },
    { x: door.side === 'left' ? x + width + 14 : x - 14, y: point.y + 8 },
    { x: door.approach.x, y: door.approach.y + 35 },
    { x: door.approach.x, y: door.approach.y - 21 },
  ]);
  context.fillStyle = rgba(door.accent, active ? 0.28 : 0.11);
  context.fill();
  context.strokeStyle = rgba(door.accent, active ? 0.66 : 0.24);
  context.lineWidth = 2;
  context.stroke();

  context.fillStyle = 'rgba(4,7,12,0.86)';
  const badgeWidth = 46 * door.scale;
  roundRect(
    context,
    point.x - badgeWidth / 2,
    y - 28 * door.scale,
    badgeWidth,
    22 * door.scale,
    11 * door.scale,
  );
  context.fill();
  context.fillStyle = complete ? '#8af3c4' : rgba(door.accent, 0.98);
  context.font = `900 ${Math.max(8, 10 * door.scale)}px ui-sans-serif, system-ui, sans-serif`;
  context.fillText(`${remembered}/${door.room.scenes.length}`, point.x, y - 17 * door.scale);
  context.restore();
};

export const drawFarPortal = (
  context: CanvasRenderingContext2D,
  portal: HallwayWingPortalArt | undefined,
  state: HallwayRenderState,
) => {
  const active = portal && state.nearestTargetId === portal.id;
  const { trim } = state.hallwayArt.theme;
  context.save();
  context.shadowColor = rgba(state.palace.palette.glow, active ? 0.68 : 0.28);
  context.shadowBlur = active ? 30 : 15;
  roundRect(context, 530, 142, 220, 176, 76);
  context.fillStyle = portal ? 'rgba(3,7,13,0.96)' : 'rgba(16,15,18,0.92)';
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = portal ? rgba(trim, 0.9) : rgba(trim, 0.34);
  context.lineWidth = 8;
  context.stroke();
  if (portal) {
    for (let line = 0; line < 4; line += 1) {
      context.strokeStyle = rgba(state.palace.palette.glow, 0.16 + line * 0.09);
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(558 + line * 18, 168);
      context.lineTo(590 + line * 26, 294);
      context.stroke();
    }
  } else {
    context.fillStyle = rgba(state.palace.palette.glow, 0.25);
    context.beginPath();
    context.arc(640, 226, 38, 0, Math.PI * 2);
    context.fill();
  }
  context.fillStyle = 'rgba(3,6,11,0.9)';
  roundRect(context, 548, 282, 184, 31, 15);
  context.fill();
  context.strokeStyle = rgba(trim, 0.4);
  context.lineWidth = 1.5;
  context.stroke();
  context.fillStyle = portal ? 'rgba(255,255,255,0.86)' : 'rgba(255,255,255,0.52)';
  context.font = '800 11px ui-sans-serif, system-ui, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(portal?.label ?? 'FINAL WING', 640, 298);
  context.restore();
};

export const drawPreviousPortal = (
  context: CanvasRenderingContext2D,
  portal: HallwayWingPortalArt | undefined,
  state: HallwayRenderState,
) => {
  if (!portal) return;
  const active = state.nearestTargetId === portal.id;
  const pulse = state.reducedMotion ? 0.5 : (Math.sin(state.time / 360) + 1) / 2;
  context.save();
  polygon(context, [
    { x: 382, y: 624 },
    { x: 898, y: 624 },
    { x: 1008, y: 720 },
    { x: 272, y: 720 },
  ]);
  const threshold = context.createLinearGradient(0, 624, 0, 720);
  threshold.addColorStop(0, rgba(state.hallwayArt.theme.trim, active ? 0.46 : 0.22));
  threshold.addColorStop(1, 'rgba(2,5,9,0.9)');
  context.fillStyle = threshold;
  context.fill();
  context.strokeStyle = rgba(state.palace.palette.glow, active ? 0.78 : 0.34);
  context.lineWidth = 3 + (active ? pulse * 2 : 0);
  context.stroke();
  context.fillStyle = 'rgba(3,6,11,0.9)';
  roundRect(context, 522, 638, 236, 34, 17);
  context.fill();
  context.strokeStyle = rgba(state.hallwayArt.theme.trim, 0.48);
  context.lineWidth = 1.5;
  context.stroke();
  context.fillStyle = 'rgba(255,255,255,0.8)';
  context.font = '800 11px ui-sans-serif, system-ui, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(portal.label, 640, 655);
  context.restore();
};
