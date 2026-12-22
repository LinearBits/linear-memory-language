import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { indexCatalog, checkSpec, fileDigest } from './export-integrity.mjs';
import { writeSiteNotices } from './site-notices.mjs';

test('site notices cover both license maps and both dependency notices', t => {
  const output = mkdtempSync(join(tmpdir(), 'city-notices-'));
  t.after(() => rmSync(output, { recursive: true, force: true }));
  assert.throws(() => writeSiteNotices(output), /rooms-3d-LICENSE/);
  const extras = ['rooms-3d-LICENSE.txt', 'THIRD-PARTY-NOTICES.md'];
  writeFileSync(join(output, extras[0]), 'MIT');
  writeFileSync(join(output, extras[1]), '## Missing dependency (MIT)\n');
  assert.throws(() => writeSiteNotices(output), /Missing license text/);
  writeFileSync(join(output, extras[1]), '## @react-three/fiber - 9.8.2 (MIT)\n\n## Example (MIT)\n\nExample text.\n');
  writeSiteNotices(output);
  const notices = readFileSync(join(output, extras[1]), 'utf8');
  assert.ok(notices.includes(readFileSync(new URL('./licenses/react-three-fiber-9.8.2.txt', import.meta.url), 'utf8').trim()));
  assert.ok(notices.endsWith('## Example (MIT)\n\nExample text.\n'));
  const manifest = JSON.parse(readFileSync(join(output, 'notices.json')));
  for (const name of ['LICENSE', 'NOTICE', 'LICENSE-MAP.md', 'LICENSE-CONTENT.md']) {
    const bytes = readFileSync(new URL(`../${name}`, import.meta.url));
    const file = manifest.sha256[`city/${name}`] ? `city/${name}` : name;
    assert.deepEqual(readFileSync(join(output, file)), bytes);
    assert.equal(manifest.sha256[file], createHash('sha256').update(bytes).digest('hex'));
    assert.ok(manifest.sha256[name]);
  }
  for (const name of extras) {
    assert.equal(manifest.additionalNotices[name].sha256, createHash('sha256').update(readFileSync(join(output, name))).digest('hex'));
  }
});

test('a file digest reads the real hash and size from a Git LFS pointer', async t => {
  const folder = mkdtempSync(join(tmpdir(), 'city-digest-'));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  const image = Buffer.from('not really a picture');
  const sha256 = createHash('sha256').update(image).digest('hex');
  const file = join(folder, 'room.png');
  writeFileSync(file, image);
  assert.deepEqual(await fileDigest(file), { sha256, bytes: image.length, pointer: false });
  const pointer = `version https://git-lfs.github.com/spec/v1\noid sha256:${sha256}\nsize ${image.length}\n`;
  writeFileSync(file, pointer);
  assert.deepEqual(await fileDigest(file), { sha256, bytes: image.length, pointer: true });
  writeFileSync(file, `${pointer}extra\n`);
  assert.equal((await fileDigest(file)).pointer, false);
});

function fixture() {
  const licenses = {
    artwork: 'CC-BY-NC-ND-4.0',
    content: 'CC-BY-NC-SA-4.0',
    code: 'AGPL-3.0-or-later',
  };
  const image = {
    roomId: 'selected',
    role: 'primary',
    sourcePath: 'art/rooms/problems/a/example.png',
    sha256: 'a'.repeat(64),
    optimizedSha256: 'b'.repeat(64),
    license: licenses.artwork,
    assetKey: 'memory-scenes/problems/a/example.bbbbbbbbbbbb.webp',
  };
  const room = { itemId: 'a', courseId: 'course', selectedRoomId: 'selected', images: [image] };
  const file = { path: image.sourcePath, sha256: image.sha256, license: image.license };
  const manifest = { licenses, rooms: [room], files: [file] };
  const gallery = [{ id: 'a', courseId: 'course', imageKeys: [image.assetKey], complexity: '' }];
  const spec = { images: [{ ...image, bytes: 8 }] };
  const validate = () => {
    const index = indexCatalog(manifest, gallery);
    checkSpec(index.rooms.get('a'), gallery[0], spec, new Map([[file.path, 8]]));
  };
  return { validate, manifest, image, room, gallery, spec, file };
}

test('a consistent export passes', () => fixture().validate());
for (const [name, mutate, message] of [
  ['escaped path', ({ file }) => (file.path = 'art/rooms/../a.png'), /inventory path/],
  ['duplicate paths', ({ manifest, file }) => manifest.files.push(file), /Duplicate inventory/],
  ['changed terms', ({ file }) => (file.license = 'MIT'), /file license/],
  ['duplicate rooms', ({ manifest, room }) => manifest.rooms.push(room), /duplicate room/],
  ['unknown selection', ({ room }) => (room.selectedRoomId = 'missing'), /selection/],
  ['wrong course', ({ gallery }) => (gallery[0].courseId = 'other'), /identity/],
  ['orphan room', ({ gallery }) => gallery.pop(), /Incomplete gallery/],
  ['wrong master', ({ image }) => (image.sha256 = 'f'.repeat(64)), /digest/],
  ['wrong optimized digest', ({ image }) => (image.optimizedSha256 = 'c'.repeat(64)), /asset key/],
  [
    'repeated artwork',
    ({ room, image }) => room.images.push({ ...image, roomId: 'alternate' }),
    /Repeated master/,
  ],
  ['stale gallery', ({ gallery }) => (gallery[0].imageKeys[0] = 'other'), /Stale gallery/],
  ['stale prompt', ({ spec }) => (spec.turn = 'other'), /Stale gallery/],
  ['incorrect file size', ({ spec }) => spec.images[0].bytes++, /size/],
  ['wrong role', ({ spec }) => (spec.images[0].role = 'other'), /Manifest image/],
]) {
  test(`rejects ${name}`, () => {
    const sample = fixture();
    mutate(sample);
    assert.throws(sample.validate, message);
  });
}
