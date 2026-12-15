import type { RoomResident } from '../roomIdentity';
import { identitySeed, rgba, roundRect, type RoomRenderState } from './canvasPrimitives';

const drawResidentAccessory = (
  context: CanvasRenderingContext2D,
  resident: RoomResident,
  seed: number,
) => {
  const cue = `${resident.visualCue} ${resident.memoryAction}`.toLowerCase();
  context.save();
  context.translate(38, -61);
  context.rotate(((seed % 5) - 2) * 0.025);
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.strokeStyle = '#24303a';
  context.lineWidth = 3;
  if (/lantern|flame|light|lamp/.test(cue)) {
    const glow = context.createRadialGradient(0, 4, 2, 0, 4, 28);
    glow.addColorStop(0, 'rgba(255,239,154,0.72)');
    glow.addColorStop(1, 'rgba(255,191,71,0)');
    context.fillStyle = glow;
    context.beginPath();
    context.arc(0, 4, 28, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = resident.accent;
    context.lineWidth = 3;
    context.beginPath();
    context.arc(0, -8, 11, Math.PI, 0);
    context.stroke();
    const lanternGlass = context.createLinearGradient(-10, -5, 10, 18);
    lanternGlass.addColorStop(0, 'rgba(255,248,195,0.92)');
    lanternGlass.addColorStop(0.5, 'rgba(255,198,70,0.88)');
    lanternGlass.addColorStop(1, 'rgba(178,78,34,0.86)');
    context.fillStyle = lanternGlass;
    roundRect(context, -11, -7, 22, 29, 6);
    context.fill();
    context.strokeStyle = '#60452d';
    context.stroke();
    context.strokeStyle = 'rgba(255,255,255,0.72)';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(-5, -3);
    context.lineTo(-5, 15);
    context.stroke();
    context.fillStyle = '#fff5b8';
    context.beginPath();
    context.moveTo(0, 15);
    context.quadraticCurveTo(-8, 6, 0, -1);
    context.quadraticCurveTo(8, 6, 0, 15);
    context.fill();
  } else if (/book|card|ticket|manifest|mail|page/.test(cue)) {
    context.rotate((seed % 2 === 0 ? -1 : 1) * 0.12);
    const paper = context.createLinearGradient(-17, -15, 17, 17);
    paper.addColorStop(0, '#fff4c9');
    paper.addColorStop(1, '#c99b58');
    context.fillStyle = paper;
    roundRect(context, -17, -14, 34, 30, 4);
    context.fill();
    context.strokeStyle = '#4a382c';
    context.stroke();
    if (/two|mismatched|cards|tickets/.test(cue)) {
      context.save();
      context.translate(-8, 3);
      context.rotate(-0.22);
      context.fillStyle = rgba(resident.accent, 0.9);
      roundRect(context, -15, -12, 28, 25, 3);
      context.fill();
      context.stroke();
      context.restore();
    }
    context.strokeStyle = 'rgba(72,52,38,0.68)';
    context.lineWidth = 1.5;
    for (const y of [-5, 2, 9]) {
      context.beginPath();
      context.moveTo(-10, y);
      context.lineTo(10, y);
      context.stroke();
    }
    context.fillStyle = rgba(resident.accent, 0.95);
    context.beginPath();
    context.arc(10, -7, 4, 0, Math.PI * 2);
    context.fill();
  } else if (/thread|cord|chain|ribbon|belt|wire/.test(cue)) {
    const spool = context.createLinearGradient(-13, -15, 13, 17);
    spool.addColorStop(0, '#f7cf78');
    spool.addColorStop(1, '#8a4f36');
    context.fillStyle = spool;
    roundRect(context, -13, -16, 26, 32, 8);
    context.fill();
    context.strokeStyle = '#3b2c2a';
    context.stroke();
    context.strokeStyle = resident.accent;
    context.lineWidth = 2.5;
    for (let loop = 0; loop < 4; loop += 1) {
      context.beginPath();
      context.moveTo(-8, -9 + loop * 6);
      context.lineTo(8, -9 + loop * 6);
      context.stroke();
    }
    context.beginPath();
    context.moveTo(9, 7);
    context.bezierCurveTo(27, 9, 24, 29, 8, 28);
    context.stroke();
  } else if (/gear|clock|dial|machine|switch|bit/.test(cue)) {
    context.fillStyle = '#c59445';
    context.strokeStyle = '#4b3929';
    context.lineWidth = 5;
    context.beginPath();
    context.arc(0, 0, 16, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.lineWidth = 4;
    for (let spoke = 0; spoke < 8; spoke += 1) {
      const angle = (spoke * Math.PI) / 4;
      context.beginPath();
      context.moveTo(Math.cos(angle) * 13, Math.sin(angle) * 13);
      context.lineTo(Math.cos(angle) * 21, Math.sin(angle) * 21);
      context.stroke();
    }
    context.fillStyle = '#152a32';
    context.beginPath();
    context.arc(0, 0, 9, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = resident.accent;
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(6, -5);
    context.stroke();
    context.fillStyle = '#91f3ff';
    context.beginPath();
    context.arc(0, 0, 3, 0, Math.PI * 2);
    context.fill();
  } else if (/telescope/.test(cue)) {
    context.rotate(-0.3);
    const brass = context.createLinearGradient(-18, -8, 20, 9);
    brass.addColorStop(0, '#80552b');
    brass.addColorStop(0.45, '#f0ca72');
    brass.addColorStop(1, '#8a5b31');
    context.fillStyle = brass;
    roundRect(context, -19, -8, 39, 16, 5);
    context.fill();
    context.strokeStyle = '#3b302c';
    context.stroke();
    context.fillStyle = resident.accent;
    context.beginPath();
    context.ellipse(20, 0, 6, 10, 0, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.strokeStyle = '#57412f';
    context.beginPath();
    context.moveTo(1, 8);
    context.lineTo(-6, 27);
    context.moveTo(5, 8);
    context.lineTo(13, 27);
    context.stroke();
  } else if (/prism|compass|crown|star/.test(cue)) {
    if (/prism/.test(cue)) {
      const prism = context.createLinearGradient(-17, -15, 17, 15);
      prism.addColorStop(0, 'rgba(118,238,255,0.9)');
      prism.addColorStop(0.5, 'rgba(255,214,115,0.88)');
      prism.addColorStop(1, 'rgba(220,115,255,0.82)');
      context.fillStyle = prism;
      context.beginPath();
      context.moveTo(0, -18);
      context.lineTo(18, 15);
      context.lineTo(-18, 15);
      context.closePath();
      context.fill();
      context.strokeStyle = 'rgba(255,255,255,0.8)';
      context.stroke();
    } else if (/compass/.test(cue)) {
      context.fillStyle = '#f0cc73';
      context.beginPath();
      context.arc(0, 0, 18, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = '#4e3a2d';
      context.stroke();
      context.fillStyle = resident.accent;
      context.beginPath();
      context.moveTo(0, -14);
      context.lineTo(5, 5);
      context.lineTo(0, 2);
      context.lineTo(-5, 5);
      context.closePath();
      context.fill();
    } else {
      context.fillStyle = rgba(resident.accent, 0.92);
      context.beginPath();
      for (let point = 0; point < 10; point += 1) {
        const angle = -Math.PI / 2 + (point * Math.PI) / 5;
        const radius = point % 2 === 0 ? 18 : 7;
        const next = { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
        if (point === 0) context.moveTo(next.x, next.y);
        else context.lineTo(next.x, next.y);
      }
      context.closePath();
      context.fill();
      context.strokeStyle = 'rgba(255,255,255,0.7)';
      context.stroke();
    }
  } else if (/pointer|flag|baton|glove|ruler|tongs|hook|shears|needle/.test(cue)) {
    const paired = /two|pair|split|left|right/.test(cue);
    context.strokeStyle = '#67462c';
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(-8, 18);
    context.lineTo(8, -18);
    if (paired) {
      context.moveTo(7, 18);
      context.lineTo(-8, -17);
    }
    context.stroke();
    context.fillStyle = resident.accent;
    context.beginPath();
    context.moveTo(7, -18);
    context.lineTo(24, -14);
    context.lineTo(10, -4);
    context.closePath();
    context.fill();
    if (paired) {
      context.fillStyle = '#f3b65e';
      context.beginPath();
      context.moveTo(-8, -18);
      context.lineTo(-25, -14);
      context.lineTo(-11, -4);
      context.closePath();
      context.fill();
    }
  } else if (/jar|spice|fruit|apple|drawer/.test(cue)) {
    const vessel = context.createLinearGradient(-14, -16, 14, 19);
    vessel.addColorStop(0, '#f6d68c');
    vessel.addColorStop(1, '#9d5b35');
    context.fillStyle = vessel;
    roundRect(context, -14, -13, 28, 31, 8);
    context.fill();
    context.strokeStyle = '#4a3328';
    context.stroke();
    context.fillStyle = resident.accent;
    roundRect(context, -10, -3, 20, 12, 4);
    context.fill();
    context.fillStyle = 'rgba(255,255,255,0.75)';
    context.font = '800 7px ui-sans-serif, system-ui, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(String((seed % 7) + 1), 0, 3);
  } else {
    context.fillStyle = '#d7a957';
    context.strokeStyle = '#4e392d';
    context.lineWidth = 3;
    context.beginPath();
    context.arc(0, 0, 17, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.fillStyle = rgba(resident.accent, 0.92);
    context.beginPath();
    const sides = 3 + (seed % 4);
    for (let index = 0; index < sides; index += 1) {
      const angle = -Math.PI / 2 + (index * Math.PI * 2) / sides;
      const x = Math.cos(angle) * 10;
      const y = Math.sin(angle) * 10;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
    context.fill();
  }
  context.restore();
};

const drawAutomatonResident = (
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

const drawSpiritResident = (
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

const drawAnimalResident = (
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
  context.font = '800 12px ui-sans-serif, system-ui, sans-serif';
  const labelWidth = Math.min(218, Math.max(142, context.measureText(resident.name).width + 32));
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
    context.arc(x, labelY, 2.5, 0, Math.PI * 2);
    context.fill();
  }
  context.fillStyle = 'rgba(255,255,255,0.92)';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(resident.name, resident.point.x, labelY - 5);
  context.fillStyle = rgba(resident.accent, 0.86);
  context.font = '700 8.5px ui-sans-serif, system-ui, sans-serif';
  const role = resident.role.length > 28 ? `${resident.role.slice(0, 27)}…` : resident.role;
  context.fillText(role.toUpperCase(), resident.point.x, labelY + 10);
  context.restore();
};
