import type { PlacedProp } from '../roomArt';
import { drawAtlasSprite, polygon, rgba, roundRect, type AssetMap } from './canvasPrimitives';

const drawFurnitureFallback = (context: CanvasRenderingContext2D, prop: PlacedProp) => {
  const { point, width, height, tint, kind } = prop;
  context.save();
  context.translate(point.x, point.y);
  if (prop.construction === 'interior-partition') {
    const timber = /timber|hewn/.test(kind);
    const manor = /manor|carved/.test(kind);
    context.shadowColor = 'rgba(0,0,0,0.48)';
    context.shadowBlur = 18;
    const face = context.createLinearGradient(-width / 2, 0, width / 2, 0);
    face.addColorStop(0, timber ? '#3d2619' : manor ? '#4b3529' : 'rgba(18,14,17,0.98)');
    face.addColorStop(0.45, timber ? '#8b5d34' : manor ? rgba(tint, 0.32) : rgba(tint, 0.42));
    face.addColorStop(1, timber ? '#24160f' : manor ? '#251917' : 'rgba(8,9,14,0.98)');
    polygon(context, [
      { x: -width / 2, y: -height },
      { x: width / 2, y: -height },
      { x: width / 2 + 8, y: -24 },
      { x: width * 0.72, y: 0 },
      { x: -width * 0.72, y: 0 },
      { x: -width / 2 - 8, y: -24 },
    ]);
    context.fillStyle = face;
    context.fill();
    context.shadowBlur = 0;
    context.strokeStyle = rgba(tint, 0.76);
    context.lineWidth = 3;
    context.stroke();
    context.fillStyle = timber ? 'rgba(255,224,168,0.08)' : 'rgba(255,255,255,0.08)';
    context.fillRect(-width / 2 + 7, -height + 18, width - 14, height - 58);
    context.strokeStyle = rgba(tint, 0.38);
    context.lineWidth = 2;
    for (let y = -height + 36; y < -44; y += 52) {
      context.beginPath();
      context.moveTo(-width / 2 + 8, y);
      context.lineTo(width / 2 - 8, y);
      context.stroke();
      if (!timber && !manor) {
        for (const x of [-width / 2 + 11, width / 2 - 11]) {
          context.fillStyle = rgba(tint, 0.76);
          context.beginPath();
          context.arc(x, y, 3, 0, Math.PI * 2);
          context.fill();
        }
      }
    }
    if (timber) {
      context.strokeStyle = 'rgba(43,24,15,0.84)';
      context.lineWidth = 7;
      context.beginPath();
      context.moveTo(-width / 2 + 8, -height + 34);
      context.lineTo(width / 2 - 8, -58);
      context.moveTo(width / 2 - 8, -height + 34);
      context.lineTo(-width / 2 + 8, -58);
      context.stroke();
    } else if (manor) {
      context.strokeStyle = 'rgba(255,232,196,0.18)';
      context.lineWidth = 2;
      for (let y = -height + 30; y < -74; y += 78) {
        roundRect(context, -width / 2 + 10, y, width - 20, 58, 9);
        context.stroke();
      }
    }
    context.fillStyle = 'rgba(6,8,13,0.94)';
    roundRect(context, -72, -30, 144, 28, 14);
    context.fill();
    context.strokeStyle = rgba(tint, 0.58);
    context.stroke();
    context.fillStyle = 'rgba(255,255,255,0.72)';
    context.font = '800 9px ui-sans-serif, system-ui, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText('OPEN PASSAGE', 0, -16);
    context.restore();
    return;
  }
  if (prop.construction === 'wall-detail') {
    context.shadowColor = 'rgba(0,0,0,0.45)';
    context.shadowBlur = 12;
    roundRect(context, -width / 2, -height, width, height, 12);
    context.fillStyle = 'rgba(41,28,24,0.94)';
    context.fill();
    context.shadowBlur = 0;
    context.strokeStyle = rgba(tint, 0.76);
    context.lineWidth = 6;
    context.stroke();
    context.strokeStyle = 'rgba(255,255,255,0.17)';
    context.lineWidth = 2;
    context.strokeRect(-width / 2 + 14, -height + 14, width - 28, height - 28);
    context.fillStyle = rgba(tint, 0.24);
    context.beginPath();
    context.arc(0, -height / 2, 25, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = rgba(tint, 0.7);
    for (let route = -1; route <= 1; route += 1) {
      context.beginPath();
      context.moveTo(-44, -height / 2 + route * 13);
      context.bezierCurveTo(
        -14,
        -height / 2 - 18,
        18,
        -height / 2 + 22,
        46,
        -height / 2 + route * 9,
      );
      context.stroke();
    }
    context.restore();
    return;
  }

  if (prop.construction === 'practical-light') {
    const glow = context.createRadialGradient(
      0,
      -height * 0.58,
      3,
      0,
      -height * 0.58,
      width * 0.72,
    );
    glow.addColorStop(0, rgba(tint, 0.48));
    glow.addColorStop(1, rgba(tint, 0));
    context.fillStyle = glow;
    context.fillRect(-width, -height * 1.3, width * 2, height * 1.5);
    context.strokeStyle = '#8d6736';
    context.lineWidth = 8;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(-28, -height * 0.86);
    context.lineTo(0, -height * 0.86);
    context.lineTo(0, -height * 0.72);
    context.stroke();
    polygon(context, [
      { x: -24, y: -height * 0.72 },
      { x: 24, y: -height * 0.72 },
      { x: 17, y: -height * 0.3 },
      { x: -17, y: -height * 0.3 },
    ]);
    context.fillStyle = '#f4bb52';
    context.fill();
    context.strokeStyle = 'rgba(255,255,255,0.38)';
    context.lineWidth = 2;
    context.stroke();
    context.restore();
    return;
  }

  if (prop.construction === 'foreground-frame') {
    const frame = context.createLinearGradient(-width / 2, 0, width / 2, 0);
    frame.addColorStop(0, 'rgba(21,13,12,0.98)');
    frame.addColorStop(0.45, rgba(tint, 0.72));
    frame.addColorStop(1, 'rgba(8,8,10,0.96)');
    context.fillStyle = frame;
    roundRect(context, -width * 0.36, -height, width * 0.72, height + 8, 24);
    context.fill();
    context.strokeStyle = 'rgba(255,255,255,0.16)';
    context.lineWidth = 3;
    context.stroke();
    for (const y of [-height * 0.82, -height * 0.5, -height * 0.18]) {
      context.fillStyle = rgba(tint, 0.84);
      context.beginPath();
      context.arc(0, y, 6, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
    return;
  }

  if (prop.construction === 'floor-textile') {
    polygon(context, [
      { x: -width * 0.48, y: -height * 0.42 },
      { x: width * 0.48, y: -height * 0.42 },
      { x: width * 0.42, y: height * 0.18 },
      { x: -width * 0.42, y: height * 0.18 },
    ]);
    context.fillStyle = rgba(tint, 0.34);
    context.fill();
    context.strokeStyle = rgba(tint, 0.72);
    context.lineWidth = 4;
    context.stroke();
    context.restore();
    return;
  }

  const body = context.createLinearGradient(0, -height * 0.72, 0, 0);
  body.addColorStop(0, rgba(tint, 0.66));
  body.addColorStop(0.12, '#9b7041');
  body.addColorStop(1, 'rgba(35,22,20,0.98)');
  const isSeat = /sofa|chair|bench|bed/i.test(kind);
  const isLamp = /lamp|light/i.test(kind);
  const isSurface = /table|desk|counter|workbench|console|anvil/i.test(kind);
  const isStorage = /book|shelf|cabinet|drawer|crate|dresser|sideboard|wall/i.test(kind);

  if (isLamp) {
    context.strokeStyle = '#8c6333';
    context.lineWidth = 9;
    context.beginPath();
    context.moveTo(0, -12);
    context.lineTo(0, -height * 0.68);
    context.stroke();
    polygon(context, [
      { x: -width * 0.3, y: -height * 0.68 },
      { x: width * 0.3, y: -height * 0.68 },
      { x: width * 0.19, y: -height * 0.42 },
      { x: -width * 0.19, y: -height * 0.42 },
    ]);
    context.fillStyle = '#f2c878';
    context.fill();
    context.fillStyle = '#6e4b28';
    context.beginPath();
    context.ellipse(0, -4, width * 0.26, 10, 0, 0, Math.PI * 2);
    context.fill();
  } else if (isSeat) {
    roundRect(context, -width * 0.44, -height * 0.52, width * 0.88, height * 0.46, 24);
    context.fillStyle = body;
    context.fill();
    context.strokeStyle = rgba(tint, 0.7);
    context.lineWidth = 3;
    context.stroke();
    roundRect(context, -width * 0.39, -height * 0.33, width * 0.78, height * 0.24, 15);
    context.fillStyle = rgba(tint, 0.46);
    context.fill();
    context.strokeStyle = 'rgba(255,255,255,0.18)';
    context.beginPath();
    context.moveTo(0, -height * 0.31);
    context.lineTo(0, -height * 0.1);
    context.stroke();
    for (const x of [-width * 0.34, width * 0.34]) {
      context.fillStyle = '#6c4227';
      context.fillRect(x - 5, -height * 0.08, 10, height * 0.12);
    }
  } else if (isSurface) {
    polygon(context, [
      { x: -width * 0.48, y: -height * 0.46 },
      { x: width * 0.4, y: -height * 0.46 },
      { x: width * 0.49, y: -height * 0.34 },
      { x: -width * 0.39, y: -height * 0.34 },
    ]);
    context.fillStyle = '#b88a52';
    context.fill();
    context.strokeStyle = rgba(tint, 0.72);
    context.lineWidth = 3;
    context.stroke();
    for (const x of [-width * 0.32, width * 0.32]) {
      context.fillStyle = '#5b3824';
      context.fillRect(x - 8, -height * 0.34, 16, height * 0.34);
    }
    roundRect(context, -width * 0.2, -height * 0.3, width * 0.4, height * 0.19, 6);
    context.fillStyle = 'rgba(35,22,20,0.94)';
    context.fill();
    for (const x of [-width * 0.12, 0, width * 0.12]) {
      context.fillStyle = rgba(tint, 0.9);
      context.beginPath();
      context.arc(x, -height * 0.2, 3, 0, Math.PI * 2);
      context.fill();
    }
  } else {
    roundRect(context, -width * 0.43, -height * 0.72, width * 0.86, height * 0.72, 16);
    context.fillStyle = body;
    context.fill();
    context.strokeStyle = rgba(tint, 0.68);
    context.lineWidth = 3;
    context.stroke();
    const rows = isStorage ? 3 : 2;
    const columns = isStorage ? 4 : 3;
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const cellWidth = (width * 0.68) / columns;
        const cellHeight = (height * 0.48) / rows;
        const x = -width * 0.34 + column * cellWidth;
        const y = -height * 0.61 + row * cellHeight;
        context.fillStyle = (row + column) % 2 === 0 ? 'rgba(255,255,255,0.1)' : rgba(tint, 0.2);
        context.fillRect(x + 3, y + 3, cellWidth - 7, cellHeight - 7);
        context.fillStyle = rgba(tint, 0.8);
        context.beginPath();
        context.arc(x + cellWidth / 2, y + cellHeight / 2, 2.5, 0, Math.PI * 2);
        context.fill();
      }
    }
  }
  context.restore();
};

const drawContactShadow = (context: CanvasRenderingContext2D, prop: PlacedProp) => {
  if (
    prop.construction === 'wall-detail' ||
    prop.construction === 'practical-light' ||
    prop.construction === 'interior-partition'
  ) {
    return;
  }
  context.save();
  const gradient = context.createRadialGradient(
    prop.point.x,
    prop.point.y + 13,
    2,
    prop.point.x,
    prop.point.y + 13,
    prop.shadow.width / 2,
  );
  gradient.addColorStop(0, `rgba(0,0,0,${prop.shadow.opacity})`);
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  context.fillStyle = gradient;
  context.beginPath();
  context.ellipse(
    prop.point.x,
    prop.point.y + 13,
    prop.shadow.width / 2,
    prop.shadow.depth / 2,
    0,
    0,
    Math.PI * 2,
  );
  context.fill();
  context.restore();
};

/** Draws a placed room prop using its atlas sprite or procedural fallback silhouette. */
export const drawFurniture = (
  context: CanvasRenderingContext2D,
  prop: PlacedProp,
  assets: AssetMap,
) => {
  drawContactShadow(context, prop);
  context.save();
  context.globalAlpha = prop.construction === 'floor-textile' ? 0.9 : 0.98;
  const usedSprite = drawAtlasSprite(
    context,
    assets,
    prop.sprite,
    prop.point.x,
    prop.point.y + 24,
    prop.width,
    prop.height,
  );
  context.restore();
  if (!usedSprite) drawFurnitureFallback(context, prop);
};
