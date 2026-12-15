import { isDeepStrictEqual } from 'node:util';

export const managed = [
  'art/rooms',
  'content/assets',
  'content/memory-language',
  'content/rooms',
  'public/assets/city-cast',
  'public/content',
  'public/data',
];
const artwork = 'CC-BY-NC-ND-4.0';
const content = 'CC-BY-NC-SA-4.0';
const validId = (id) => typeof id === 'string' && /^[\w-]+$/.test(id);
const safePath = (name) =>
  typeof name === 'string' &&
  !/[\\\0]/.test(name) &&
  name.split('/').every((part) => part && part !== '.' && part !== '..');

export function checkMasterPath(name) {
  if (!safePath(name) || !name.startsWith('art/rooms/problems/'))
    throw new Error(`Invalid master path: ${name}`);
}

export function indexInventory(entries) {
  const files = new Map();
  for (const file of entries) {
    if (!safePath(file.path) || !managed.some((dir) => file.path.startsWith(dir + '/'))) {
      throw new Error(`Invalid inventory path: ${file.path}`);
    }
    if (files.has(file.path)) throw new Error(`Duplicate inventory path: ${file.path}`);
    const license = /\.(png|jpe?g|webp)$/i.test(file.path) ? artwork : content;
    if (file.license !== license) throw new Error(`Wrong file license: ${file.path}`);
    files.set(file.path, file);
  }
  return files;
}

export function indexCatalog(manifest, gallery) {
  if (
    manifest.licenses.artwork !== artwork ||
    manifest.licenses.content !== content ||
    manifest.licenses.code !== 'AGPL-3.0-or-later'
  )
    throw new Error('Unexpected export license');
  const files = indexInventory(manifest.files);
  const rooms = new Map();
  const sources = new Set();
  for (const room of manifest.rooms) {
    const id = room.itemId;
    if (!validId(id) || rooms.has(id)) throw new Error(`Invalid or duplicate room ID: ${id}`);
    rooms.set(id, room);
    const ids = new Set(room.images.map((image) => image.roomId));
    if (ids.size !== room.images.length || !room.selectedRoomId || !ids.has(room.selectedRoomId)) {
      throw new Error(`Invalid room selection: ${id}`);
    }
    for (const image of room.images) {
      checkMasterPath(image.sourcePath);
      if (sources.has(image.sourcePath)) throw new Error(`Repeated master image: ${id}`);
      sources.add(image.sourcePath);
      if (!image.sha256 || files.get(image.sourcePath)?.sha256 !== image.sha256)
        throw new Error(`Master digest mismatch: ${id}`);
      if (
        !safePath(image.assetKey) ||
        !image.assetKey.startsWith('memory-scenes/problems/') ||
        !/^[a-f0-9]{64}$/.test(image.optimizedSha256) ||
        !image.assetKey.endsWith(`.${image.optimizedSha256.slice(0, 12)}.webp`)
      ) {
        throw new Error(`Optimized asset key mismatch: ${id}`);
      }
    }
  }
  const seen = new Set();
  for (const entry of gallery) {
    const room = rooms.get(entry.id);
    if (!room || seen.has(entry.id) || entry.courseId !== room.courseId)
      throw new Error(`Gallery identity mismatch: ${entry.id}`);
    seen.add(entry.id);
  }
  if (seen.size !== rooms.size) throw new Error('Incomplete gallery');
  return { files, rooms };
}

export function checkSpec(room, gallery, spec, sizes) {
  if (
    gallery.scene !== spec.turn ||
    gallery.setting !== spec.setting ||
    gallery.complexity !== (spec.climb?.complexity ?? '') ||
    !isDeepStrictEqual(
      gallery.imageKeys,
      spec.images.map((image) => image.assetKey),
    )
  ) {
    throw new Error(`Stale gallery entry: ${gallery.id}`);
  }
  const images = spec.images.map(
    ({ roomId, role, sourcePath, sha256, license, assetKey, optimizedSha256, bytes }) => {
      if (!Number.isSafeInteger(bytes) || bytes <= 0 || sizes.get(sourcePath) !== bytes)
        throw new Error(`Master size mismatch: ${gallery.id}`);
      return { roomId, role, sourcePath, sha256, license, assetKey, optimizedSha256 };
    },
  );
  if (!isDeepStrictEqual(room.images, images))
    throw new Error(`Manifest image mismatch: ${gallery.id}`);
}
