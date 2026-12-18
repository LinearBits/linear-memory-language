import { FLOOR_HORIZON, ROOM_HEIGHT, ROOM_WIDTH, type RoomArtDirection } from '../roomArt';
import type { RoomLandmark } from '../roomIdentity';
import { getRoomDoorLayout, ROOM_SIDE_WALL_DEPTH } from '../roomVisualContracts';
import { createBoundedCanvasCache } from './canvasCache';
import { identitySeed, polygon, rgba, roundRect, type RoomRenderState } from './canvasPrimitives';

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

const drawWallMaterial = (context: CanvasRenderingContext2D, state: RoomRenderState) => {
  const { roomArt } = state;
  const material = roomArt.wall.material;
  const seed = roomArt.wall.detailSeed;
  context.save();
  context.beginPath();
  context.rect(62, 46, 1156, FLOOR_HORIZON - 46);
  context.clip();
  context.strokeStyle = rgba(roomArt.room.accent, 0.2);
  context.fillStyle = rgba(roomArt.room.accent, 0.07);
  context.lineWidth = 1.6;

  if (/brick/.test(material)) {
    for (let y = 58; y < FLOOR_HORIZON; y += 30) {
      context.beginPath();
      context.moveTo(62, y);
      context.lineTo(1218, y);
      context.stroke();
      const offset = (Math.floor(y / 30) + seed) % 2 === 0 ? 0 : 52;
      for (let x = 62 + offset; x < 1218; x += 104) {
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(x, y + 30);
        context.stroke();
      }
    }
  } else if (/tile|enamel|ceramic/.test(material)) {
    const cell = /lab|white/.test(material) ? 48 : 58;
    for (let x = 62; x <= 1218; x += cell) {
      context.beginPath();
      context.moveTo(x, 46);
      context.lineTo(x, FLOOR_HORIZON);
      context.stroke();
    }
    for (let y = 54; y < FLOOR_HORIZON; y += cell * 0.72) {
      context.beginPath();
      context.moveTo(62, y);
      context.lineTo(1218, y);
      context.stroke();
    }
  } else if (/log|oak|walnut|rail-panel/.test(material)) {
    for (let y = 60; y < FLOOR_HORIZON; y += 34) {
      context.strokeStyle =
        y % 68 === 0 ? rgba(roomArt.room.accent, 0.24) : 'rgba(255,232,195,0.1)';
      context.beginPath();
      context.moveTo(62, y);
      context.bezierCurveTo(330, y - 5, 730, y + 7, 1218, y - 2);
      context.stroke();
    }
  } else if (/stone/.test(material)) {
    for (let y = 58; y < FLOOR_HORIZON; y += 42) {
      const offset = ((y + seed) % 3) * 23;
      for (let x = 42 + offset; x < 1218; x += 116) {
        roundRect(context, x, y, 104, 34, 8);
        context.stroke();
      }
    }
  } else if (/fabric|paper|linen|limewash|plaster/.test(material)) {
    const spacing = 52 + (seed % 3) * 8;
    for (let x = 72; x < 1218; x += spacing) {
      context.beginPath();
      context.moveTo(x, 48);
      context.lineTo(x + spacing / 2, FLOOR_HORIZON);
      context.moveTo(x + spacing / 2, 48);
      context.lineTo(x, FLOOR_HORIZON);
      context.stroke();
    }
  } else {
    for (let x = 78; x < 1218; x += 142) {
      roundRect(context, x, 62, 120, FLOOR_HORIZON - 82, 14);
      context.fill();
      context.stroke();
      for (const y of [82, FLOOR_HORIZON - 36]) {
        context.fillStyle = rgba(roomArt.room.accent, 0.34);
        context.beginPath();
        context.arc(x + 14, y, 3, 0, Math.PI * 2);
        context.arc(x + 106, y, 3, 0, Math.PI * 2);
        context.fill();
      }
    }
  }
  context.restore();
};

const drawBayArchitecture = (context: CanvasRenderingContext2D, state: RoomRenderState) => {
  const { roomArt } = state;
  const style = roomArt.wall.bayStyle;
  const bayWidth = 1156 / roomArt.geometry.wallBays;
  context.save();
  context.strokeStyle = rgba(roomArt.room.accent, 0.32);
  context.fillStyle = rgba(roomArt.room.accent, 0.1);
  context.lineWidth = 3;
  for (let bay = 0; bay < roomArt.geometry.wallBays; bay += 1) {
    const left = 62 + bayWidth * bay;
    const right = left + bayWidth;
    const center = (left + right) / 2;
    if (/pipe|ribs|channels|conduits|casings|piers|posts|uprights/.test(style)) {
      for (const x of [left + 14, right - 14]) {
        context.beginPath();
        context.moveTo(x, 52);
        context.lineTo(x, FLOOR_HORIZON - 8);
        context.stroke();
        for (const y of [88, 174, 264]) {
          context.beginPath();
          context.arc(x, y, 5, 0, Math.PI * 2);
          context.fill();
        }
      }
    } else if (/brace|timber-x/.test(style)) {
      context.lineWidth = 8;
      context.beginPath();
      context.moveTo(left + 16, 58);
      context.lineTo(right - 16, FLOOR_HORIZON - 14);
      context.moveTo(right - 16, 58);
      context.lineTo(left + 16, FLOOR_HORIZON - 14);
      context.stroke();
    } else if (/arches|tracery|canopy|dome/.test(style)) {
      context.beginPath();
      context.moveTo(left + 14, FLOOR_HORIZON - 8);
      context.quadraticCurveTo(center, 34, right - 14, FLOOR_HORIZON - 8);
      context.stroke();
    } else if (/grid|tile/.test(style)) {
      for (const y of [104, 158, 212, 266]) {
        context.beginPath();
        context.moveTo(left + 10, y);
        context.lineTo(right - 10, y);
        context.stroke();
      }
    } else if (/book|plate|picture|rail-frames/.test(style)) {
      for (const y of [98, 174, 250]) {
        context.fillRect(left + 12, y, bayWidth - 24, 8);
      }
    } else {
      roundRect(context, left + 14, 62, bayWidth - 28, FLOOR_HORIZON - 86, 12);
      context.stroke();
    }
  }
  context.restore();
};

const drawWainscotPattern = (
  context: CanvasRenderingContext2D,
  state: RoomRenderState,
  top: number,
) => {
  const { roomArt } = state;
  const pattern = roomArt.wall.wainscot;
  context.save();
  context.strokeStyle = rgba(roomArt.room.accent, 0.38);
  context.fillStyle = rgba(roomArt.room.accent, 0.22);
  context.lineWidth = 2;
  if (pattern === 'slatted') {
    for (let x = 72; x < 1218; x += 26) context.fillRect(x, top + 8, 8, FLOOR_HORIZON - top - 16);
  } else if (pattern === 'riveted') {
    for (let x = 82; x < 1218; x += 66) {
      for (const y of [top + 15, FLOOR_HORIZON - 15]) {
        context.beginPath();
        context.arc(x, y, 3, 0, Math.PI * 2);
        context.fill();
      }
    }
  } else if (pattern === 'tiled') {
    for (let x = 62; x < 1218; x += 58) context.strokeRect(x, top, 58, FLOOR_HORIZON - top);
  } else if (pattern === 'bookmatched') {
    for (let x = 74; x < 1218; x += 92) {
      context.beginPath();
      context.moveTo(x, FLOOR_HORIZON - 8);
      context.lineTo(x + 46, top + 8);
      context.lineTo(x + 92, FLOOR_HORIZON - 8);
      context.stroke();
    }
  } else if (pattern === 'stone-band') {
    for (let x = 72; x < 1218; x += 112) {
      roundRect(context, x, top + 8, 98, FLOOR_HORIZON - top - 16, 8);
      context.stroke();
    }
  } else if (pattern === 'inset') {
    for (let x = 82; x < 1190; x += 138) {
      roundRect(context, x, top + 12, 112, FLOOR_HORIZON - top - 24, 8);
      context.stroke();
    }
  }
  context.restore();
};

const motifAnchorX = (roomArt: RoomArtDirection) => {
  const anchors =
    roomArt.geometry.windowCount === 1
      ? [300, 940, 1040]
      : roomArt.geometry.windowCount === 2
        ? [150, 640, 1130]
        : roomArt.geometry.windowCount === 4
          ? [365, 640, 915]
          : [120, 460, 1160];
  return anchors[{ left: 0, center: 1, right: 2 }[roomArt.wall.featureBay]]!;
};

const drawStoryMotif = (context: CanvasRenderingContext2D, state: RoomRenderState) => {
  const { roomArt, palace } = state;
  const x = motifAnchorX(roomArt);
  const y = (x < 400 ? 178 : 132) + roomArt.wall.motifVariant * 6;
  const motif = roomArt.wall.motif;
  context.save();
  context.translate(x, y);
  context.shadowColor = 'rgba(0,0,0,0.42)';
  context.shadowBlur = 12;
  roundRect(context, -76, -46, 152, 92, 18);
  context.fillStyle = rgba(palace.palette.background, 0.86);
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = rgba(roomArt.room.accent, 0.72);
  context.fillStyle = rgba(roomArt.room.accent, 0.38);
  context.lineWidth = 3;
  context.stroke();

  if (/bars|stairs|profile|product/.test(motif)) {
    const heights = motif === 'water-profile' ? [18, 38, 22, 48, 28] : [12, 22, 32, 42, 30];
    heights.forEach((height, index) => {
      context.fillRect(-55 + index * 24, 26 - height, 14, height);
    });
    if (motif === 'water-profile') {
      context.strokeStyle = rgba('#72e7ff', 0.84);
      context.beginPath();
      context.moveTo(-61, -12);
      context.lineTo(59, -12);
      context.stroke();
    }
  } else if (/tree|links|network|rings|cycle/.test(motif)) {
    const nodes = [
      { x: 0, y: -28 },
      { x: -42, y: 4 },
      { x: 42, y: 4 },
      { x: -22, y: 30 },
      { x: 24, y: 30 },
    ];
    context.beginPath();
    nodes.slice(1).forEach((node, index) => {
      const parent =
        motif === 'cycle-loop' ? nodes[(index + 2) % nodes.length]! : nodes[Math.floor(index / 2)]!;
      context.moveTo(parent.x, parent.y);
      context.lineTo(node.x, node.y);
    });
    if (motif === 'cycle-loop') {
      context.moveTo(nodes[4]!.x, nodes[4]!.y);
      context.lineTo(nodes[0]!.x, nodes[0]!.y);
    }
    context.stroke();
    nodes.forEach((node, index) => {
      context.beginPath();
      context.arc(
        node.x,
        node.y,
        6 + ((index + roomArt.wall.motifVariant) % 2) * 2,
        0,
        Math.PI * 2,
      );
      context.fill();
    });
  } else if (/bit-grid|state-table|divide-quadrants/.test(motif)) {
    for (let row = 0; row < 3; row += 1) {
      for (let column = 0; column < 4; column += 1) {
        const active = (row * 4 + column + roomArt.wall.detailSeed) % 3 !== 0;
        context.fillStyle = active ? rgba(roomArt.room.accent, 0.64) : 'rgba(255,255,255,0.08)';
        roundRect(context, -50 + column * 27, -29 + row * 23, 20, 16, 4);
        context.fill();
      }
    }
  } else if (/interval|sliding-frame|binary-split/.test(motif)) {
    for (let index = 0; index < 3; index += 1) {
      context.strokeStyle = rgba(roomArt.room.accent, 0.42 + index * 0.15);
      roundRect(context, -56 + index * 24, -28 + index * 15, 76, 30, 10);
      context.stroke();
    }
  } else if (motif === 'constellation' || motif === 'top-k-crown') {
    const points = [-52, -26, 0, 26, 52].map((pointX, index) => ({
      x: pointX,
      y:
        motif === 'top-k-crown'
          ? index % 2 === 0
            ? 8
            : -25
          : -22 + ((index * 19 + roomArt.wall.detailSeed) % 48),
    }));
    context.beginPath();
    points.forEach((point, index) =>
      index === 0 ? context.moveTo(point.x, point.y) : context.lineTo(point.x, point.y),
    );
    context.stroke();
    points.forEach((point) => {
      context.beginPath();
      context.arc(point.x, point.y, 5, 0, Math.PI * 2);
      context.fill();
    });
  } else {
    for (let route = -1; route <= 1; route += 1) {
      context.beginPath();
      context.moveTo(-56, route * 18);
      context.bezierCurveTo(-18, -38 + route * 7, 18, 36 - route * 6, 56, route * 16);
      context.stroke();
    }
  }
  context.restore();
};

const drawCutawayChambers = (context: CanvasRenderingContext2D, state: RoomRenderState) => {
  const { partitionX } = state.roomArt.composition;
  const leftChamber = partitionX < ROOM_WIDTH / 2;
  context.save();
  context.fillStyle = rgba(state.roomArt.room.accent, 0.055);
  if (leftChamber) {
    context.fillRect(0, 46, partitionX, ROOM_HEIGHT - 46);
  } else {
    context.fillRect(partitionX, 46, ROOM_WIDTH - partitionX, ROOM_HEIGHT - 46);
  }
  context.strokeStyle = rgba(state.roomArt.room.accent, 0.24);
  context.lineWidth = 3;
  context.setLineDash([12, 14]);
  context.beginPath();
  context.moveTo(partitionX, FLOOR_HORIZON);
  context.lineTo(partitionX, ROOM_HEIGHT);
  context.stroke();
  context.setLineDash([]);
  context.fillStyle = 'rgba(255,255,255,0.48)';
  context.font = '800 10px ui-sans-serif, system-ui, sans-serif';
  context.textAlign = 'center';
  context.fillText(
    'STORY CHAMBER',
    leftChamber ? partitionX / 2 : (partitionX + ROOM_WIDTH) / 2,
    FLOOR_HORIZON + 28,
  );
  context.restore();
};

const drawRoomLandmark = (context: CanvasRenderingContext2D, landmark: RoomLandmark) => {
  const seed = identitySeed(landmark.id);
  const { x, y } = landmark.point;
  const width = landmark.width;
  const height = landmark.height;
  context.save();
  context.translate(x, y);
  context.shadowColor = 'rgba(0,0,0,0.46)';
  context.shadowBlur = 18;
  roundRect(context, -width / 2, -height / 2, width, height, 18);
  context.fillStyle = 'rgba(5,9,16,0.9)';
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = rgba(landmark.accent, 0.86);
  context.lineWidth = 3;
  context.stroke();
  context.fillStyle = rgba(landmark.accent, 0.12);
  roundRect(context, -width / 2 + 9, -height / 2 + 9, width - 18, height - 34, 12);
  context.fill();
  context.strokeStyle = rgba(landmark.accent, 0.72);
  context.fillStyle = rgba(landmark.accent, 0.58);
  context.lineWidth = 3;
  const iconY = -10;
  if (landmark.kind === 'working-machine') {
    for (const [gearX, radius] of [
      [-30, 18],
      [6, 24],
      [38, 14],
    ] as const) {
      context.beginPath();
      context.arc(gearX, iconY, radius, 0, Math.PI * 2);
      context.stroke();
      for (let spoke = 0; spoke < 6; spoke += 1) {
        const angle = (spoke * Math.PI) / 3 + (seed % 7) * 0.08;
        context.beginPath();
        context.moveTo(gearX + Math.cos(angle) * 5, iconY + Math.sin(angle) * 5);
        context.lineTo(gearX + Math.cos(angle) * radius, iconY + Math.sin(angle) * radius);
        context.stroke();
      }
    }
  } else if (landmark.kind === 'architectural-feature') {
    context.beginPath();
    context.moveTo(-46, 24);
    context.lineTo(-46, -2);
    context.quadraticCurveTo(0, -56, 46, -2);
    context.lineTo(46, 24);
    context.stroke();
    for (const offset of [-22, 0, 22]) {
      context.beginPath();
      context.moveTo(offset, 22);
      context.lineTo(offset, -12 - Math.abs(offset) / 2);
      context.stroke();
    }
  } else if (landmark.kind === 'hanging-mobile') {
    context.beginPath();
    context.moveTo(-50, -32);
    context.lineTo(50, -32);
    context.stroke();
    for (let item = 0; item < 5; item += 1) {
      const itemX = -42 + item * 21;
      const stringHeight = 24 + ((seed >> item) % 20);
      context.beginPath();
      context.moveTo(itemX, -32);
      context.lineTo(itemX, -32 + stringHeight);
      context.stroke();
      context.beginPath();
      context.arc(itemX, -28 + stringHeight, 5 + (item % 2) * 2, 0, Math.PI * 2);
      context.fill();
    }
  } else if (landmark.kind === 'floor-sculpture') {
    polygon(context, [
      { x: -44, y: 24 },
      { x: -20, y: -22 },
      { x: 0, y: 10 },
      { x: 22, y: -34 },
      { x: 46, y: 24 },
    ]);
    context.stroke();
    context.fillStyle = rgba(landmark.accent, 0.3);
    context.fill();
  } else {
    const nodes = Array.from({ length: 6 }, (_, index) => ({
      x: -48 + index * 19,
      y: -24 + ((seed >> index) % 48),
    }));
    context.beginPath();
    nodes.forEach((node, index) =>
      index === 0 ? context.moveTo(node.x, node.y) : context.lineTo(node.x, node.y),
    );
    context.stroke();
    nodes.forEach((node, index) => {
      context.beginPath();
      context.arc(node.x, node.y, 4 + (index % 3), 0, Math.PI * 2);
      context.fill();
    });
  }
  context.fillStyle = 'rgba(255,255,255,0.9)';
  context.font = '800 10px ui-sans-serif, system-ui, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  const label = landmark.name.length > 24 ? `${landmark.name.slice(0, 23)}…` : landmark.name;
  context.fillText(label.toUpperCase(), 0, height / 2 - 12);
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
