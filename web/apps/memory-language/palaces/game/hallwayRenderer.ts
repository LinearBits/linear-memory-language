import type { PalaceDefinition } from '../palaces';
import {
  HALLWAY_HEIGHT,
  HALLWAY_HORIZON,
  HALLWAY_WIDTH,
  type HallwayArtDirection,
  type HallwayDoorArt,
  type HallwayResidentArt,
  type HallwayTarget,
  type HallwayWingPortalArt,
} from './hallwayArt';
import type { Point } from './roomEngine';
import { drawAda, drawBit, type CharacterRenderState } from './roomRenderer';

export type HallwayRenderState = CharacterRenderState & {
  palace: PalaceDefinition;
  hallwayArt: HallwayArtDirection;
  completed: ReadonlySet<string>;
  nearestTargetId: string | null;
  guidedRoomIndex: number | null;
  routeDestination: Point | null;
};

const staticHallwayCache = new Map<string, HTMLCanvasElement>();

const rgba = (color: string, alpha: number) => {
  const match = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(color);
  if (!match) return color;
  return `rgba(${parseInt(match[1]!, 16)}, ${parseInt(match[2]!, 16)}, ${parseInt(match[3]!, 16)}, ${alpha})`;
};

const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(Math.max(value, minimum), maximum);

const roundRect = (
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) => {
  context.beginPath();
  context.roundRect(x, y, width, height, Math.min(radius, width / 2, height / 2));
};

const polygon = (context: CanvasRenderingContext2D, points: readonly Point[]) => {
  context.beginPath();
  points.forEach((point, index) => {
    if (index === 0) context.moveTo(point.x, point.y);
    else context.lineTo(point.x, point.y);
  });
  context.closePath();
};

const hallwayDepthScale = (y: number) => {
  const depth = clamp((y - HALLWAY_HORIZON) / (HALLWAY_HEIGHT - HALLWAY_HORIZON), 0, 1);
  return 0.7 + depth * 0.44;
};

const fitLabel = (context: CanvasRenderingContext2D, label: string, maximumWidth: number) => {
  if (context.measureText(label).width <= maximumWidth) return label;
  let next = label;
  while (next.length > 4 && context.measureText(`${next}…`).width > maximumWidth) {
    next = next.slice(0, -1);
  }
  return `${next.trimEnd()}…`;
};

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

const drawStaticHallway = (state: HallwayRenderState) => {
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

const drawHallwayDoor = (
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

const drawFarPortal = (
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

const drawPreviousPortal = (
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

const residentFill = (
  context: CanvasRenderingContext2D,
  fill: string,
  stroke = 'rgba(246,225,184,0.72)',
  lineWidth = 2.4,
) => {
  context.fillStyle = fill;
  context.fill();
  context.strokeStyle = stroke;
  context.lineWidth = lineWidth;
  context.stroke();
};

const drawSignalHeron = (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => {
  context.strokeStyle = resident.accent;
  context.lineWidth = 5;
  context.beginPath();
  context.moveTo(-10, -28);
  context.lineTo(-13, 0);
  context.moveTo(10, -28);
  context.lineTo(14, 0);
  context.stroke();
  context.beginPath();
  context.ellipse(0, -63, 28, 40, -0.1, 0, Math.PI * 2);
  residentFill(context, resident.secondary);
  context.beginPath();
  context.moveTo(-4, -93);
  context.bezierCurveTo(-20, -117, -7, -137, 9, -126);
  context.lineTo(13, -93);
  context.closePath();
  residentFill(context, resident.primary);
  context.beginPath();
  context.ellipse(13, -131, 17, 15, 0, 0, Math.PI * 2);
  residentFill(context, resident.primary);
  context.beginPath();
  context.moveTo(27, -135);
  context.lineTo(53, -128);
  context.lineTo(27, -123);
  context.closePath();
  residentFill(context, resident.accent, 'rgba(70,39,16,0.8)', 1.5);
  context.fillStyle = '#071018';
  context.beginPath();
  context.arc(18, -134, 3.5, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = resident.accent;
  context.fillRect(-7, -151, 35, 8);
  context.fillStyle = resident.secondary;
  context.fillRect(0, -165, 25, 16);
  context.strokeStyle = resident.accent;
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(31, -87);
  context.lineTo(45, -23);
  context.stroke();
  for (let index = 0; index < 3; index += 1) {
    context.fillStyle = index === 1 ? '#ff7d68' : resident.accent;
    context.beginPath();
    context.arc(45, -79 + index * 19, 5, 0, Math.PI * 2);
    context.fill();
  }
};

const drawParcelBot = (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => {
  for (let index = 0; index < 3; index += 1) {
    const width = 38 - index * 5;
    roundRect(context, -38 - index * 2, -111 - index * 23, width, 26, 4);
    residentFill(context, index % 2 === 0 ? resident.primary : resident.secondary);
    context.fillStyle = resident.accent;
    context.fillRect(-35 - index * 2, -102 - index * 23, width - 6, 3);
  }
  roundRect(context, -28, -90, 58, 72, 12);
  residentFill(context, resident.primary);
  roundRect(context, -19, -79, 39, 25, 8);
  residentFill(context, resident.secondary, resident.accent, 2);
  context.fillStyle = resident.accent;
  context.beginPath();
  context.arc(0, -67, 7, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = resident.accent;
  context.lineWidth = 6;
  context.beginPath();
  context.moveTo(-28, -65);
  context.lineTo(-48, -47);
  context.moveTo(30, -65);
  context.lineTo(47, -43);
  context.stroke();
  context.fillStyle = resident.secondary;
  context.beginPath();
  context.arc(-15, -7, 9, 0, Math.PI * 2);
  context.arc(17, -7, 9, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = resident.accent;
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(0, -91);
  context.lineTo(0, -111);
  context.stroke();
  context.fillStyle = resident.accent;
  context.beginPath();
  context.arc(0, -115, 5, 0, Math.PI * 2);
  context.fill();
};

const drawStarMoth = (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => {
  for (const [x, y, rotation] of [
    [-28, -91, -0.55],
    [28, -91, 0.55],
    [-25, -55, -0.9],
    [25, -55, 0.9],
  ] as const) {
    context.beginPath();
    context.ellipse(x, y, 24, 40, rotation, 0, Math.PI * 2);
    residentFill(context, rgba(resident.primary, 0.86), resident.accent, 2);
    context.fillStyle = resident.accent;
    context.beginPath();
    context.arc(x, y, 4, 0, Math.PI * 2);
    context.fill();
  }
  context.beginPath();
  context.ellipse(0, -67, 18, 50, 0, 0, Math.PI * 2);
  residentFill(context, resident.secondary);
  context.beginPath();
  context.arc(0, -122, 20, 0, Math.PI * 2);
  residentFill(context, resident.primary);
  context.strokeStyle = resident.accent;
  context.lineWidth = 2.5;
  context.beginPath();
  context.moveTo(-8, -138);
  context.quadraticCurveTo(-24, -158, -32, -143);
  context.moveTo(8, -138);
  context.quadraticCurveTo(24, -158, 32, -143);
  context.stroke();
  context.fillStyle = '#071018';
  context.beginPath();
  context.arc(-7, -124, 3, 0, Math.PI * 2);
  context.arc(7, -124, 3, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.arc(36, -45, 19, 0, Math.PI * 2);
  residentFill(context, resident.secondary, resident.accent, 3);
  context.strokeStyle = resident.accent;
  context.lineWidth = 1.5;
  for (let index = 0; index < 5; index += 1) {
    const angle = index * 2.3;
    context.beginPath();
    context.arc(36 + Math.cos(angle) * 11, -45 + Math.sin(angle) * 11, 2, 0, Math.PI * 2);
    context.fillStyle = resident.accent;
    context.fill();
  }
};

const drawClockworkWhale = (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => {
  context.beginPath();
  context.moveTo(-44, -58);
  context.lineTo(-72, -78);
  context.lineTo(-67, -47);
  context.lineTo(-78, -29);
  context.lineTo(-43, -40);
  context.closePath();
  residentFill(context, resident.secondary);
  context.beginPath();
  context.ellipse(0, -59, 50, 36, -0.08, 0, Math.PI * 2);
  residentFill(context, resident.primary);
  context.fillStyle = rgba(resident.accent, 0.42);
  context.beginPath();
  context.ellipse(8, -48, 33, 18, 0, 0, Math.PI);
  context.fill();
  context.fillStyle = '#071018';
  context.beginPath();
  context.arc(25, -70, 4, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = resident.accent;
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(10, -91);
  context.quadraticCurveTo(16, -112, 27, -97);
  context.stroke();
  context.beginPath();
  context.arc(-6, -58, 15, 0, Math.PI * 2);
  residentFill(context, resident.secondary, resident.accent, 3);
  for (let tooth = 0; tooth < 8; tooth += 1) {
    const angle = (Math.PI * 2 * tooth) / 8;
    context.strokeStyle = resident.accent;
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(-6 + Math.cos(angle) * 14, -58 + Math.sin(angle) * 14);
    context.lineTo(-6 + Math.cos(angle) * 19, -58 + Math.sin(angle) * 19);
    context.stroke();
  }
  context.fillStyle = resident.secondary;
  context.fillRect(19, -104, 28, 7);
  context.fillRect(25, -120, 17, 17);
};

const drawMoonCat = (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => {
  context.strokeStyle = resident.accent;
  context.lineWidth = 9;
  context.beginPath();
  context.moveTo(-17, -43);
  context.bezierCurveTo(-57, -62, -56, -15, -27, -20);
  context.stroke();
  context.beginPath();
  context.moveTo(-30, -15);
  context.lineTo(-24, -88);
  context.quadraticCurveTo(0, -110, 27, -88);
  context.lineTo(35, -15);
  context.closePath();
  residentFill(context, resident.secondary);
  context.beginPath();
  context.arc(2, -105, 26, 0, Math.PI * 2);
  residentFill(context, resident.primary);
  context.beginPath();
  context.moveTo(-20, -121);
  context.lineTo(-17, -148);
  context.lineTo(-2, -128);
  context.moveTo(19, -122);
  context.lineTo(23, -148);
  context.lineTo(8, -128);
  residentFill(context, resident.primary);
  context.fillStyle = resident.accent;
  context.beginPath();
  context.ellipse(-7, -106, 4, 7, 0, 0, Math.PI * 2);
  context.ellipse(10, -106, 4, 7, 0, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = resident.accent;
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(1, -98);
  context.lineTo(22, -93);
  context.moveTo(1, -98);
  context.lineTo(-19, -93);
  context.stroke();
  context.beginPath();
  context.arc(39, -40, 17, 0.2, Math.PI * 1.8);
  residentFill(context, resident.accent, 'rgba(255,255,255,0.74)', 2);
  context.fillStyle = resident.secondary;
  context.beginPath();
  context.arc(45, -44, 15, 0, Math.PI * 2);
  context.fill();
  for (let index = 0; index < 3; index += 1) {
    context.strokeStyle = resident.accent;
    context.lineWidth = 3;
    context.beginPath();
    context.arc(-10 + index * 11, -69, 6, 0, Math.PI * 1.7);
    context.stroke();
  }
};

const drawOwlLibrarian = (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => {
  context.beginPath();
  context.ellipse(0, -62, 36, 51, 0, 0, Math.PI * 2);
  residentFill(context, resident.primary);
  context.beginPath();
  context.moveTo(-34, -77);
  context.quadraticCurveTo(-57, -47, -27, -22);
  context.moveTo(34, -77);
  context.quadraticCurveTo(57, -47, 27, -22);
  context.strokeStyle = resident.secondary;
  context.lineWidth = 17;
  context.stroke();
  context.beginPath();
  context.arc(0, -112, 33, 0, Math.PI * 2);
  residentFill(context, resident.secondary);
  context.beginPath();
  context.moveTo(-28, -131);
  context.lineTo(-22, -151);
  context.lineTo(-8, -137);
  context.moveTo(28, -131);
  context.lineTo(22, -151);
  context.lineTo(8, -137);
  residentFill(context, resident.primary);
  for (const x of [-13, 13]) {
    context.beginPath();
    context.arc(x, -113, 12, 0, Math.PI * 2);
    residentFill(context, '#f7e6ba', resident.accent, 3);
    context.fillStyle = '#171018';
    context.beginPath();
    context.arc(x, -113, 4, 0, Math.PI * 2);
    context.fill();
  }
  context.strokeStyle = resident.accent;
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(-1, -113);
  context.lineTo(1, -113);
  context.stroke();
  context.beginPath();
  context.moveTo(-31, -48);
  context.quadraticCurveTo(-12, -62, 0, -46);
  context.quadraticCurveTo(12, -62, 31, -48);
  context.lineTo(27, -19);
  context.quadraticCurveTo(9, -30, 0, -18);
  context.quadraticCurveTo(-9, -30, -27, -19);
  context.closePath();
  residentFill(context, '#51374d', resident.accent, 2);
  context.strokeStyle = resident.accent;
  context.beginPath();
  context.moveTo(0, -46);
  context.lineTo(0, -18);
  context.stroke();
};

const drawMouseKnight = (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => {
  context.beginPath();
  context.ellipse(0, -57, 28, 42, 0, 0, Math.PI * 2);
  residentFill(context, resident.secondary);
  context.beginPath();
  context.arc(0, -109, 24, 0, Math.PI * 2);
  residentFill(context, resident.primary);
  for (const x of [-18, 18]) {
    context.beginPath();
    context.arc(x, -128, 13, 0, Math.PI * 2);
    residentFill(context, resident.primary);
    context.fillStyle = '#dca5a7';
    context.beginPath();
    context.arc(x, -128, 6, 0, Math.PI * 2);
    context.fill();
  }
  context.beginPath();
  context.moveTo(18, -111);
  context.lineTo(45, -101);
  context.lineTo(17, -95);
  context.closePath();
  residentFill(context, '#d9b4a3');
  context.fillStyle = '#171018';
  context.beginPath();
  context.arc(9, -114, 3, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = resident.accent;
  context.beginPath();
  context.arc(0, -119, 27, Math.PI, 0);
  context.fill();
  context.fillRect(-24, -120, 48, 7);
  context.strokeStyle = resident.accent;
  context.lineWidth = 5;
  context.beginPath();
  context.moveTo(-8, -145);
  context.quadraticCurveTo(11, -168, 21, -144);
  context.stroke();
  context.beginPath();
  context.arc(-34, -54, 24, 0, Math.PI * 2);
  residentFill(context, '#b7823d', resident.accent, 3);
  context.fillStyle = resident.secondary;
  for (const [x, y] of [
    [-42, -61],
    [-27, -47],
    [-43, -42],
  ] as const) {
    context.beginPath();
    context.arc(x, y, 4, 0, Math.PI * 2);
    context.fill();
  }
  context.strokeStyle = '#e7edf4';
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(33, -83);
  context.lineTo(44, -18);
  context.stroke();
};

const drawTeaWitch = (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => {
  context.beginPath();
  context.moveTo(-39, -13);
  context.lineTo(-22, -91);
  context.quadraticCurveTo(0, -111, 23, -91);
  context.lineTo(41, -13);
  context.closePath();
  residentFill(context, resident.secondary);
  context.beginPath();
  context.arc(0, -110, 22, 0, Math.PI * 2);
  residentFill(context, '#b98269');
  context.fillStyle = '#171018';
  context.beginPath();
  context.arc(8, -113, 3, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.moveTo(-34, -130);
  context.lineTo(12, -169);
  context.lineTo(30, -128);
  context.closePath();
  residentFill(context, resident.primary, resident.accent, 3);
  context.fillStyle = resident.accent;
  context.fillRect(-31, -134, 63, 8);
  context.beginPath();
  context.ellipse(38, -54, 24, 20, 0, 0, Math.PI * 2);
  residentFill(context, resident.primary, resident.accent, 2.5);
  context.strokeStyle = resident.accent;
  context.lineWidth = 4;
  context.beginPath();
  context.arc(58, -56, 15, -Math.PI / 2, Math.PI / 2);
  context.stroke();
  context.beginPath();
  context.moveTo(16, -55);
  context.lineTo(2, -47);
  context.stroke();
  for (let index = 0; index < 3; index += 1) {
    context.strokeStyle = rgba(resident.accent, 0.72 - index * 0.15);
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(31 + index * 10, -77);
    context.bezierCurveTo(22 + index * 10, -91, 47 + index * 10, -100, 38 + index * 10, -114);
    context.stroke();
  }
};

const drawMapFox = (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => {
  context.beginPath();
  context.moveTo(-22, -47);
  context.bezierCurveTo(-72, -73, -76, -12, -27, -17);
  context.bezierCurveTo(-48, -26, -39, -43, -22, -47);
  residentFill(context, resident.primary);
  context.fillStyle = '#f2dfbc';
  context.beginPath();
  context.ellipse(-57, -29, 18, 9, -0.4, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.ellipse(0, -57, 26, 45, 0, 0, Math.PI * 2);
  residentFill(context, resident.secondary);
  context.beginPath();
  context.moveTo(-25, -119);
  context.lineTo(-15, -150);
  context.lineTo(-2, -126);
  context.lineTo(19, -150);
  context.lineTo(25, -115);
  context.closePath();
  residentFill(context, resident.primary);
  context.fillStyle = '#f1d6b3';
  context.beginPath();
  context.ellipse(12, -112, 19, 13, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#171018';
  context.beginPath();
  context.arc(13, -123, 3, 0, Math.PI * 2);
  context.arc(31, -111, 4, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#ead7a4';
  roundRect(context, 12, -73, 44, 50, 5);
  context.fill();
  context.strokeStyle = resident.accent;
  context.lineWidth = 2;
  context.stroke();
  context.strokeStyle = resident.primary;
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(19, -62);
  context.lineTo(49, -51);
  context.lineTo(23, -37);
  context.stroke();
};

const drawGoatCarpenter = (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => {
  context.beginPath();
  context.ellipse(0, -59, 32, 47, 0, 0, Math.PI * 2);
  residentFill(context, resident.secondary);
  context.fillStyle = resident.accent;
  context.fillRect(-24, -77, 8, 62);
  context.fillRect(16, -77, 8, 62);
  context.beginPath();
  context.ellipse(0, -113, 27, 25, 0, 0, Math.PI * 2);
  residentFill(context, resident.primary);
  context.strokeStyle = resident.accent;
  context.lineWidth = 6;
  context.beginPath();
  context.arc(-20, -134, 17, 0.15, Math.PI * 1.45);
  context.arc(20, -134, 17, Math.PI * 1.55, Math.PI * 2.85);
  context.stroke();
  context.fillStyle = '#e9ddbd';
  context.beginPath();
  context.ellipse(9, -104, 19, 12, 0, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.moveTo(-8, -91);
  context.lineTo(3, -67);
  context.lineTo(15, -91);
  context.closePath();
  context.fill();
  context.strokeStyle = resident.accent;
  context.lineWidth = 5;
  context.beginPath();
  context.moveTo(31, -87);
  context.lineTo(43, -21);
  context.stroke();
  context.fillStyle = resident.primary;
  roundRect(context, 31, -91, 30, 14, 4);
  context.fill();
  context.fillStyle = resident.accent;
  context.fillRect(-48, -65, 12, 48);
  context.fillRect(-48, -23, 42, 9);
};

const drawStoryBear = (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => {
  context.beginPath();
  context.ellipse(0, -55, 39, 50, 0, 0, Math.PI * 2);
  residentFill(context, resident.primary);
  context.fillStyle = resident.secondary;
  context.beginPath();
  context.ellipse(0, -48, 24, 30, 0, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.arc(0, -112, 31, 0, Math.PI * 2);
  residentFill(context, resident.primary);
  for (const x of [-23, 23]) {
    context.beginPath();
    context.arc(x, -134, 13, 0, Math.PI * 2);
    residentFill(context, resident.primary);
  }
  context.fillStyle = '#d9b58b';
  context.beginPath();
  context.ellipse(10, -105, 18, 13, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#171018';
  context.beginPath();
  context.arc(-8, -115, 3, 0, Math.PI * 2);
  context.arc(13, -110, 4, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.moveTo(-43, -59);
  context.quadraticCurveTo(-18, -72, 0, -54);
  context.quadraticCurveTo(18, -72, 43, -59);
  context.lineTo(37, -19);
  context.quadraticCurveTo(14, -35, 0, -18);
  context.quadraticCurveTo(-14, -35, -37, -19);
  context.closePath();
  residentFill(context, '#6f4c32', resident.accent, 2.5);
  context.strokeStyle = resident.accent;
  context.lineWidth = 2;
  context.strokeRect(-10, -52, 20, 24);
  context.strokeRect(-5, -47, 10, 14);
};

const residentDrawers: Readonly<
  Record<
    HallwayResidentArt['kind'],
    (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => void
  >
> = {
  'signal-heron': drawSignalHeron,
  'parcel-bot': drawParcelBot,
  'star-moth': drawStarMoth,
  'clockwork-whale': drawClockworkWhale,
  'moon-cat': drawMoonCat,
  'owl-librarian': drawOwlLibrarian,
  'mouse-knight': drawMouseKnight,
  'tea-witch': drawTeaWitch,
  'map-fox': drawMapFox,
  'goat-carpenter': drawGoatCarpenter,
  'story-bear': drawStoryBear,
};

const drawHallwayResident = (
  context: CanvasRenderingContext2D,
  resident: HallwayResidentArt,
  state: HallwayRenderState,
) => {
  const depth = hallwayDepthScale(resident.point.y);
  const scale = resident.scale * depth;
  const bob = state.reducedMotion ? 0 : Math.sin(state.time / 530) * 1.8;
  context.save();
  context.fillStyle = 'rgba(0,0,0,0.38)';
  context.beginPath();
  context.ellipse(
    resident.point.x,
    resident.point.y + 4,
    40 * scale,
    14 * scale,
    0,
    0,
    Math.PI * 2,
  );
  context.fill();
  context.translate(resident.point.x, resident.point.y + bob);
  context.scale(resident.facing === 'left' ? -scale : scale, scale);
  context.lineJoin = 'round';
  context.lineCap = 'round';
  residentDrawers[resident.kind](context, resident);
  context.restore();

  const labelY = resident.point.y - 174 * scale;
  context.save();
  context.font = '900 12px ui-sans-serif, system-ui, sans-serif';
  const width = Math.min(210, Math.max(142, context.measureText(resident.name).width + 48));
  context.shadowColor = 'rgba(0,0,0,0.56)';
  context.shadowBlur = 12;
  context.fillStyle = 'rgba(4,7,12,0.92)';
  roundRect(context, resident.point.x - width / 2, labelY - 19, width, 38, 15);
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = rgba(resident.accent, 0.76);
  context.lineWidth = 1.8;
  context.stroke();
  context.fillStyle = resident.accent;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(resident.name.toUpperCase(), resident.point.x, labelY - 5);
  context.fillStyle = 'rgba(255,255,255,0.7)';
  context.font = '700 8.5px ui-sans-serif, system-ui, sans-serif';
  context.fillText(
    fitLabel(context, resident.epithet.toUpperCase(), width - 18),
    resident.point.x,
    labelY + 9,
  );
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
