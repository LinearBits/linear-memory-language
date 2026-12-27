import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile, readdir, lstat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { indexCatalog, checkSpec, fileDigest, managed } from './export-integrity.mjs';
import { rooms3d } from './site-notices.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(await readFile(path.join(root, 'content/manifest.json'), 'utf8'));
const gallery = JSON.parse(await readFile(path.join(root, 'public/data/rooms.json'), 'utf8'));
const city = JSON.parse(await readFile(path.join(rooms3d, 'data/big-o-city.json'), 'utf8'));
const { rooms, files } = indexCatalog(manifest, gallery);
const sizes = new Map();
const errors = [];
if (city.rooms.length !== manifest.counts.districts) errors.push('Wrong district count');
const expectedRoomCount = 380;
const expectedImageCount = 476;

if (city.rooms.length !== 16) errors.push(`City has ${city.rooms.length} districts`);
if (gallery.length !== expectedRoomCount) errors.push(`Gallery has ${gallery.length} rooms`);
if (manifest.counts.problemRooms !== expectedRoomCount) errors.push('Wrong problem room count');
if (manifest.counts.approvedMasterImages !== expectedImageCount) errors.push('Wrong master image count');
if (manifest.rooms.length !== expectedRoomCount) errors.push('Manifest room count mismatch');
if (new Set(gallery.map((room) => room.id)).size !== expectedRoomCount) errors.push('Duplicate room IDs');

const allowedRootEntries = new Set([
  '.git', '.gitattributes', '.gitignore', '.wrangler', 'CONTRIBUTING.md', 'LICENSE', 'LICENSE-CONTENT.md',
  'LICENSE-MAP.md', 'NOTICE', 'README.md', 'art', 'content', 'dist', 'index.html', 'node_modules',
  'package-lock.json', 'package.json', 'public', 'scripts', 'src', 'tsconfig.json', 'vite.config.ts', 'wrangler.toml',
]);
function isLocalFinderMetadata(entry) {
  if (entry.name !== '.DS_Store' || !entry.isFile() || !existsSync(path.join(root, '../.git'))) return false;
  const git = (...args) => spawnSync('git', args, { cwd: root, stdio: 'ignore' }).status === 0;
  return git('ls-files', '--error-unmatch', '--', 'scripts/check-public-export.mjs') &&
    git('check-ignore', '--quiet', '--', entry.name);
}
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (!allowedRootEntries.has(entry.name) && !isLocalFinderMetadata(entry)) {
    errors.push(`Unapproved root entry: ${entry.name}`);
  }
}

const forbiddenNames = /(^|\/)(\.env[^/]*|problems\.json|reference-solutions?[^/]*|[^/]*\.pdf|[^/]*rejected[^/]*|[^/]*retired[^/]*)$/i;
const servedExtras = new Set([
  'public/_headers',
  'public/_redirects',
  'public/robots.txt',
  'public/sitemap.xml',
  'public/llms.txt',
  'public/llms-full.txt',
]);
const actualFiles = new Set();
async function walkManagedDirectory(relative) {
  for (const entry of await readdir(path.join(root, relative), { withFileTypes: true })) {
    const child = `${relative}/${entry.name}`;
    if (entry.isDirectory()) await walkManagedDirectory(child);
    else if (!entry.isFile()) throw new Error(`Unexpected export link or special file: ${child}`);
    else if (!files.has(child) && !servedExtras.has(child)) errors.push(`Unlisted export file: ${child}`);
    else actualFiles.add(child);
  }
}
for (const directory of ['art', 'content', 'public', ...managed]) {
  if (!(await lstat(path.join(root, directory))).isDirectory()) throw new Error(`Invalid export root: ${directory}`);
}
for (const directory of [...managed.filter((dir) => !dir.startsWith('public/')), 'public']) {
  await walkManagedDirectory(directory);
}
const IO_CONCURRENCY = 16;

async function mapWithConcurrency(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await worker(items[index]);
    }
  });
  await Promise.all(workers);
  return results;
}

for (const file of manifest.files) {
  if (forbiddenNames.test(file.path)) errors.push(`Forbidden filename: ${file.path}`);
  if (!actualFiles.has(file.path)) throw new Error(`Missing inventory path: ${file.path}`);
}
const digestResults = await mapWithConcurrency(manifest.files, IO_CONCURRENCY, async (file) => {
  const filename = path.join(root, file.path);
  try {
    return { file, found: await fileDigest(filename) };
  } catch {
    return { file, missing: true };
  }
});
let pointers = 0;
for (const { file, found, missing } of digestResults) {
  if (missing) {
    errors.push(`Missing file: ${file.path}`);
    continue;
  }
  sizes.set(file.path, found.bytes);
  if (found.pointer) pointers += 1;
  if (found.sha256 !== file.sha256) errors.push(`Hash mismatch: ${file.path}`);
}

const roomResults = await mapWithConcurrency(gallery, IO_CONCURRENCY, async (room) => {
  const roomErrors = [];
  const filename = path.join(root, 'content/rooms', `${room.id}.json`);
  try {
    const [source, webSource, prompt] = await Promise.all([
      readFile(filename, 'utf8'),
      readFile(path.join(root, 'public/data/rooms', `${room.id}.json`), 'utf8'),
      readFile(path.join(root, 'content/rooms', `${room.id}.md`), 'utf8'),
    ]);
    const spec = JSON.parse(source);
    checkSpec(rooms.get(room.id), room, spec, sizes);
    if (spec.id !== room.id) roomErrors.push(`Spec ID mismatch: ${room.id}`);
    if (source !== webSource) {
      roomErrors.push(`Web room copy differs from canonical spec: ${room.id}`);
    }
    if ('notes' in spec || spec.images.some((image) => 'metadata' in image)) {
      roomErrors.push(`Internal review metadata leaked: ${room.id}`);
    }
    if (/\bpublished\b|referenceSolution|pythonSolution/i.test(JSON.stringify(spec))) {
      roomErrors.push(`Unrewritten source text in room: ${room.id}`);
    }
    if (spec.images.length !== room.imageKeys.length) roomErrors.push(`Image count mismatch: ${room.id}`);
    for (const image of spec.images) {
      if (!image.assetKey?.startsWith('memory-scenes/problems/')) roomErrors.push(`Bad CDN key: ${room.id}`);
      if (!image.sourcePath?.startsWith('art/rooms/problems/')) roomErrors.push(`Bad master path: ${room.id}`);
      if (image.license !== 'CC-BY-NC-ND-4.0') roomErrors.push(`Missing image license: ${room.id}`);
    }
    if (/The problem, in one breath|\*\*Ask:\*\*|referenceSolution|pythonSolution|\bpublished\b/i.test(prompt)) {
      roomErrors.push(`Private or copied problem material: ${room.id}`);
    }
    return { imageCount: spec.images.length, roomErrors };
  } catch (error) {
    roomErrors.push(`Room ${room.id}: ${error.message}`);
    return { imageCount: 0, roomErrors };
  }
});
let selectedImages = 0;
for (const { imageCount, roomErrors } of roomResults) {
  selectedImages += imageCount;
  errors.push(...roomErrors);
}
if (selectedImages !== expectedImageCount) errors.push(`Found ${selectedImages} selected images`);

const manifestImages = manifest.files.filter((file) => file.path.startsWith('art/rooms/'));
if (manifestImages.length !== expectedImageCount) errors.push(`Manifest has ${manifestImages.length} master images`);
const keys = new Set();
for (const room of manifest.rooms) {
  for (const image of room.images) {
    if (!image.assetKey || keys.has(image.assetKey)) errors.push(`Missing or duplicate CDN key: ${room.itemId}`);
    keys.add(image.assetKey);
    if (!image.sha256 || image.license !== 'CC-BY-NC-ND-4.0') errors.push(`Incomplete manifest image: ${room.itemId}`);
  }
}
if (keys.size !== expectedImageCount) errors.push(`Manifest has ${keys.size} unique CDN keys`);
const provenance = JSON.parse(await readFile(path.join(root, 'content/provenance-review.json'), 'utf8'));
const artFiles = manifest.files.filter((file) => /\.(png|jpe?g|webp)$/i.test(file.path));
const rightsByPath = new Map(provenance.files.map((file) => [file.path, file]));
if (rightsByPath.size !== artFiles.length || rightsByPath.size !== provenance.files.length) errors.push('Rights ledger does not cover every image exactly once');
for (const file of artFiles) {
  const record = rightsByPath.get(file.path);
  if (!record || record.sha256 !== file.sha256) errors.push(`Missing or stale rights record: ${file.path}`);
  if (record?.status === 'cleared' && (!record.creator || !record.rightsBasis)) {
    errors.push(`Incomplete rights basis: ${file.path}`);
  }
}
const pending = provenance.files.filter((file) => file.status !== 'cleared');
if (process.argv.includes('--release')) {
  if (pointers) errors.push(`${pointers} files are Git LFS pointers; run git lfs pull before a release`);
  if (pending.length) errors.push(`${pending.length} art files still need documented publication rights`);
  const approval = provenance.artworkApproval;
  const inventory = provenance.files.map(({ sha256, path }) => `${sha256}  ${path}\n`).sort().join('');
  if (!approval?.rightsBasis || approval.license !== manifest.licenses.artwork ||
      approval.fileCount !== artFiles.length || approval.sha256sumListDigest !== createHash('sha256').update(inventory).digest('hex') ||
      artFiles.some((file) => file.license !== approval.license)) {
    errors.push('Artwork approval does not match this license and image inventory');
  }
}

console.log(`Checked 16 districts, ${gallery.length} room specs, ${selectedImages} selected images, ${manifest.files.length} inventory files`);
if (pointers) console.log(`Git LFS pointers: ${pointers} files checked by their recorded hash`);
console.log(`Rights review: ${pending.length} pending files`);
if (errors.length) {
  for (const error of errors.slice(0, 30)) console.error(error);
  if (errors.length > 30) console.error(`…and ${errors.length - 30} more`);
  process.exitCode = 1;
}
