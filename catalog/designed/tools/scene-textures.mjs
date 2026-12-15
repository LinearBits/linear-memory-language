import { roomGrammarVersion } from './runtime-danger.mjs';

const SURFACES = new Set(['ground', 'wall', 'architecture', 'furniture', 'asset', 'person', 'rug']);

export function requiresSceneTextures(spec, currentVersion) {
  const authored = roomGrammarVersion(spec, currentVersion);
  if (authored === 'legacy') return false;
  const match = /^v?(\d+)\.(\d+)$/.exec(authored);
  if (!match) throw new Error(`${spec.id}: invalid room grammar version`);
  return Number(match[1]) > 2 || (Number(match[1]) === 2 && Number(match[2]) >= 15);
}

export function sceneTextures(spec, currentVersion) {
  if (!requiresSceneTextures(spec, currentVersion)) return null;
  if (!Array.isArray(spec.textures) || spec.textures.length < 5) {
    throw new Error(`${spec.id}: grammar v2.15+ requires at least five scene textures`);
  }
  const details = [];
  const surfaces = new Set();
  let nearCue = false;
  for (const texture of spec.textures) {
    const detail = typeof texture?.detail === 'string' ? texture.detail.trim() : '';
    if (!detail) throw new Error(`${spec.id}: each scene texture needs a detail`);
    if (!SURFACES.has(texture.surface)) {
      throw new Error(`${spec.id}: scene texture has unknown surface "${texture.surface}"`);
    }
    details.push(detail);
    surfaces.add(texture.surface);
    nearCue ||= texture.nearCue === true;
  }
  if (new Set(details.map((detail) => detail.toLowerCase())).size !== details.length) {
    throw new Error(`${spec.id}: scene textures must be distinct`);
  }
  if (surfaces.size < 3) throw new Error(`${spec.id}: scene textures need at least three surface types`);
  if (!nearCue) throw new Error(`${spec.id}: at least one scene texture must be beside a teaching cue`);
  const words = details.join(' ').match(/\S+/g)?.length ?? 0;
  if (words + 1 > 36) throw new Error(`${spec.id}: [TEXTURE] exceeds the 36-word prompt budget`);
  return details;
}
