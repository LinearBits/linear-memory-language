import type { HallwayResidentArt } from '../hallwayArt';
import { residentFill, rgba, roundRect } from './hallwayPrimitives';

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

export const CITY_HALLWAY_RESIDENTS = {
  'signal-heron': drawSignalHeron,
  'parcel-bot': drawParcelBot,
  'star-moth': drawStarMoth,
  'clockwork-whale': drawClockworkWhale,
  'moon-cat': drawMoonCat,
} as const satisfies Partial<
  Record<
    HallwayResidentArt['kind'],
    (context: CanvasRenderingContext2D, resident: HallwayResidentArt) => void
  >
>;
