import assert from 'node:assert/strict';
import test from 'node:test';
import { indexCatalog, checkSpec } from './export-integrity.mjs';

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
