import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { refreshManifest } from './refresh-manifest.mjs';

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'city-refresh-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const file = (rel) => join(root, rel);
  async function put(rel, data) {
    await mkdir(dirname(file(rel)), { recursive: true });
    await writeFile(file(rel), typeof data === 'string' ? data : JSON.stringify(data));
  }
  const licenses = {
    code: 'AGPL-3.0-or-later',
    artwork: 'CC-BY-NC-ND-4.0',
    content: 'CC-BY-NC-SA-4.0',
  };
  const rooms = ['alpha', 'beta'].map((itemId) => ({
    itemId,
    courseId: 'go',
    selectedRoomId: 'selected',
    images: [{}],
  }));
  await put('content/manifest.json', { licenses, files: [], rooms });
  await put('content/memory-language/grammar.md', 'grammar');
  await put(
    'public/data/rooms.json',
    rooms.map(({ itemId }) => ({ id: itemId, courseId: 'go' })),
  );
  await mkdir(file('public/content/memory-language'), { recursive: true });
  await mkdir(file('public/data/rooms'), { recursive: true });
  for (const { itemId } of rooms) {
    const sourcePath = `art/rooms/problems/${itemId}/art.png`;
    await put(sourcePath, 'image');
    await put(`content/rooms/${itemId}.json`, {
      id: itemId,
      images: [
        {
          roomId: 'selected',
          role: 'primary',
          sourcePath,
          license: licenses.artwork,
          assetKey: `memory-scenes/problems/${itemId}.aaaaaaaaaaaa.webp`,
          optimizedSha256: 'a'.repeat(64),
        },
      ],
    });
    await put(`content/rooms/${itemId}.md`, 'prompt');
  }
  return { root, file, put };
}

test('a missing late prompt never partially rewrites earlier specs', async (t) => {
  const { root, file } = await fixture(t);
  const source = file('content/rooms/alpha.json');
  const original = await readFile(source, 'utf8');
  await rm(file('content/rooms/beta.md'));
  await assert.rejects(refreshManifest(root), /beta.md/);
  assert.equal(await readFile(source, 'utf8'), original);
});

test('dry run predicts the changes and a second refresh rewrites nothing', async (t) => {
  const { root, file } = await fixture(t);
  const plan = await refreshManifest(root, { dryRun: true });
  assert.ok(plan.changed.length);
  await assert.rejects(readFile(file('public/data/rooms/alpha.json')), /ENOENT/);
  assert.deepEqual(await refreshManifest(root), plan);
  assert.deepEqual((await refreshManifest(root)).changed, []);
});

test('reject linked output files before writing any other copy', async (t) => {
  const { root, file } = await fixture(t);
  const source = file('content/rooms/alpha.json');
  const original = await readFile(source, 'utf8');
  await symlink(source, file('public/data/rooms/beta.json'));
  await assert.rejects(refreshManifest(root), /regular file/);
  assert.equal(await readFile(source, 'utf8'), original);
});

test('a Git LFS pointer cannot replace artwork checksums on a fresh clone', async (t) => {
  const { root, file, put } = await fixture(t);
  const spec = file('content/rooms/alpha.json');
  const original = await readFile(spec, 'utf8');
  await put(
    'art/rooms/problems/beta/art.png',
    `version https://git-lfs.github.com/spec/v1\noid sha256:${'a'.repeat(64)}\nsize 12345\n`,
  );
  await assert.rejects(refreshManifest(root), /beta\/art\.png.*git lfs pull/);
  assert.equal(await readFile(spec, 'utf8'), original);
});
