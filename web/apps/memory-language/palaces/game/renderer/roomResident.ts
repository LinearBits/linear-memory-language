import type { RoomResident } from '../roomIdentity';
import { identitySeed, rgba, roundRect, type RoomRenderState } from './canvasPrimitives';
import { drawResidentAccessory } from './roomResidentAccessory';
import {
  drawAnimalResident,
  drawAutomatonResident,
  drawSpiritResident,
} from './roomResidentFigures';

const drawHumanoidResident = (
  context: CanvasRenderingContext2D,
  resident: RoomResident,
  seed: number,
  cue: string,
  primary: string,
  secondary: string,
  dark: string,
) => {
  const skinTones = ['#9a5f43', '#b87855', '#d29a72', '#7f4d39', '#c4825f'] as const;
  const skin = skinTones[seed % skinTones.length]!;
  context.strokeStyle = '#3c2d2a';
  context.lineWidth = 11;
  context.lineCap = 'round';
  context.beginPath();
  context.moveTo(-13, -20);
  context.lineTo(-15, 5);
  context.moveTo(13, -20);
  context.lineTo(15, 5);
  context.stroke();
  context.fillStyle = '#70472e';
  for (const footX of [-17, 17]) {
    context.beginPath();
    context.ellipse(footX, 7, 13, 6, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#2a2525';
    context.lineWidth = 2;
    context.stroke();
  }
  context.strokeStyle = dark;
  context.lineWidth = 12;
  context.beginPath();
  context.moveTo(-24, -77);
  context.quadraticCurveTo(-42, -61, -38, -37);
  context.moveTo(24, -77);
  context.quadraticCurveTo(43, -63, 39, -37);
  context.stroke();
  context.fillStyle = skin;
  for (const hand of [
    { x: -38, y: -34 },
    { x: 39, y: -34 },
  ]) {
    context.beginPath();
    context.arc(hand.x, hand.y, 6, 0, Math.PI * 2);
    context.fill();
  }
  const coat = context.createLinearGradient(-31, -95, 31, -13);
  coat.addColorStop(0, rgba(resident.accent, 0.76));
  coat.addColorStop(0.28, primary);
  coat.addColorStop(1, dark);
  context.fillStyle = coat;
  context.beginPath();
  context.moveTo(-32, -88);
  context.quadraticCurveTo(0, -103, 32, -88);
  context.lineTo(25, -18);
  context.quadraticCurveTo(0, -6, -25, -18);
  context.closePath();
  context.fill();
  context.strokeStyle = '#2b2830';
  context.lineWidth = 3;
  context.stroke();
  context.fillStyle = secondary;
  context.beginPath();
  context.moveTo(-24, -88);
  context.lineTo(-5, -67);
  context.lineTo(0, -88);
  context.lineTo(5, -67);
  context.lineTo(24, -88);
  context.lineTo(11, -54);
  context.lineTo(-11, -54);
  context.closePath();
  context.fill();
  context.strokeStyle = rgba(resident.accent, 0.82);
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(-24, -30);
  context.quadraticCurveTo(0, -20, 24, -30);
  context.stroke();
  for (const y of [-48, -37, -26]) {
    context.fillStyle = '#f3cf78';
    context.beginPath();
    context.arc(0, y, 2.4, 0, Math.PI * 2);
    context.fill();
  }
  if (/apron/.test(cue)) {
    context.fillStyle = rgba(secondary, 0.92);
    roundRect(context, -21, -61, 42, 40, 8);
    context.fill();
    context.strokeStyle = 'rgba(255,255,255,0.42)';
    context.lineWidth = 2;
    context.stroke();
  } else if (/split|two-toned|left-right|one gold|one silver/.test(cue)) {
    context.fillStyle = rgba(secondary, 0.72);
    context.beginPath();
    context.moveTo(0, -91);
    context.lineTo(31, -87);
    context.lineTo(24, -19);
    context.lineTo(0, -12);
    context.closePath();
    context.fill();
  }
  context.fillStyle = skin;
  context.beginPath();
  context.arc(0, -112, 25, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#342b2b';
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = seed % 2 === 0 ? '#241d24' : dark;
  context.beginPath();
  context.arc(-10, -126, 18, 0, Math.PI * 2);
  context.arc(9, -130, 20, 0, Math.PI * 2);
  if (seed % 3 === 0) context.arc(21, -119, 12, 0, Math.PI * 2);
  if (seed % 3 === 1) context.arc(-22, -116, 11, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = rgba(skin, 0.7);
  context.beginPath();
  context.arc(-24, -111, 5, 0, Math.PI * 2);
  context.arc(24, -111, 5, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#fff9ed';
  context.beginPath();
  context.ellipse(-8, -112, 4, 5, 0, 0, Math.PI * 2);
  context.ellipse(8, -112, 4, 5, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#15242a';
  context.beginPath();
  context.arc(-8, -111, 1.8, 0, Math.PI * 2);
  context.arc(8, -111, 1.8, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#56352d';
  context.lineWidth = 1.5;
  context.beginPath();
  context.moveTo(-12, -119);
  context.quadraticCurveTo(-8, -122, -4, -119);
  context.moveTo(4, -119);
  context.quadraticCurveTo(8, -122, 12, -119);
  context.moveTo(-6, -99);
  context.quadraticCurveTo(0, -94, 7, -99);
  context.stroke();
  context.fillStyle = rgba('#ef8b79', 0.36);
  context.beginPath();
  context.arc(-16, -102, 4, 0, Math.PI * 2);
  context.arc(16, -102, 4, 0, Math.PI * 2);
  context.fill();
  if (/spectacle|glasses|visor|goggle/.test(cue)) {
    context.strokeStyle = /visor/.test(cue) ? resident.accent : secondary;
    context.lineWidth = 2.5;
    if (/visor/.test(cue)) {
      roundRect(context, -19, -119, 38, 15, 6);
      context.stroke();
    } else {
      context.beginPath();
      context.arc(-8, -112, 7, 0, Math.PI * 2);
      context.arc(8, -112, 7, 0, Math.PI * 2);
      context.moveTo(-1, -112);
      context.lineTo(1, -112);
      context.stroke();
    }
  }
  if (/crown|cap|hat/.test(cue)) {
    context.fillStyle = secondary;
    if (/crown/.test(cue)) {
      context.beginPath();
      context.moveTo(-19, -136);
      context.lineTo(-14, -153);
      context.lineTo(-5, -142);
      context.lineTo(0, -158);
      context.lineTo(7, -142);
      context.lineTo(16, -153);
      context.lineTo(19, -135);
      context.closePath();
      context.fill();
    } else {
      context.beginPath();
      context.ellipse(0, -137, 23, 10, 0, Math.PI, Math.PI * 2);
      context.lineTo(24, -133);
      context.quadraticCurveTo(4, -130, -14, -132);
      context.fill();
    }
  }
};

const ROLE_FONT = '700 9.5px ui-sans-serif, system-ui, sans-serif';

/** Draws a memory room resident character, held prop accessory, and floating nameplate. */
export const drawRoomResident = (
  context: CanvasRenderingContext2D,
  resident: RoomResident,
  state: RoomRenderState,
) => {
  const seed = identitySeed(resident.id);
  const bob = state.reducedMotion ? 0 : Math.sin(state.time / 520 + seed) * 2;
  const cue = resident.visualCue.toLowerCase();
  const palettes = [
    ['#245d68', '#e3ab55', '#133942'],
    ['#6d3e59', '#e0ad57', '#3c2134'],
    ['#376046', '#dc9259', '#203a2c'],
    ['#3b4772', '#dbb86e', '#212942'],
    ['#754c33', '#72cbd0', '#422b23'],
  ] as const;
  const [primary, secondary, dark] = palettes[seed % palettes.length]!;
  const scale = resident.scale;
  context.save();
  context.translate(resident.point.x, resident.point.y + bob);
  context.scale(scale, scale);
  const shadow = context.createRadialGradient(0, 8, 3, 0, 8, 42);
  shadow.addColorStop(0, 'rgba(0,0,0,0.38)');
  shadow.addColorStop(1, 'rgba(0,0,0,0)');
  context.fillStyle = shadow;
  context.beginPath();
  context.ellipse(0, 8, 43, 14, 0, 0, Math.PI * 2);
  context.fill();
  if (resident.kind === 'automaton') {
    drawAutomatonResident(context, resident, cue, primary, secondary, dark);
  } else if (resident.kind === 'spirit') {
    drawSpiritResident(context, resident, cue, primary, secondary, dark);
  } else if (resident.kind === 'animal') {
    drawAnimalResident(context, resident, cue, primary, secondary, dark);
  } else {
    drawHumanoidResident(context, resident, seed, cue, primary, secondary, dark);
  }
  drawResidentAccessory(context, resident, seed);
  context.restore();

  context.save();
  const role = (
    resident.role.length > 28 ? `${resident.role.slice(0, 27)}…` : resident.role
  ).toUpperCase();
  context.font = ROLE_FONT;
  const roleWidth = context.measureText(role).width;
  context.font = '800 12px ui-sans-serif, system-ui, sans-serif';
  const labelWidth = Math.max(142, context.measureText(resident.name).width + 40, roleWidth + 24);
  const tallestFeature = resident.kind === 'animal' && /stag/.test(cue) ? 172 : 158;
  const labelY = resident.point.y - tallestFeature * scale - 24;
  context.shadowColor = 'rgba(0,0,0,0.42)';
  context.shadowBlur = 10;
  context.shadowOffsetY = 4;
  roundRect(context, resident.point.x - labelWidth / 2, labelY - 20, labelWidth, 40, 14);
  const plaque = context.createLinearGradient(0, labelY - 20, 0, labelY + 20);
  plaque.addColorStop(0, 'rgba(22,29,35,0.97)');
  plaque.addColorStop(1, 'rgba(4,8,13,0.95)');
  context.fillStyle = plaque;
  context.fill();
  context.shadowColor = 'transparent';
  context.strokeStyle = rgba(resident.accent, 0.72);
  context.lineWidth = 1.5;
  context.stroke();
  context.fillStyle = secondary;
  for (const x of [
    resident.point.x - labelWidth / 2 + 10,
    resident.point.x + labelWidth / 2 - 10,
  ]) {
    context.beginPath();
    context.arc(x, labelY - 5, 2.5, 0, Math.PI * 2);
    context.fill();
  }
  context.fillStyle = 'rgba(255,255,255,0.92)';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(resident.name, resident.point.x, labelY - 5);
  context.fillStyle = rgba(resident.accent, 0.86);
  context.font = ROLE_FONT;
  context.fillText(role, resident.point.x, labelY + 10);
  context.restore();
};
