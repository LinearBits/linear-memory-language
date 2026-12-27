import { createHash } from 'node:crypto';
import { lstat, readFile, realpath, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { checkMasterPath, indexCatalog, indexInventory } from './export-integrity.mjs';

const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
const ARTWORK_LICENSE = 'CC-BY-NC-ND-4.0';
const CONTENT_LICENSE = 'CC-BY-NC-SA-4.0';
const LFS_HEADER = Buffer.from('version https://git-lfs.github.com/spec/v1');
const serialize = (value) => Buffer.from(`${JSON.stringify(value, null, 2)}\n`);

export async function refreshManifest(directory, { dryRun = false } = {}) {
  const root = await realpath(directory);
  const filename = (relative) => path.join(root, relative);
  const pending = new Map();
  const knownHashes = new Map();
  async function verifyPath(relative, allowMissing = false) {
    const file = filename(relative);
    if ((await realpath(path.dirname(file))) !== path.dirname(file))
      throw new Error(`Linked directory: ${relative}`);
    const info = await lstat(file).catch((error) => {
      if (allowMissing && error.code === 'ENOENT') return null;
      throw error;
    });
    if (info && !info.isFile()) throw new Error(`Expected a regular file: ${relative}`);
  }
  async function read(relative) {
    await verifyPath(relative);
    const bytes = await readFile(filename(relative));
    if (/\.png$/i.test(relative) && bytes.subarray(0, LFS_HEADER.length).equals(LFS_HEADER)) {
      throw new Error(`Missing artwork for ${relative}. Run git lfs pull before refreshing.`);
    }
    return bytes;
  }
  const readJson = async (relative) => JSON.parse((await read(relative)).toString('utf8'));

  const manifest = await readJson('content/manifest.json');
  const gallery = await readJson('public/data/rooms.json');
  const galleryById = new Map(gallery.map((room) => [room.id, room]));
  if (
    !gallery.length ||
    galleryById.size !== gallery.length ||
    manifest.rooms.length !== gallery.length
  ) {
    throw new Error('Empty, incomplete or duplicated room gallery');
  }
  const inventory = new Map();
  for (const [name, file] of indexInventory(manifest.files)) inventory.set(name, file.license);

  for (const room of manifest.rooms) {
    if (!/^[\w-]+$/.test(room.itemId)) throw new Error('Invalid room identifier');
    const specPath = `content/rooms/${room.itemId}.json`;
    const promptPath = `content/rooms/${room.itemId}.md`;
    const webPath = `public/data/rooms/${room.itemId}.json`;
    const spec = await readJson(specPath);
    const galleryRoom = galleryById.get(room.itemId);
    if (spec.id !== room.itemId || !galleryRoom || spec.images.length !== room.images.length) {
      throw new Error(`Room catalog mismatch: ${room.itemId}`);
    }
    for (const image of spec.images) {
      checkMasterPath(image.sourcePath);
      if (image.license !== ARTWORK_LICENSE) {
        throw new Error(`Invalid image entry: ${room.itemId}`);
      }
      const bytes = await read(image.sourcePath);
      if (bytes.length === 0) throw new Error(`Empty master image: ${image.sourcePath}`);
      image.sha256 = sha256(bytes);
      image.bytes = bytes.length;
      knownHashes.set(image.sourcePath, image.sha256);
      inventory.set(image.sourcePath, ARTWORK_LICENSE);
    }
    room.images = spec.images.map(
      ({ roomId, role, sourcePath, sha256, license, assetKey, optimizedSha256 }) => ({
        roomId,
        role,
        sourcePath,
        sha256,
        license,
        assetKey,
        optimizedSha256,
      }),
    );
    galleryRoom.setting = spec.setting;
    galleryRoom.scene = spec.turn;
    galleryRoom.complexity = spec.climb?.complexity ?? '';
    galleryRoom.imageKeys = spec.images.map((image) => image.assetKey);
    const rendered = serialize(spec);
    pending.set(specPath, rendered);
    pending.set(webPath, rendered);
    inventory.set(specPath, CONTENT_LICENSE);
    inventory.set(promptPath, CONTENT_LICENSE);
    inventory.set(webPath, CONTENT_LICENSE);
  }

  pending.set('public/data/rooms.json', Buffer.from(`${JSON.stringify(gallery)}\n`));
  pending.set(
    'public/content/memory-language/grammar.md',
    await read('content/memory-language/grammar.md'),
  );
  inventory.set('public/data/rooms.json', CONTENT_LICENSE);
  inventory.set('public/content/memory-language/grammar.md', CONTENT_LICENSE);
  manifest.counts = {
    districts: 16,
    problemRooms: manifest.rooms.length,
    approvedMasterImages: manifest.rooms.reduce((count, room) => count + room.images.length, 0),
  };
  manifest.files = [];
  for (const [relative, license] of [...inventory].sort(([left], [right]) =>
    left.localeCompare(right),
  )) {
    const digest =
      knownHashes.get(relative) ?? sha256(pending.get(relative) ?? (await read(relative)));
    manifest.files.push({ path: relative, sha256: digest, license });
  }
  indexCatalog(manifest, gallery);
  pending.set('content/manifest.json', serialize(manifest));

  const changed = [];
  for (const [relative, next] of pending) {
    await verifyPath(relative, true);
    const previous = await readFile(filename(relative)).catch((error) => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    if (!previous?.equals(next)) changed.push(relative);
  }
  if (!dryRun) {
    for (const relative of changed) await writeFile(filename(relative), pending.get(relative));
  }
  return { changed, rooms: manifest.rooms.length, files: manifest.files.length };
}

if (process.argv[1] && (await realpath(process.argv[1])) === fileURLToPath(import.meta.url)) {
  const dryRun = process.argv.includes('--dry-run');
  const root = fileURLToPath(new URL('../', import.meta.url));
  try {
    const { changed, rooms, files } = await refreshManifest(root, { dryRun });
    console.log(
      `Checked ${rooms} rooms and ${files} inventory hashes. ${changed.length} files ${dryRun ? 'would change' : 'updated'}.`,
    );
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
