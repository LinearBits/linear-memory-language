import type { RoomResident } from '../roomIdentity';
import { rgba, roundRect } from './canvasPrimitives';

export const drawResidentAccessory = (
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
