import type { Facing } from '../roomArt';
import { FLOOR_HORIZON, ROOM_HEIGHT } from '../roomArt';
import type { Point } from '../roomEngine';
import {
  CHARACTER_ATLAS_SIZE,
  characterAtlasOutline,
  characterAtlasRegion,
  characterIsMirrored,
  ROOM_COMPANION_RENDER_ORDER,
  type AtlasCharacter,
  type AtlasFrame,
} from '../roomVisualContracts';
import { roundRect, type CharacterRenderState } from './canvasPrimitives';

const CHARACTER_ATLAS = '/erp-apps/palaces/game-art/ada-bit-atlas.webp';
/** Logical pixels per atlas pixel: one scale for every frame, or Ada grows and shrinks as she walks. */
const CHARACTER_SCALE = 0.67;

const characterFrame = (state: CharacterRenderState) =>
  (state.moving && !state.reducedMotion ? 1 + (Math.floor(state.time / 140) % 3) : 1) as AtlasFrame;

/** Draws one character standing on (`x`, `y`), without the other one painted beside it. */
const drawCharacterSprite = (
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  state: CharacterRenderState,
  character: AtlasCharacter,
  x: number,
  y: number,
  scale: number,
) => {
  const frame = characterFrame(state);
  const region = characterAtlasRegion(state.facing, frame, character);
  const size = CHARACTER_ATLAS_SIZE * CHARACTER_SCALE * scale;
  const width = region.width * size;
  const height = region.height * size;
  context.save();
  context.translate(x, y);
  if (characterIsMirrored(state.facing)) context.scale(-1, 1);
  context.translate(-width / 2, -height);
  context.beginPath();
  characterAtlasOutline(state.facing, frame, character).forEach((point, index) => {
    const outlineX = (point.x - region.x) * size;
    const outlineY = (point.y - region.y) * size;
    if (index === 0) context.moveTo(outlineX, outlineY);
    else context.lineTo(outlineX, outlineY);
  });
  context.closePath();
  context.clip();
  context.drawImage(
    image,
    region.x * image.naturalWidth,
    region.y * image.naturalHeight,
    region.width * image.naturalWidth,
    region.height * image.naturalHeight,
    0,
    0,
    width,
    height,
  );
  context.restore();
};

const characterDepthScale = (y: number) => {
  const floorDepth = Math.max(0, Math.min(1, (y - FLOOR_HORIZON) / (ROOM_HEIGHT - FLOOR_HORIZON)));
  return 0.94 + floorDepth * 0.16;
};

const drawAdaFallback = (
  context: CanvasRenderingContext2D,
  point: Point,
  facing: Facing,
  moving: boolean,
  time: number,
) => {
  const walk = moving ? Math.sin(time / 90) : 0;
  const bob = moving ? Math.abs(Math.sin(time / 90)) * 4 : Math.sin(time / 700) * 1.5;
  context.save();
  context.translate(point.x, point.y - bob);
  context.fillStyle = 'rgba(0,0,0,0.36)';
  context.beginPath();
  context.ellipse(0, 9 + bob, 31, 13, 0, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#3b2b24';
  context.lineWidth = 11;
  context.lineCap = 'round';
  context.beginPath();
  context.moveTo(-10, -4);
  context.lineTo(-12 + walk * 7, 23);
  context.moveTo(10, -4);
  context.lineTo(12 - walk * 7, 23);
  context.stroke();
  context.strokeStyle = '#d79c67';
  context.lineWidth = 10;
  context.beginPath();
  context.moveTo(-24, -54);
  context.lineTo(-29 - walk * 5, -20);
  context.moveTo(24, -54);
  context.lineTo(29 + walk * 5, -20);
  context.stroke();
  const coat = context.createLinearGradient(0, -78, 0, 2);
  coat.addColorStop(0, '#4fc8c6');
  coat.addColorStop(1, '#176d78');
  context.fillStyle = coat;
  context.beginPath();
  context.moveTo(-28, -68);
  context.quadraticCurveTo(0, -84, 28, -68);
  context.lineTo(22, -3);
  context.quadraticCurveTo(0, 8, -22, -3);
  context.closePath();
  context.fill();
  context.strokeStyle = 'rgba(255,255,255,0.4)';
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = '#f4bf4f';
  context.beginPath();
  context.moveTo(-22, -68);
  context.lineTo(24, -55);
  context.lineTo(16, -42);
  context.lineTo(-24, -57);
  context.closePath();
  context.fill();
  context.fillStyle = '#b96f45';
  context.beginPath();
  context.arc(0, -93, 25, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#211821';
  context.beginPath();
  context.arc(-13, -108, 20, 0, Math.PI * 2);
  context.arc(8, -112, 23, 0, Math.PI * 2);
  context.arc(21, -101, 17, 0, Math.PI * 2);
  context.fill();
  if (facing !== 'up') {
    const eyeX = facing === 'left' ? -8 : facing === 'right' ? 8 : 0;
    context.fillStyle = '#fff';
    context.beginPath();
    context.arc(eyeX - 6, -94, 3.5, 0, Math.PI * 2);
    context.arc(eyeX + 6, -94, 3.5, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#1d1718';
    context.beginPath();
    context.arc(eyeX - 6, -94, 1.7, 0, Math.PI * 2);
    context.arc(eyeX + 6, -94, 1.7, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
};

/** Draws Ada at `state.player` using the sprite atlas or procedural fallback. */
export const drawAda = (context: CanvasRenderingContext2D, state: CharacterRenderState) => {
  const image = state.assets.get(CHARACTER_ATLAS);
  const scale = state.depthScale?.(state.player.y) ?? characterDepthScale(state.player.y);
  if (image?.complete && image.naturalWidth > 0) {
    context.save();
    context.fillStyle = 'rgba(0,0,0,0.36)';
    context.beginPath();
    context.ellipse(state.player.x, state.player.y + 10, 42 * scale, 16 * scale, 0, 0, Math.PI * 2);
    context.fill();
    context.restore();
    drawCharacterSprite(
      context,
      image,
      state,
      'ada',
      state.player.x,
      state.player.y + 22 * scale,
      scale,
    );
    return;
  }
  context.save();
  context.translate(state.player.x, state.player.y);
  context.scale(1.25 * scale, 1.25 * scale);
  context.translate(-state.player.x, -state.player.y);
  drawAdaFallback(context, state.player, state.facing, state.moving, state.time);
  context.restore();
};

const drawLuna = (
  context: CanvasRenderingContext2D,
  state: CharacterRenderState,
  scale: number,
) => {
  const horizontalOffset = state.facing === 'left' ? -58 : 58;
  const x = state.bit.x + horizontalOffset * scale;
  const y = state.bit.y + 27 * scale;
  const direction = state.facing === 'left' || state.facing === 'up' ? -1 : 1;
  const tailWave = state.reducedMotion ? 0 : Math.sin(state.time / 210) * 5;
  context.save();
  context.translate(x, y);
  context.scale(direction * scale, scale);
  context.fillStyle = 'rgba(0,0,0,0.28)';
  context.beginPath();
  context.ellipse(-2, 5, 36, 9, 0, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = '#657b93';
  context.lineWidth = 11;
  context.lineCap = 'round';
  context.beginPath();
  context.moveTo(-27, -24);
  context.bezierCurveTo(-49, -37, -51, -63 + tailWave, -34, -70 + tailWave);
  context.stroke();

  const fur = context.createLinearGradient(0, -61, 0, 3);
  fur.addColorStop(0, '#fff9e9');
  fur.addColorStop(0.58, '#eee7d8');
  fur.addColorStop(1, '#c9c1b4');
  context.fillStyle = fur;
  context.beginPath();
  context.ellipse(-5, -23, 31, 21, -0.08, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = 'rgba(54,69,85,0.72)';
  context.lineWidth = 2.5;
  context.stroke();

  for (const legX of [-18, 11]) {
    context.fillStyle = fur;
    roundRect(context, legX - 6, -19, 13, 25, 6);
    context.fill();
    context.fillStyle = '#657b93';
    context.beginPath();
    context.ellipse(legX + 2, 5, 10, 4.5, 0, 0, Math.PI * 2);
    context.fill();
  }

  context.fillStyle = fur;
  context.beginPath();
  context.arc(24, -39, 21, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = 'rgba(54,69,85,0.72)';
  context.lineWidth = 2.5;
  context.stroke();

  context.fillStyle = '#667c95';
  context.beginPath();
  context.moveTo(8, -52);
  context.lineTo(13, -72);
  context.lineTo(25, -57);
  context.moveTo(29, -57);
  context.lineTo(40, -72);
  context.lineTo(42, -50);
  context.fill();
  context.fillStyle = '#f8ebdc';
  context.beginPath();
  context.moveTo(12, -57);
  context.lineTo(14, -67);
  context.lineTo(21, -57);
  context.moveTo(32, -59);
  context.lineTo(39, -67);
  context.lineTo(39, -55);
  context.fill();

  for (const eyeX of [18, 31]) {
    context.fillStyle = '#78cce0';
    context.beginPath();
    context.ellipse(eyeX, -42, 4.4, 5.2, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#102431';
    context.beginPath();
    context.ellipse(eyeX + 0.8, -42, 1.7, 3.1, 0, 0, Math.PI * 2);
    context.fill();
  }

  context.fillStyle = '#fff7eb';
  context.beginPath();
  context.ellipse(26, -31, 12, 8, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#6c7180';
  context.beginPath();
  context.moveTo(22, -34);
  context.lineTo(28, -34);
  context.lineTo(25, -30);
  context.closePath();
  context.fill();
  context.strokeStyle = 'rgba(72,83,96,0.86)';
  context.lineWidth = 1.5;
  for (const whiskerY of [-33, -28]) {
    context.beginPath();
    context.moveTo(31, whiskerY);
    context.lineTo(49, whiskerY - 3);
    context.stroke();
  }

  context.strokeStyle = '#5c728b';
  context.lineWidth = 5;
  context.beginPath();
  context.arc(3, -27, 14, -0.8, 0.9);
  context.stroke();
  context.fillStyle = '#f2c24f';
  context.beginPath();
  context.arc(10, -19, 5, 0, Math.PI * 2);
  context.fill();
  context.restore();
};

const drawBitCompanion = (context: CanvasRenderingContext2D, state: CharacterRenderState) => {
  const image = state.assets.get(CHARACTER_ATLAS);
  const scale = state.depthScale?.(state.bit.y) ?? characterDepthScale(state.bit.y);
  if (image?.complete && image.naturalWidth > 0) {
    context.save();
    context.fillStyle = 'rgba(0,0,0,0.3)';
    context.beginPath();
    context.ellipse(state.bit.x, state.bit.y + 9, 30 * scale, 11 * scale, 0, 0, Math.PI * 2);
    context.fill();
    context.restore();
    drawCharacterSprite(context, image, state, 'bit', state.bit.x, state.bit.y + 13 * scale, scale);
    return;
  }
  const wag = state.reducedMotion ? 0 : Math.sin(state.time / 120) * 10;
  context.save();
  context.translate(state.bit.x, state.bit.y);
  context.scale(1.25 * scale, 1.25 * scale);
  context.fillStyle = 'rgba(0,0,0,0.3)';
  context.beginPath();
  context.ellipse(0, 8, 25, 10, 0, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#b87926';
  context.lineWidth = 12;
  context.lineCap = 'round';
  context.beginPath();
  context.moveTo(17, -18);
  context.quadraticCurveTo(38, -31 + wag, 39, -4);
  context.stroke();
  context.fillStyle = '#dca53b';
  roundRect(context, -22, -40, 48, 37, 14);
  context.fill();
  context.fillStyle = '#f2c65b';
  context.beginPath();
  context.moveTo(-18, -36);
  context.lineTo(-27, -54);
  context.lineTo(-8, -45);
  context.moveTo(18, -36);
  context.lineTo(27, -54);
  context.lineTo(8, -45);
  context.fill();
  context.fillStyle = '#79efff';
  context.beginPath();
  context.arc(-8, -27, 3, 0, Math.PI * 2);
  context.arc(8, -27, 3, 0, Math.PI * 2);
  context.fill();
  context.restore();
};

/** Draws Bit and Luna in contract-defined companion render order. */
export const drawBit = (context: CanvasRenderingContext2D, state: CharacterRenderState) => {
  const scale = state.depthScale?.(state.bit.y) ?? characterDepthScale(state.bit.y);
  for (const companion of ROOM_COMPANION_RENDER_ORDER) {
    if (companion === 'bit') drawBitCompanion(context, state);
    if (companion === 'luna') drawLuna(context, state, scale * 0.88);
  }
};
