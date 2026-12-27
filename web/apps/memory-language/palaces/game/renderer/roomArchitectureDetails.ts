import { FLOOR_HORIZON, ROOM_HEIGHT, ROOM_WIDTH, type RoomArtDirection } from '../roomArt';
import type { RoomLandmark } from '../roomIdentity';
import { identitySeed, polygon, rgba, roundRect, type RoomRenderState } from './canvasPrimitives';

export const drawWallMaterial = (context: CanvasRenderingContext2D, state: RoomRenderState) => {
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

export const drawBayArchitecture = (context: CanvasRenderingContext2D, state: RoomRenderState) => {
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

export const drawWainscotPattern = (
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

export const drawStoryMotif = (context: CanvasRenderingContext2D, state: RoomRenderState) => {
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

export const drawCutawayChambers = (context: CanvasRenderingContext2D, state: RoomRenderState) => {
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

export const drawRoomLandmark = (context: CanvasRenderingContext2D, landmark: RoomLandmark) => {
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
  context.fillText(label.toUpperCase(), 0, height / 2 - 12, width - 20);
  context.restore();
};
