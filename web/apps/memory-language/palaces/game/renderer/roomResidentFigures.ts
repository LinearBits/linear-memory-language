import type { RoomResident } from '../roomIdentity';
import { rgba, roundRect } from './canvasPrimitives';

export const drawAutomatonResident = (
  context: CanvasRenderingContext2D,
  resident: RoomResident,
  cue: string,
  primary: string,
  secondary: string,
  dark: string,
) => {
  context.strokeStyle = '#332d2b';
  context.lineCap = 'round';
  context.lineWidth = 9;
  context.beginPath();
  context.moveTo(-16, -17);
  context.lineTo(-18, 4);
  context.moveTo(16, -17);
  context.lineTo(18, 4);
  context.stroke();
  context.fillStyle = '#b98038';
  for (const footX of [-18, 18]) {
    context.beginPath();
    context.ellipse(footX, 7, 12, 6, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#493526';
    context.lineWidth = 2;
    context.stroke();
  }
  context.strokeStyle = '#75522e';
  context.lineWidth = 9;
  context.beginPath();
  context.moveTo(-27, -70);
  context.quadraticCurveTo(-44, -55, -35, -31);
  context.moveTo(27, -70);
  context.quadraticCurveTo(43, -54, 35, -34);
  context.stroke();
  for (const joint of [
    { x: -39, y: -51 },
    { x: 39, y: -51 },
  ]) {
    context.fillStyle = secondary;
    context.beginPath();
    context.arc(joint.x, joint.y, 6, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#493526';
    context.lineWidth = 2;
    context.stroke();
  }
  const metal = context.createLinearGradient(-30, -91, 31, -18);
  metal.addColorStop(0, dark);
  metal.addColorStop(0.42, primary);
  metal.addColorStop(0.7, rgba(resident.accent, 0.72));
  metal.addColorStop(1, dark);
  context.fillStyle = metal;
  roundRect(context, -31, -90, 62, 74, 17);
  context.fill();
  context.strokeStyle = '#372f2d';
  context.lineWidth = 3;
  context.stroke();
  context.fillStyle = rgba(resident.accent, 0.27);
  roundRect(context, -23, -78, 46, 45, 11);
  context.fill();
  context.strokeStyle = rgba(resident.accent, 0.85);
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = '#f0cb70';
  if (/zero/.test(cue)) {
    context.font = '900 29px ui-sans-serif, system-ui, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText('0', 0, -55);
  } else if (/drawer/.test(cue)) {
    for (const y of [-69, -54, -39]) {
      roundRect(context, -17, y, 34, 10, 3);
      context.fill();
      context.fillStyle = dark;
      context.beginPath();
      context.arc(0, y + 5, 2, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = '#f0cb70';
    }
  } else {
    for (let index = 0; index < (/eight|lamp/.test(cue) ? 8 : 3); index += 1) {
      const columns = /eight|lamp/.test(cue) ? 4 : 3;
      const x = ((index % columns) - (columns - 1) / 2) * 11;
      const y = -64 + Math.floor(index / columns) * 15;
      context.fillStyle = index % 2 === 0 ? '#8af5ff' : secondary;
      context.beginPath();
      context.arc(x, y, 4, 0, Math.PI * 2);
      context.fill();
    }
  }
  const headMetal = context.createRadialGradient(-8, -113, 3, 0, -106, 29);
  headMetal.addColorStop(0, '#ffe2a0');
  headMetal.addColorStop(0.4, secondary);
  headMetal.addColorStop(1, '#7c542f');
  context.fillStyle = headMetal;
  context.beginPath();
  context.arc(0, -108, 26, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#40332d';
  context.lineWidth = 3;
  context.stroke();
  context.fillStyle = '#22333a';
  roundRect(context, -19, -116, 38, 22, 8);
  context.fill();
  const eyeGlow = context.createRadialGradient(0, -107, 1, 0, -107, 17);
  eyeGlow.addColorStop(0, 'rgba(139,245,255,0.38)');
  eyeGlow.addColorStop(1, 'rgba(139,245,255,0)');
  context.fillStyle = eyeGlow;
  context.beginPath();
  context.arc(0, -107, 17, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#94f6ff';
  for (const eyeX of [-9, 9]) {
    context.beginPath();
    context.arc(eyeX, -107, 4, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = 'white';
    context.beginPath();
    context.arc(eyeX - 1, -109, 1.2, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#94f6ff';
  }
  context.strokeStyle = '#4b392d';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(-7, -91);
  context.lineTo(7, -91);
  context.stroke();
  context.strokeStyle = secondary;
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(0, -134);
  context.lineTo(0, -145);
  context.stroke();
  context.fillStyle = resident.accent;
  context.beginPath();
  context.arc(0, -149, 5, 0, Math.PI * 2);
  context.fill();
};

export const drawSpiritResident = (
  context: CanvasRenderingContext2D,
  resident: RoomResident,
  cue: string,
  primary: string,
  secondary: string,
  dark: string,
) => {
  const aura = context.createRadialGradient(0, -70, 6, 0, -70, 68);
  aura.addColorStop(0, rgba(resident.accent, 0.24));
  aura.addColorStop(1, rgba(resident.accent, 0));
  context.fillStyle = aura;
  context.beginPath();
  context.ellipse(0, -69, 64, 79, 0, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = 0.94;
  const spirit = context.createLinearGradient(-25, -132, 24, 8);
  spirit.addColorStop(0, 'rgba(255,255,255,0.94)');
  spirit.addColorStop(0.2, rgba(resident.accent, 0.9));
  spirit.addColorStop(0.65, rgba(primary, 0.72));
  spirit.addColorStop(1, rgba(primary, 0.05));
  context.fillStyle = spirit;
  context.beginPath();
  context.arc(0, -108, 25, 0, Math.PI * 2);
  context.moveTo(-27, -88);
  context.quadraticCurveTo(-40, -37, -22, 1);
  context.quadraticCurveTo(-7, -18, 3, 4);
  context.quadraticCurveTo(17, -16, 30, 0);
  context.quadraticCurveTo(40, -42, 27, -88);
  context.closePath();
  context.fill();
  context.strokeStyle = 'rgba(255,255,255,0.54)';
  context.lineWidth = 2;
  context.stroke();
  context.strokeStyle = rgba(secondary, 0.8);
  context.lineWidth = 6;
  context.beginPath();
  context.moveTo(-22, -73);
  context.quadraticCurveTo(-39, -58, -41, -42);
  context.moveTo(22, -73);
  context.quadraticCurveTo(39, -58, 40, -41);
  context.stroke();
  context.fillStyle = 'rgba(255,255,255,0.95)';
  context.beginPath();
  context.ellipse(-8, -109, 4, 5, 0, 0, Math.PI * 2);
  context.ellipse(8, -109, 4, 5, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = dark;
  context.beginPath();
  context.arc(-8, -108, 1.6, 0, Math.PI * 2);
  context.arc(8, -108, 1.6, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = 'rgba(255,255,255,0.76)';
  context.lineWidth = 1.8;
  context.beginPath();
  context.arc(0, -101, 8, 0.2, Math.PI - 0.2);
  context.stroke();
  if (/flame|two-toned/.test(cue)) {
    context.fillStyle = 'rgba(255,190,74,0.74)';
    context.beginPath();
    context.moveTo(-17, -78);
    context.quadraticCurveTo(-3, -64, -10, -41);
    context.quadraticCurveTo(-28, -58, -17, -78);
    context.fill();
    context.fillStyle = 'rgba(177,113,255,0.75)';
    context.beginPath();
    context.moveTo(17, -78);
    context.quadraticCurveTo(3, -64, 10, -41);
    context.quadraticCurveTo(28, -58, 17, -78);
    context.fill();
  } else if (/branch|letter/.test(cue)) {
    context.strokeStyle = '#8ce6a7';
    context.lineWidth = 3;
    for (const direction of [-1, 1]) {
      context.beginPath();
      context.moveTo(direction * 8, -126);
      context.quadraticCurveTo(direction * 18, -145, direction * 29, -148);
      context.moveTo(direction * 19, -141);
      context.lineTo(direction * 14, -155);
      context.stroke();
    }
  } else if (/patch|row|column/.test(cue)) {
    for (let row = 0; row < 2; row += 1) {
      for (let column = 0; column < 2; column += 1) {
        context.fillStyle = (row + column) % 2 === 0 ? secondary : resident.accent;
        context.fillRect(-17 + column * 17, -70 + row * 17, 15, 15);
      }
    }
  }
};

export const drawAnimalResident = (
  context: CanvasRenderingContext2D,
  resident: RoomResident,
  cue: string,
  primary: string,
  secondary: string,
  dark: string,
) => {
  const bird = /penguin|tern|raven/.test(cue);
  const antlers = /stag/.test(cue);
  const raccoon = /raccoon/.test(cue);
  const fox = /fox/.test(cue);
  const penguin = /penguin/.test(cue);
  const raven = /raven/.test(cue);
  const furColor = raccoon
    ? '#89959b'
    : fox
      ? '#d47542'
      : raven
        ? '#263742'
        : bird
          ? primary
          : secondary;
  if (raccoon || fox) {
    context.strokeStyle = '#222b31';
    context.lineWidth = 24;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(17, -42);
    context.quadraticCurveTo(48, -68, 43, -24);
    context.stroke();
    context.strokeStyle = raccoon ? '#929da2' : '#d47542';
    context.lineWidth = 18;
    context.beginPath();
    context.moveTo(17, -42);
    context.quadraticCurveTo(48, -68, 43, -24);
    context.stroke();
    context.strokeStyle = raccoon ? '#2d383f' : '#f4c493';
    context.lineWidth = 5;
    for (const offset of [0, 11, 22]) {
      context.beginPath();
      context.moveTo(28 + offset * 0.45, -51 + offset);
      context.lineTo(44 + offset * 0.05, -47 + offset);
      context.stroke();
    }
  }
  context.strokeStyle = dark;
  context.lineWidth = 9;
  context.beginPath();
  context.moveTo(-12, -15);
  context.lineTo(-14, 5);
  context.moveTo(12, -15);
  context.lineTo(14, 5);
  context.stroke();
  context.fillStyle = furColor;
  for (const footX of [-15, 15]) {
    context.beginPath();
    context.ellipse(footX, 7, 11, 5, 0, 0, Math.PI * 2);
    context.fill();
  }
  const fur = context.createLinearGradient(-27, -92, 29, -14);
  fur.addColorStop(0, rgba('#ffffff', 0.38));
  fur.addColorStop(0.28, furColor);
  fur.addColorStop(1, dark);
  context.fillStyle = fur;
  context.beginPath();
  context.ellipse(0, -46, 30, 49, 0, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#253039';
  context.lineWidth = 2.5;
  context.stroke();
  context.strokeStyle = dark;
  context.lineWidth = 10;
  context.beginPath();
  context.moveTo(-24, -67);
  context.quadraticCurveTo(-41, -56, -39, -39);
  context.moveTo(24, -67);
  context.quadraticCurveTo(41, -57, 39, -40);
  context.stroke();
  const headFur = context.createRadialGradient(-9, -106, 3, 0, -99, 31);
  headFur.addColorStop(0, 'rgba(255,255,255,0.46)');
  headFur.addColorStop(0.35, furColor);
  headFur.addColorStop(1, dark);
  context.fillStyle = headFur;
  context.beginPath();
  context.arc(0, -99, 28, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#253039';
  context.lineWidth = 2.5;
  context.stroke();
  if (bird) {
    if (penguin) {
      context.fillStyle = '#f5eee0';
      context.beginPath();
      context.ellipse(0, -45, 17, 36, 0, 0, Math.PI * 2);
      context.fill();
      context.beginPath();
      context.ellipse(0, -99, 19, 20, 0, 0, Math.PI * 2);
      context.fill();
    }
    context.fillStyle = raven ? '#4f6571' : '#f3b34f';
    context.beginPath();
    context.moveTo(-5, -98);
    context.lineTo(18, -92);
    context.lineTo(-5, -86);
    context.closePath();
    context.fill();
  } else {
    context.fillStyle = furColor;
    context.beginPath();
    context.moveTo(-22, -114);
    context.lineTo(-11, -137);
    context.lineTo(-2, -114);
    context.moveTo(22, -114);
    context.lineTo(11, -137);
    context.lineTo(2, -114);
    context.fill();
    context.strokeStyle = '#253039';
    context.lineWidth = 2;
    context.stroke();
    context.fillStyle = secondary;
    context.beginPath();
    context.moveTo(-17, -116);
    context.lineTo(-11, -129);
    context.lineTo(-6, -114);
    context.moveTo(17, -116);
    context.lineTo(11, -129);
    context.lineTo(6, -114);
    context.fill();
  }
  if (raccoon) {
    context.fillStyle = '#27323a';
    context.beginPath();
    context.ellipse(-9, -102, 12, 8, -0.12, 0, Math.PI * 2);
    context.ellipse(9, -102, 12, 8, 0.12, 0, Math.PI * 2);
    context.fill();
  }
  if (!bird) {
    context.fillStyle = '#eee0ca';
    context.beginPath();
    context.ellipse(0, -87, 13, 9, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#263139';
    context.beginPath();
    context.arc(0, -91, 4, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#49362f';
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(0, -84, 7, 0.18, Math.PI - 0.18);
    context.stroke();
  }
  if (antlers) {
    context.strokeStyle = secondary;
    context.lineWidth = 4;
    for (const direction of [-1, 1]) {
      context.beginPath();
      context.moveTo(direction * 12, -114);
      context.lineTo(direction * 22, -142);
      context.lineTo(direction * 34, -150);
      context.moveTo(direction * 21, -138);
      context.lineTo(direction * 9, -151);
      context.stroke();
    }
  }
  context.fillStyle = '#102431';
  context.beginPath();
  context.ellipse(-8, -101, 3.4, 4.2, 0, 0, Math.PI * 2);
  context.ellipse(8, -101, 3.4, 4.2, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = 'white';
  context.beginPath();
  context.arc(-9, -103, 1.2, 0, Math.PI * 2);
  context.arc(7, -103, 1.2, 0, Math.PI * 2);
  context.fill();
  const garment = context.createLinearGradient(-23, -74, 24, -21);
  garment.addColorStop(0, rgba(resident.accent, 0.94));
  garment.addColorStop(1, primary);
  context.fillStyle = garment;
  if (/apron|waistcoat|harness|cards|badge|operator/.test(cue)) {
    context.beginPath();
    context.moveTo(-23, -72);
    context.lineTo(23, -72);
    context.lineTo(20, -21);
    context.lineTo(-20, -21);
    context.closePath();
    context.fill();
    context.strokeStyle = '#263039';
    context.lineWidth = 2;
    context.stroke();
    context.strokeStyle = 'rgba(255,255,255,0.45)';
    context.beginPath();
    context.moveTo(0, -69);
    context.lineTo(0, -26);
    context.stroke();
    for (const buttonY of [-57, -44, -31]) {
      context.fillStyle = '#f2ca6d';
      context.beginPath();
      context.arc(5, buttonY, 2, 0, Math.PI * 2);
      context.fill();
    }
  }
  if (/cap/.test(cue)) {
    context.fillStyle = resident.accent;
    context.beginPath();
    context.ellipse(0, -124, 21, 8, 0, Math.PI, Math.PI * 2);
    context.lineTo(24, -119);
    context.quadraticCurveTo(8, -115, -12, -118);
    context.fill();
  } else if (/helmet/.test(cue)) {
    context.strokeStyle = resident.accent;
    context.lineWidth = 6;
    context.beginPath();
    context.arc(0, -100, 32, Math.PI, Math.PI * 2);
    context.stroke();
    context.strokeStyle = 'rgba(143,239,255,0.7)';
    context.lineWidth = 3;
    context.beginPath();
    context.arc(0, -99, 30, -0.2, Math.PI + 0.2, true);
    context.stroke();
  } else if (/earmuff/.test(cue)) {
    context.strokeStyle = resident.accent;
    context.lineWidth = 5;
    context.beginPath();
    context.arc(0, -104, 29, Math.PI, Math.PI * 2);
    context.stroke();
    context.fillStyle = secondary;
    for (const x of [-27, 27]) {
      context.beginPath();
      context.arc(x, -101, 8, 0, Math.PI * 2);
      context.fill();
    }
  }
};
