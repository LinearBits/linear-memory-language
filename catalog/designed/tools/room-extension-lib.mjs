import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DESIGNED_ASSET_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const EXTENSION_REGISTRY_PATH = join(DESIGNED_ASSET_ROOT, 'problems', 'room-extensions.json');
export const VISUAL_CUE_REVIEW_PATH = join(DESIGNED_ASSET_ROOT, 'problems', 'visual-cue-reviews.json');
export const RETIRED_ROOM_IMAGES_PATH = join(DESIGNED_ASSET_ROOT, 'problems', 'retired-room-images.json');
export const SCENE_TEXTURE_PROMOTIONS_PATH = join(DESIGNED_ASSET_ROOT, 'problems', 'scene-texture-promotions.json');
export const EXPECTED_ROOM_COUNT = 381;

let cachedPromotions = null;
export function sceneTexturePromotions() {
  if (cachedPromotions) return cachedPromotions;
  if (!existsSync(SCENE_TEXTURE_PROMOTIONS_PATH)) {
    cachedPromotions = new Map();
    return cachedPromotions;
  }
  const manifest = JSON.parse(readFileSync(SCENE_TEXTURE_PROMOTIONS_PATH, 'utf8'));
  cachedPromotions = new Map((manifest.rooms ?? []).map((room) => [room.itemId, room]));
  return cachedPromotions;
}

export function retiredRoomPairs() {
  const manifest = JSON.parse(readFileSync(RETIRED_ROOM_IMAGES_PATH, 'utf8'));
  if (manifest.schemaVersion !== 1 || !Array.isArray(manifest.rooms)) {
    throw new Error('Invalid retired room image manifest.');
  }
  const pairs = manifest.rooms.map(({ itemId, roomId }) => `${itemId}/${roomId}`);
  if (new Set(pairs).size !== pairs.length) throw new Error('Duplicate retired room image ID.');
  return new Set(pairs);
}

export function retiredSourcePaths() {
  const manifest = JSON.parse(readFileSync(RETIRED_ROOM_IMAGES_PATH, 'utf8'));
  if (manifest.schemaVersion !== 1 || !Array.isArray(manifest.rooms)) {
    throw new Error('Invalid retired room image manifest.');
  }
  return new Set(manifest.rooms.map(({ sourceImagePath }) => sourceImagePath));
}
export const IMAGE_CONTRACT = Object.freeze({
  width: 1376,
  height: 768,
  bitDepth: 8,
  colorType: 2,
  colorModel: 'RGB',
});

export function registryPathFor(spec, kind) {
  const base = `problems/${spec.setting}/${spec.kit}/${spec.id}`;
  if (kind === 'parent') {
    const defaultParent = `${base}/room.png`;
    if (!existsSync(resolve(DESIGNED_ASSET_ROOT, defaultParent))) {
      const promo = sceneTexturePromotions().get(spec.id);
      if (promo?.roomId === 'problem' && typeof promo.sourceImagePath === 'string') {
        return promo.sourceImagePath;
      }
    }
    return defaultParent;
  }
  if (kind === 'extended') {
    const defaultExtended = `${base}/variants/room-extended.png`;
    if (!existsSync(resolve(DESIGNED_ASSET_ROOT, defaultExtended))) {
      const promo = sceneTexturePromotions().get(spec.id);
      if (promo?.roomId === 'problem-extended' && typeof promo.sourceImagePath === 'string') {
        return promo.sourceImagePath;
      }
    }
    return defaultExtended;
  }
  if (kind === 'visual-cue') return `${base}/variants/room-visual-cue.png`;
  if (kind === 'visual-cue-prompt') return `${base}/variants/prompt-visual-cue.md`;
  throw new Error(`Unknown room image kind: ${kind}`);
}

export function absoluteRegistryPath(pathname) {
  const absolute = resolve(DESIGNED_ASSET_ROOT, pathname);
  const rootPrefix = `${resolve(DESIGNED_ASSET_ROOT)}${sep}`;
  if (!absolute.startsWith(rootPrefix)) throw new Error(`Path escapes Designed-Asset: ${pathname}`);
  return absolute;
}

export function sha256File(pathname) {
  return createHash('sha256').update(readFileSync(pathname)).digest('hex');
}

export function inspectPng(pathname) {
  const buffer = readFileSync(pathname);
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (buffer.length < 33 || !buffer.subarray(0, 8).equals(signature)) {
    throw new Error('not a PNG file');
  }

  let offset = 8;
  let ihdr = null;
  let sawIend = false;
  while (offset + 12 <= buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    const end = offset + 12 + length;
    if (end > buffer.length) throw new Error(`truncated ${type || 'PNG'} chunk`);
    if (type === 'IHDR') {
      if (ihdr || length !== 13) throw new Error('invalid IHDR chunk');
      ihdr = {
        width: buffer.readUInt32BE(offset + 8),
        height: buffer.readUInt32BE(offset + 12),
        bitDepth: buffer[offset + 16],
        colorType: buffer[offset + 17],
      };
    }
    offset = end;
    if (type === 'IEND') {
      sawIend = true;
      break;
    }
  }
  if (!ihdr) throw new Error('missing IHDR chunk');
  if (!sawIend) throw new Error('missing IEND chunk');
  return ihdr;
}

// The 16:9 tolerance shared with the visual-cue validator; resizable sources are cover-cropped to the contract.
export const RESIZE_ASPECT_TOLERANCE = 0.03;

export function imageContractProblems(pathname, { allowResize = false } = {}) {
  try {
    const image = inspectPng(pathname);
    const problems = [];
    const isSceneTexture = /\/room-audit-scene-texture-v\d+\.png$/.test(pathname.split(sep).join('/'));
    if (allowResize) {
      if (image.width < IMAGE_CONTRACT.width || image.height < IMAGE_CONTRACT.height ||
        Math.abs(image.width / image.height - IMAGE_CONTRACT.width / IMAGE_CONTRACT.height) > RESIZE_ASPECT_TOLERANCE) {
        problems.push(`dimensions ${image.width}x${image.height}, expected at least ${IMAGE_CONTRACT.width}x${IMAGE_CONTRACT.height} at 16:9`);
      }
    } else if (isSceneTexture) {
      if (image.width < IMAGE_CONTRACT.width || image.height < IMAGE_CONTRACT.height) {
        problems.push(`dimensions ${image.width}x${image.height}, expected at least ${IMAGE_CONTRACT.width}x${IMAGE_CONTRACT.height}`);
      }
    } else if (image.width !== IMAGE_CONTRACT.width || image.height !== IMAGE_CONTRACT.height) {
      problems.push(`dimensions ${image.width}x${image.height}, expected ${IMAGE_CONTRACT.width}x${IMAGE_CONTRACT.height}`);
    }
    if (image.bitDepth !== IMAGE_CONTRACT.bitDepth || image.colorType !== IMAGE_CONTRACT.colorType) {
      problems.push(`PNG mode bit-depth ${image.bitDepth}/color-type ${image.colorType}, expected 8-bit RGB`);
    }
    return problems;
  } catch (error) {
    return [error.message];
  }
}

export function readExtensionRegistry() {
  if (!existsSync(EXTENSION_REGISTRY_PATH)) return null;
  return JSON.parse(readFileSync(EXTENSION_REGISTRY_PATH, 'utf8'));
}

export function writeExtensionRegistry(registry) {
  writeFileSync(EXTENSION_REGISTRY_PATH, `${JSON.stringify(registry, null, 1)}\n`);
}
