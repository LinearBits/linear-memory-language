import assert from 'node:assert/strict';
import test from 'node:test';
import { requiresSceneTextures, sceneTextures } from './scene-textures.mjs';

const spec = {
  id: 'example',
  grammar: 'v2.15',
  textures: [
    { surface: 'wall', detail: 'branched plaster crack' },
    { surface: 'asset', detail: 'chipped shelf beside 13', nearCue: true },
    { surface: 'person', detail: 'small knee bandage' },
    { surface: 'rug', detail: 'short frayed corner' },
    { surface: 'ground', detail: 'rubbed floor scuff' },
  ],
};

test('v2.15 requires five varied textures with one near a teaching cue', () => {
  assert.equal(requiresSceneTextures(spec, 'v2.15'), true);
  assert.equal(sceneTextures(spec, 'v2.15').length, 5);
  assert.equal(sceneTextures({ ...spec, grammar: 'v2.14', textures: [] }, 'v2.15'), null);
  assert.throws(() => sceneTextures({ ...spec, textures: spec.textures.slice(0, 4) }, 'v2.15'), /at least five/);
  assert.throws(() => sceneTextures({ ...spec, textures: spec.textures.map(({ nearCue, ...item }) => item) }, 'v2.15'), /teaching cue/);
  assert.throws(() => sceneTextures({ ...spec, textures: spec.textures.map((item) => ({ ...item, surface: 'wall' })) }, 'v2.15'), /surface types/);
});
