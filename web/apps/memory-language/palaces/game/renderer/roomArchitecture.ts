import { FLOOR_HORIZON, ROOM_HEIGHT, ROOM_WIDTH, type RoomArtDirection } from '../roomArt';
import { getRoomDoorLayout, ROOM_SIDE_WALL_DEPTH } from '../roomVisualContracts';
import { createBoundedCanvasCache } from './canvasCache';
import { polygon, rgba, roundRect, type RoomRenderState } from './canvasPrimitives';
import {
  drawBayArchitecture,
  drawCutawayChambers,
  drawRoomLandmark,
  drawStoryMotif,
  drawWainscotPattern,
  drawWallMaterial,
} from './roomArchitectureDetails';

const staticRoomCache = createBoundedCanvasCache(8);

const perspectiveY = (row: number, rows: number) =>
  FLOOR_HORIZON + (ROOM_HEIGHT - FLOOR_HORIZON) * Math.pow(row / rows, 1.58);

const drawFloorPattern = (context: CanvasRenderingContext2D, state: RoomRenderState) => {
  const { palace, roomArt } = state;
  context.save();
  context.beginPath();
  context.moveTo(0, FLOOR_HORIZON);
  context.lineTo(ROOM_WIDTH, FLOOR_HORIZON);
  context.lineTo(ROOM_WIDTH, ROOM_HEIGHT);
  context.lineTo(0, ROOM_HEIGHT);
  context.closePath();
  context.clip();

  const rows = roomArt.identity.floorPattern === 'parquet' ? 11 : 9;
  for (let row = 0; row < rows; row += 1) {
    const top = perspectiveY(row, rows);
    const bottom = perspectiveY(row + 1, rows);
    context.fillStyle = row % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.055)';
    context.fillRect(0, top, ROOM_WIDTH, bottom - top);
    context.strokeStyle =
      roomArt.identity.floorPattern === 'star-grid'
        ? rgba(palace.palette.glow, 0.18)
        : rgba(palace.palette.wall, 0.22);
    context.lineWidth = 1.4 + row * 0.08;
    context.beginPath();
    context.moveTo(0, bottom);
    context.lineTo(ROOM_WIDTH, bottom);
    context.stroke();
  }

  const divisions = roomArt.identity.floorPattern === 'plank' ? 14 : 12;
  for (let column = 0; column <= divisions; column += 1) {
    const farX = 238 + (804 / divisions) * column;
    const nearX = -110 + ((ROOM_WIDTH + 220) / divisions) * column;
    context.strokeStyle =
      roomArt.identity.floorPattern === 'star-grid'
        ? rgba(palace.palette.glow, 0.15)
        : 'rgba(255,255,255,0.075)';
    context.lineWidth = column % 3 === 0 ? 2 : 1.2;
    context.beginPath();
    context.moveTo(farX, FLOOR_HORIZON);
    context.lineTo(nearX, ROOM_HEIGHT);
    context.stroke();
  }

  if (roomArt.identity.floorPattern === 'parquet') {
    context.strokeStyle = rgba(roomArt.room.accent, 0.12);
    for (let row = 1; row < rows; row += 1) {
      const top = perspectiveY(row - 1, rows);
      const bottom = perspectiveY(row, rows);
      const offset = row % 2 === 0 ? -90 : 10;
      for (let x = offset; x < ROOM_WIDTH + 100; x += 180) {
        context.beginPath();
        context.moveTo(x, top);
        context.lineTo(x + 96, bottom);
        context.stroke();
      }
    }
  } else if (roomArt.identity.floorPattern === 'star-grid') {
    context.fillStyle = rgba(palace.palette.glow, 0.34);
    for (let row = 2; row < rows; row += 2) {
      const y = perspectiveY(row, rows);
      const spread = 0.68 + (y - FLOOR_HORIZON) / 900;
      for (let x = 300; x <= 980; x += 170) {
        context.beginPath();
        context.arc(640 + (x - 640) * spread, y, 2.2, 0, Math.PI * 2);
        context.fill();
      }
    }
  }
  context.restore();
};

/** Draws side-wall exit doorways either behind (`rear`) or overlapping (`front`) actors. */
export const drawDoor = (
  context: CanvasRenderingContext2D,
  side: 'left' | 'right',
  accent: string,
  label: string,
  active: boolean,
  phase: 'rear' | 'front',
  style: RoomArtDirection['wall']['doorStyle'],
) => {
  const layout = getRoomDoorLayout(side, ROOM_WIDTH);
  const { outer, leaf, threshold, label: labelPlate, labelCenterX } = layout;
  const centerX = leaf.x + leaf.width / 2;
  const metal =
    style === 'city-airlock' ? '#b88c3c' : style === 'cabin-plank' ? '#6b4027' : '#a8783e';
  context.save();
  if (phase === 'front') {
    const jamb = context.createLinearGradient(
      layout.jamb.x,
      0,
      layout.jamb.x + (side === 'left' ? layout.jamb.width : -layout.jamb.width),
      0,
    );
    jamb.addColorStop(0, metal);
    jamb.addColorStop(0.42, rgba(accent, 0.46));
    jamb.addColorStop(1, 'rgba(18,13,12,0.92)');
    context.fillStyle = jamb;
    roundRect(context, layout.jamb.x, layout.jamb.y, layout.jamb.width, layout.jamb.height, 3);
    context.fill();
    context.strokeStyle = 'rgba(255,255,255,0.2)';
    context.lineWidth = 1.5;
    context.stroke();
    for (const y of [390, 488, 592]) {
      context.fillStyle = rgba(accent, 0.78);
      context.beginPath();
      context.arc(layout.jamb.x + layout.jamb.width / 2, y, 2.6, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
    return;
  }
  context.shadowColor = rgba(accent, active ? 0.6 : 0.28);
  context.shadowBlur = active ? 26 : 12;
  roundRect(
    context,
    outer.x,
    outer.y,
    outer.width,
    outer.height,
    style === 'city-airlock' ? 18 : 32,
  );
  context.fillStyle = 'rgba(12, 13, 19, 0.93)';
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = rgba(accent, 0.86);
  context.lineWidth = 5;
  context.stroke();

  roundRect(context, leaf.x, leaf.y, leaf.width, leaf.height, style === 'city-airlock' ? 11 : 24);
  const doorGradient = context.createLinearGradient(
    leaf.x,
    leaf.y,
    leaf.x + leaf.width,
    leaf.y + leaf.height,
  );
  doorGradient.addColorStop(0, style === 'cabin-plank' ? '#71462b' : rgba(accent, 0.34));
  doorGradient.addColorStop(1, style === 'manor-arch' ? '#291b19' : 'rgba(3,5,10,0.98)');
  context.fillStyle = doorGradient;
  context.fill();
  context.strokeStyle = rgba(metal, 0.92);
  context.lineWidth = 4;
  context.stroke();

  if (style === 'city-airlock') {
    context.strokeStyle = rgba(accent, 0.72);
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(centerX, leaf.y + 8);
    context.lineTo(centerX, leaf.y + leaf.height - 8);
    context.stroke();
    for (const y of [410, 462, 514, 566]) {
      context.fillStyle = y % 2 === 0 ? rgba(accent, 0.5) : rgba(metal, 0.7);
      roundRect(context, leaf.x + 6, y, leaf.width - 12, 12, 4);
      context.fill();
      for (const x of [leaf.x + 8, leaf.x + leaf.width - 8]) {
        context.fillStyle = metal;
        context.beginPath();
        context.arc(x, y + 6, 2, 0, Math.PI * 2);
        context.fill();
      }
    }
  } else if (style === 'cabin-plank') {
    context.strokeStyle = 'rgba(252,221,167,0.18)';
    context.lineWidth = 2;
    for (let x = leaf.x + 14; x < leaf.x + leaf.width; x += 18) {
      context.beginPath();
      context.moveTo(x, leaf.y + 10);
      context.lineTo(x, leaf.y + leaf.height - 10);
      context.stroke();
    }
    context.strokeStyle = rgba(metal, 0.96);
    context.lineWidth = 6;
    context.beginPath();
    context.moveTo(leaf.x + 7, 438);
    context.lineTo(leaf.x + leaf.width - 7, 546);
    context.moveTo(leaf.x + leaf.width - 7, 438);
    context.lineTo(leaf.x + 7, 546);
    context.stroke();
  } else {
    context.strokeStyle = rgba(metal, 0.86);
    context.lineWidth = 2.5;
    for (const y of [414, 492, 570]) {
      roundRect(context, leaf.x + 8, y, leaf.width - 16, 44, 12);
      context.stroke();
      context.strokeStyle = 'rgba(255,240,202,0.16)';
      roundRect(context, leaf.x + 15, y + 8, leaf.width - 30, 28, 9);
      context.stroke();
      context.strokeStyle = rgba(metal, 0.86);
    }
    context.fillStyle = rgba(accent, 0.58);
    context.beginPath();
    context.arc(centerX, 372, 12, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = rgba(metal, 0.9);
    context.stroke();
  }

  context.fillStyle = '#f4c965';
  context.beginPath();
  context.arc(side === 'left' ? leaf.x + leaf.width - 13 : leaf.x + 13, 510, 5.5, 0, Math.PI * 2);
  context.fill();
  polygon(context, [...threshold.points]);
  context.fillStyle = rgba(accent, active ? 0.24 : 0.13);
  context.fill();
  context.strokeStyle = rgba(accent, 0.42);
  context.stroke();
  roundRect(context, labelPlate.x, labelPlate.y, labelPlate.width, labelPlate.height, 10);
  context.fillStyle = 'rgba(4,7,12,0.82)';
  context.fill();
  context.strokeStyle = rgba(accent, 0.35);
  context.lineWidth = 1;
  context.stroke();
  context.fillStyle = 'rgba(255,255,255,0.76)';
  context.font = '800 11px ui-sans-serif, system-ui, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(label, labelCenterX, 643);
  context.restore();
};

const windowPositions = (count: number) => {
  if (count === 1) return [640];
  if (count === 2) return [350, 930];
  if (count === 4) return [230, 500, 780, 1050];
  return [280, 640, 1000];
};

const drawWindow = (
  context: CanvasRenderingContext2D,
  state: RoomRenderState,
  x: number,
  index: number,
) => {
  const { palace, roomArt } = state;
  const cabin = roomArt.geometry.windowStyle === 'diamond-cabin';
  const city = roomArt.geometry.windowStyle === 'arched-city';
  const width = cabin ? 154 : city ? 164 : 146;
  const height = cabin ? 116 : city ? 152 : 166;
  const top = cabin ? 92 : 66;
  context.save();
  context.shadowColor = 'rgba(0,0,0,0.52)';
  context.shadowBlur = 22;
  roundRect(context, x - width / 2 - 13, top - 13, width + 26, height + 31, city ? 48 : 18);
  context.fillStyle =
    roomArt.geometry.shell === 'riveted-bays'
      ? '#9d7437'
      : roomArt.geometry.shell === 'timber-frame'
        ? '#704529'
        : '#c29b68';
  context.fill();
  context.shadowBlur = 0;
  roundRect(context, x - width / 2, top, width, height, city ? 38 : 10);
  const glass = context.createLinearGradient(x - width / 2, top, x + width / 2, top + height);
  glass.addColorStop(0, rgba(palace.palette.glow, city ? 0.54 : 0.36));
  glass.addColorStop(0.54, rgba(palace.palette.background, 0.84));
  glass.addColorStop(1, 'rgba(3,8,18,0.96)');
  context.fillStyle = glass;
  context.fill();
  context.save();
  context.clip();
  if (city) {
    context.fillStyle = 'rgba(2,8,20,0.72)';
    for (let building = 0; building < 7; building += 1) {
      const buildingWidth = 18 + ((building + index) % 3) * 8;
      const buildingHeight = 28 + ((building * 19 + roomArt.geometry.detailSeed) % 62);
      const buildingX = x - width / 2 + building * 28 - 8;
      context.fillRect(buildingX, top + height - buildingHeight, buildingWidth, buildingHeight);
      context.fillStyle = rgba(palace.palette.glow, 0.55);
      context.fillRect(buildingX + 5, top + height - buildingHeight + 9, 3, 5);
      context.fillStyle = 'rgba(2,8,20,0.72)';
    }
  } else if (cabin) {
    context.fillStyle = 'rgba(11,23,28,0.52)';
    polygon(context, [
      { x: x - width / 2, y: top + height },
      { x: x - 28, y: top + 45 },
      { x: x + 5, y: top + 76 },
      { x: x + 42, y: top + 33 },
      { x: x + width / 2, y: top + height },
    ]);
    context.fill();
  } else {
    context.fillStyle = 'rgba(255,239,194,0.11)';
    context.beginPath();
    context.arc(x + 28, top + 38, 26, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
  context.strokeStyle = rgba(roomArt.room.accent, 0.62);
  context.lineWidth = 4;
  context.stroke();
  context.strokeStyle = 'rgba(255,255,255,0.24)';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(x, top + 4);
  context.lineTo(x, top + height - 4);
  context.moveTo(x - width / 2 + 5, top + height * 0.54);
  context.lineTo(x + width / 2 - 5, top + height * 0.54);
  if (cabin) {
    context.moveTo(x - width / 2 + 8, top + 8);
    context.lineTo(x + width / 2 - 8, top + height - 8);
    context.moveTo(x + width / 2 - 8, top + 8);
    context.lineTo(x - width / 2 + 8, top + height - 8);
  }
  context.stroke();
  polygon(context, [
    { x: x - width / 2 - 22, y: top + height + 8 },
    { x: x + width / 2 + 22, y: top + height + 8 },
    { x: x + width / 2 + 12, y: top + height + 22 },
    { x: x - width / 2 - 12, y: top + height + 22 },
  ]);
  context.fillStyle = 'rgba(18,13,12,0.78)';
  context.fill();
  context.restore();
};

/** Returns a cached offscreen canvas containing the static shell, floor, motif, and landmark. */
export const drawStaticRoom = (state: RoomRenderState) => {
  const cacheKey = `${state.palace.id}:${state.roomArt.room.id}:${state.roomArt.wall.signature}:${state.roomArt.room.accent}`;
  const cached = staticRoomCache.get(cacheKey);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  canvas.width = ROOM_WIDTH;
  canvas.height = ROOM_HEIGHT;
  const context = canvas.getContext('2d');
  if (!context) return canvas;
  const { palace, roomArt } = state;

  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  const background = context.createLinearGradient(0, 0, 0, ROOM_HEIGHT);
  background.addColorStop(0, palace.palette.background);
  background.addColorStop(0.52, palace.palette.surface);
  background.addColorStop(1, palace.palette.floor);
  context.fillStyle = background;
  context.fillRect(0, 0, ROOM_WIDTH, ROOM_HEIGHT);

  polygon(context, [
    { x: 0, y: 0 },
    { x: ROOM_WIDTH, y: 0 },
    { x: 1218, y: 48 },
    { x: 62, y: 48 },
  ]);
  context.fillStyle = 'rgba(0,0,0,0.34)';
  context.fill();

  const wall = context.createLinearGradient(0, 42, 0, FLOOR_HORIZON);
  wall.addColorStop(0, rgba(palace.palette.wall, palace.id === 'algorithms-house' ? 0.62 : 0.28));
  wall.addColorStop(0.68, rgba(palace.palette.surface, 0.72));
  wall.addColorStop(1, rgba(palace.palette.background, 0.72));
  context.fillStyle = wall;
  context.fillRect(62, 46, 1156, FLOOR_HORIZON - 46);
  drawWallMaterial(context, state);

  const drawSideWall = (side: 'left' | 'right') => {
    const left = side === 'left';
    const innerX = left ? ROOM_SIDE_WALL_DEPTH : ROOM_WIDTH - ROOM_SIDE_WALL_DEPTH;
    const edgeX = left ? 0 : ROOM_WIDTH;
    const gradient = context.createLinearGradient(edgeX, 0, innerX, 0);
    gradient.addColorStop(0, rgba(palace.palette.background, 0.99));
    gradient.addColorStop(0.5, rgba(palace.palette.wall, 0.94));
    gradient.addColorStop(1, rgba(palace.palette.surface, 0.88));
    polygon(context, [
      { x: edgeX, y: 0 },
      { x: left ? 62 : 1218, y: 48 },
      { x: left ? 62 : 1218, y: FLOOR_HORIZON },
      { x: innerX, y: 410 },
      { x: innerX, y: ROOM_HEIGHT },
      { x: edgeX, y: ROOM_HEIGHT },
    ]);
    context.fillStyle = gradient;
    context.fill();
    context.strokeStyle = rgba(roomArt.room.accent, 0.46);
    context.lineWidth = roomArt.geometry.shell === 'timber-frame' ? 8 : 3;
    context.beginPath();
    context.moveTo(left ? 62 : 1218, 48);
    context.lineTo(innerX, 410);
    context.lineTo(innerX, ROOM_HEIGHT);
    context.stroke();
    context.strokeStyle = rgba(roomArt.room.accent, 0.22);
    context.lineWidth = 2;
    for (const y of [104, 178, 252]) {
      context.beginPath();
      context.moveTo(edgeX, y - 24);
      context.lineTo(left ? 78 : 1202, y);
      context.stroke();
    }
    if (roomArt.geometry.shell === 'riveted-bays') {
      context.fillStyle = rgba(roomArt.room.accent, 0.68);
      for (const y of [78, 146, 214, 282, 348, 690]) {
        context.beginPath();
        context.arc(left ? 32 : 1248, y, 3, 0, Math.PI * 2);
        context.fill();
      }
    } else if (roomArt.geometry.shell === 'paneled-manor') {
      context.strokeStyle = 'rgba(255,240,214,0.18)';
      for (const y of [92, 190, 288]) {
        roundRect(context, left ? 10 : 1194, y, 76, 72, 9);
        context.stroke();
      }
    } else {
      context.strokeStyle = 'rgba(255,224,178,0.22)';
      context.lineWidth = 7;
      context.beginPath();
      context.moveTo(left ? 8 : 1272, 72);
      context.lineTo(left ? 92 : 1188, 292);
      context.moveTo(left ? 92 : 1188, 72);
      context.lineTo(left ? 8 : 1272, 292);
      context.stroke();
    }
  };
  const bayWidth = 1156 / roomArt.geometry.wallBays;
  context.strokeStyle = rgba(
    roomArt.room.accent,
    roomArt.geometry.shell === 'riveted-bays' ? 0.35 : 0.2,
  );
  context.lineWidth = roomArt.geometry.shell === 'timber-frame' ? 13 : 3;
  for (let bay = 1; bay < roomArt.geometry.wallBays; bay += 1) {
    const x = 62 + bayWidth * bay;
    context.beginPath();
    context.moveTo(x, 50);
    context.lineTo(x, 290);
    context.stroke();
    if (roomArt.geometry.shell === 'riveted-bays') {
      context.fillStyle = rgba(roomArt.room.accent, 0.62);
      for (const y of [68, 122, 176, 230, 280]) {
        context.beginPath();
        context.arc(x, y, 3, 0, Math.PI * 2);
        context.fill();
      }
    }
  }
  drawBayArchitecture(context, state);

  const wainscotY = FLOOR_HORIZON - roomArt.geometry.wainscotHeight;
  context.fillStyle =
    roomArt.geometry.shell === 'timber-frame'
      ? 'rgba(74,42,24,0.62)'
      : roomArt.geometry.shell === 'riveted-bays'
        ? 'rgba(7,20,42,0.7)'
        : 'rgba(92,55,34,0.48)';
  context.fillRect(62, wainscotY, 1156, roomArt.geometry.wainscotHeight);
  context.strokeStyle = rgba(roomArt.room.accent, 0.45);
  context.lineWidth = 5;
  context.strokeRect(62, wainscotY, 1156, roomArt.geometry.wainscotHeight);
  if (roomArt.geometry.shell === 'paneled-manor') {
    context.strokeStyle = 'rgba(255,244,218,0.18)';
    context.lineWidth = 2;
    for (let x = 82; x < 1200; x += 124)
      context.strokeRect(x, wainscotY + 14, 96, roomArt.geometry.wainscotHeight - 28);
  }
  drawWainscotPattern(context, state, wainscotY);

  windowPositions(roomArt.geometry.windowCount).forEach((x, index) =>
    drawWindow(context, state, x, index),
  );

  const floor = context.createLinearGradient(0, FLOOR_HORIZON, 0, ROOM_HEIGHT);
  floor.addColorStop(0, rgba(palace.palette.floor, 0.9));
  floor.addColorStop(1, rgba(palace.palette.background, 0.92));
  context.fillStyle = floor;
  context.fillRect(0, FLOOR_HORIZON, ROOM_WIDTH, ROOM_HEIGHT - FLOOR_HORIZON);
  drawFloorPattern(context, state);
  drawCutawayChambers(context, state);
  drawSideWall('left');
  drawSideWall('right');

  polygon(context, [
    { x: 62, y: FLOOR_HORIZON - 10 },
    { x: 1218, y: FLOOR_HORIZON - 10 },
    { x: ROOM_WIDTH, y: FLOOR_HORIZON + 24 },
    { x: 0, y: FLOOR_HORIZON + 24 },
  ]);
  context.fillStyle =
    roomArt.geometry.shell === 'riveted-bays'
      ? '#8f6933'
      : roomArt.geometry.shell === 'timber-frame'
        ? '#4f2e1b'
        : '#80552f';
  context.fill();
  context.strokeStyle = rgba(roomArt.room.accent, 0.42);
  context.lineWidth = 3;
  context.stroke();

  for (let beam = 0; beam < roomArt.geometry.ceilingBeams; beam += 1) {
    const x = 170 + (940 / Math.max(1, roomArt.geometry.ceilingBeams - 1)) * beam;
    polygon(context, [
      { x: x - 18, y: 0 },
      { x: x + 18, y: 0 },
      { x: 640 + (x - 640) * 0.72 + 10, y: 54 },
      { x: 640 + (x - 640) * 0.72 - 10, y: 54 },
    ]);
    context.fillStyle =
      roomArt.geometry.shell === 'riveted-bays' ? 'rgba(164,119,49,0.64)' : 'rgba(74,43,26,0.78)';
    context.fill();
  }

  drawStoryMotif(context, state);
  drawRoomLandmark(context, roomArt.memoryIdentity.landmark);

  context.fillStyle = 'rgba(255,255,255,0.045)';
  context.beginPath();
  context.moveTo(260, FLOOR_HORIZON);
  context.lineTo(1020, FLOOR_HORIZON);
  context.lineTo(1220, 720);
  context.lineTo(60, 720);
  context.closePath();
  context.fill();

  const cornerShade = context.createLinearGradient(0, 0, ROOM_WIDTH, 0);
  cornerShade.addColorStop(0, 'rgba(0,0,0,0.42)');
  cornerShade.addColorStop(0.14, 'rgba(0,0,0,0)');
  cornerShade.addColorStop(0.86, 'rgba(0,0,0,0)');
  cornerShade.addColorStop(1, 'rgba(0,0,0,0.42)');
  context.fillStyle = cornerShade;
  context.fillRect(0, 0, ROOM_WIDTH, ROOM_HEIGHT);

  staticRoomCache.set(cacheKey, canvas);
  return canvas;
};
