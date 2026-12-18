import type { HallwayResidentArt } from '../hallwayArt';
import { residentFill, rgba, roundRect } from './hallwayPrimitives';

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

export const MANOR_HALLWAY_RESIDENTS = {
  'owl-librarian': drawOwlLibrarian,
  'mouse-knight': drawMouseKnight,
  'tea-witch': drawTeaWitch,
  'map-fox': drawMapFox,
  'goat-carpenter': drawGoatCarpenter,
  'story-bear': drawStoryBear,
} as const satisfies Partial<
  Record<
    HallwayResidentArt['kind'],
    (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => void
  >
>;
