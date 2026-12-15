import { existsSync, lstatSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const ASSETS = dirname(ROOT);
const INDEX_PATH = join(ASSETS, 'asset-index.json');
const NEGATIVE_PROMPT =
  'No vocals, speech, lyrics, named artists, song or franchise imitation, recognizable existing melody, copyrighted samples, harsh retro-game beeps, alarms, trailer drums, cinematic risers, sudden impacts, dense ambience, long reverb, tempo drift, key change, fade-in, fade-out, silence pad, or audible loop seam.';
const DURATION_BEATS = { s: 0.25, e: 0.5, q: 1, dq: 1.5 };
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EXPECTED = [
  ['pattern-two-pointers', 'Two Pointers', 'two-pointers', 'course'],
  ['pattern-sliding-window', 'Sliding Window', 'sliding-window', 'course'],
  ['pattern-prefix-sum', 'Prefix Sum', 'prefix-sum', 'course'],
  ['pattern-hash-map', 'Hash Map', 'hash-map', 'course'],
  ['pattern-sorting', 'Sort, Then Solve', 'sort-then-solve', 'course'],
  ['pattern-binary-search', 'Binary Search', 'binary-search', 'course'],
  ['pattern-monotonic-stack', 'Monotonic Stack', 'monotonic-stack', 'course'],
  ['pattern-intervals', 'Merge Intervals', 'merge-intervals', 'course'],
  ['pattern-heap-top-k', 'Top K', 'top-k', 'course'],
  ['pattern-cycle-detection', 'Fast & Slow Pointers', 'fast-slow-pointers', 'course'],
  ['pattern-linked-list-reversal', 'Reverse a Linked List', 'reverse-linked-list', 'course'],
  ['pattern-trie', 'Trie', 'trie', 'course'],
  ['pattern-bit-manipulation', 'Bit Manipulation', 'bit-manipulation', 'course'],
  ['pattern-bfs', 'Breadth-First Search', 'breadth-first-search', 'course'],
  ['pattern-dfs', 'Depth-First Search', 'depth-first-search', 'course'],
  ['pattern-2-coloring', 'Graph Coloring', 'graph-coloring', 'course'],
  ['pattern-topological-sort', 'Topological Sort', 'topological-sort', 'course'],
  ['pattern-union-find', 'Union–Find', 'union-find', 'course'],
  ['pattern-mst', 'Minimum Spanning Tree', 'minimum-spanning-tree', 'course'],
  ['pattern-dijkstra', 'Dijkstra', 'dijkstra', 'course'],
  ['pattern-greedy', 'Greedy Choice', 'greedy-choice', 'course'],
  ['pattern-backtracking', 'Backtracking', 'backtracking', 'course'],
  ['pattern-dp', 'Dynamic Programming', 'dynamic-programming', 'course'],
  ['pattern-divide-and-conquer', 'Divide & Conquer', 'divide-and-conquer', 'course'],
  ['pattern-directed-cycle-detection', 'Directed Graph Cycle Detection', 'directed-cycle-detection', 'supplemental'],
];

export function inspectOwnedFile(root, relativePath) {
  const rootReal = realpathSync(resolve(root));
  if (
    typeof relativePath !== 'string' ||
    relativePath.length === 0 ||
    isAbsolute(relativePath) ||
    relativePath.includes('\\') ||
    relativePath.split('/').some((part) => part === '' || part === '.' || part === '..')
  ) {
    return { status: 'unsafe', reason: 'path must be a canonical relative path' };
  }
  const lexical = resolve(rootReal, ...relativePath.split('/'));
  if (lexical !== rootReal && !lexical.startsWith(`${rootReal}${sep}`)) {
    return { status: 'unsafe', reason: 'path escapes its owner root' };
  }
  if (!existsSync(lexical)) return { status: 'missing', path: lexical };
  try {
    const stat = lstatSync(lexical);
    const real = realpathSync(lexical);
    if (stat.isSymbolicLink() || real !== lexical || !stat.isFile()) {
      return { status: 'unsafe', reason: 'path is not a direct regular file' };
    }
    return { status: 'ok', path: lexical };
  } catch {
    return { status: 'unsafe', reason: 'path cannot be inspected safely' };
  }
}

function exactObject(value, label, keys, errors) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    errors.push(`${label} must be an object`);
    return false;
  }
  const expected = new Set(keys);
  for (const key of keys) {
    if (!Object.hasOwn(value, key)) errors.push(`${label} is missing ${key}`);
  }
  for (const key of Object.keys(value)) {
    if (!expected.has(key)) errors.push(`${label} has unexpected field ${key}`);
  }
  return true;
}

const index = JSON.parse(readFileSync(INDEX_PATH, 'utf8'));
const entries = index.musicSignatures;
const errors = [];

if (!Array.isArray(entries)) errors.push('asset-index.json must contain musicSignatures[]');
if ((entries?.length ?? 0) !== EXPECTED.length) {
  errors.push(`expected ${EXPECTED.length} indexed signatures, found ${entries?.length ?? 0}`);
}

const knownSceneAssets = new Set(
  ['settings', 'beacons', 'props', 'channels', 'characters'].flatMap((group) =>
    (index[group] ?? []).map((entry) => entry.id),
  ),
);
const sceneAssetOwners = new Map();
for (const group of ['settings', 'beacons', 'props', 'channels', 'characters']) {
  for (const entry of index[group] ?? []) {
    const owner = sceneAssetOwners.get(entry.id);
    if (owner) errors.push(`scene asset ${entry.id} is owned by both ${owner} and ${group}`);
    else sceneAssetOwners.set(entry.id, group);
  }
}
const motifKeys = new Map();
const signatureKeys = new Map();
const leadTimbres = new Map();
const promptBodies = new Map();
const signaturePaths = new Map();
const sceneBindings = new Map();

for (const [position, expected] of EXPECTED.entries()) {
  const [patternId, displayName, memorySceneId, scope] = expected;
  const entry = entries?.[position];
  if (!entry) continue;

  exactObject(entry, `index ${position + 1}`, ['id', 'name', 'sourceMemorySceneId', 'scope', 'path'], errors);

  if (entry.id !== patternId) errors.push(`index ${position + 1}: expected ${patternId}, found ${entry.id}`);
  if (entry.name !== displayName) errors.push(`${patternId}: index title mismatch`);
  if (entry.sourceMemorySceneId !== memorySceneId) errors.push(`${patternId}: index memory-scene alias mismatch`);
  if (entry.scope !== scope) errors.push(`${patternId}: index scope must be ${scope}`);

  const expectedSignaturePath = `music-signatures/${patternId}/signature.json`;
  if (entry.path !== expectedSignaturePath) errors.push(`${patternId}: index path must be ${expectedSignaturePath}`);
  const pathOwner = signaturePaths.get(entry.path);
  if (pathOwner) errors.push(`${patternId}: signature path is already owned by ${pathOwner}`);
  else signaturePaths.set(entry.path, patternId);
  const sceneOwner = sceneBindings.get(entry.sourceMemorySceneId);
  if (sceneOwner) errors.push(`${patternId}: memory scene is already bound to ${sceneOwner}`);
  else sceneBindings.set(entry.sourceMemorySceneId, patternId);

  const inspectedSignature = inspectOwnedFile(ASSETS, entry.path);
  if (inspectedSignature.status !== 'ok') {
    errors.push(
      inspectedSignature.status === 'missing'
        ? `${patternId}: missing ${entry.path}`
        : `${patternId}: unsafe signature path (${inspectedSignature.reason})`,
    );
    continue;
  }
  const signaturePath = inspectedSignature.path;

  let record;
  try {
    record = JSON.parse(readFileSync(signaturePath, 'utf8'));
  } catch (error) {
    errors.push(`${patternId}: invalid JSON (${error.message})`);
    continue;
  }

  exactObject(record, patternId, [
    '$schema',
    'schemaVersion',
    'patternId',
    'displayName',
    'scope',
    'source',
    'sceneAssetIds',
    'signature',
    'generation',
    'render',
    'bindings',
    'status',
  ], errors);
  exactObject(record.source, `${patternId}.source`, ['collection', 'memorySceneId', 'palace', 'semanticCue'], errors);
  exactObject(record.signature, `${patternId}.signature`, [
    'tempo',
    'meter',
    'bars',
    'tonality',
    'motif',
    'leadTimbre',
    'arrangement',
    'semanticMapping',
  ], errors);
  exactObject(record.signature?.tempo, `${patternId}.signature.tempo`, ['bpm', 'unit'], errors);
  exactObject(record.signature?.tonality, `${patternId}.signature.tonality`, ['tonic', 'mode'], errors);
  exactObject(record.signature?.motif, `${patternId}.signature.motif`, ['notation', 'degrees', 'durations'], errors);
  exactObject(record.generation, `${patternId}.generation`, ['promptFile', 'negativePrompt'], errors);
  exactObject(record.render, `${patternId}.render`, [
    'seamlessLoop',
    'sampleRateHz',
    'bitDepth',
    'integratedLufs',
    'truePeakDbtp',
    'formats',
    'reservedFiles',
  ], errors);
  exactObject(record.render?.reservedFiles, `${patternId}.render.reservedFiles`, [
    'motifMidi',
    'master',
    'web',
    'fallback',
  ], errors);
  exactObject(record.bindings, `${patternId}.bindings`, ['problemIds'], errors);

  if (record.$schema !== '../signature.schema.json') errors.push(`${patternId}: wrong schema reference`);
  if (record.schemaVersion !== 1) errors.push(`${patternId}: schemaVersion must be 1`);
  if (record.patternId !== patternId) errors.push(`${patternId}: patternId mismatch`);
  if (record.displayName !== displayName) errors.push(`${patternId}: displayName mismatch`);
  if (record.scope !== scope) errors.push(`${patternId}: scope must be ${scope}`);
  if (record.source?.collection !== 'pattern-memory-scenes') errors.push(`${patternId}: wrong source collection`);
  if (record.source?.memorySceneId !== memorySceneId) errors.push(`${patternId}: memorySceneId mismatch`);
  if (record.source?.palace !== 'algorithms-house') errors.push(`${patternId}: wrong palace`);
  if (typeof record.source?.semanticCue !== 'string' || record.source.semanticCue.trim().length < 6) {
    errors.push(`${patternId}: missing semantic cue`);
  }

  if (!Array.isArray(record.sceneAssetIds) || record.sceneAssetIds.length === 0) {
    errors.push(`${patternId}: sceneAssetIds must not be empty`);
  } else {
    if (new Set(record.sceneAssetIds).size !== record.sceneAssetIds.length) {
      errors.push(`${patternId}: duplicate scene asset binding`);
    }
    for (const assetId of record.sceneAssetIds) {
      if (typeof assetId !== 'string' || !ID_PATTERN.test(assetId)) {
        errors.push(`${patternId}: invalid scene asset id`);
      } else if (!knownSceneAssets.has(assetId)) {
        errors.push(`${patternId}: unknown scene asset ${assetId}`);
      }
    }
  }

  const motif = record.signature?.motif;
  if (motif?.notation !== 'scale-degree') errors.push(`${patternId}: motif notation must be scale-degree`);
  if (!Array.isArray(motif?.degrees) || !Array.isArray(motif?.durations) || motif.degrees.length !== 8 || motif.durations.length !== 8) {
    errors.push(`${patternId}: motif must contain exactly eight degrees and durations`);
  } else {
    for (const degree of motif.degrees) {
      if (typeof degree !== 'string' || !/^(?:b|#)?[1-8]$/.test(degree)) errors.push(`${patternId}: invalid degree ${degree}`);
    }
    const durationBeats = motif.durations.reduce((sum, token) => {
      if (!(token in DURATION_BEATS)) errors.push(`${patternId}: invalid duration ${token}`);
      return sum + (DURATION_BEATS[token] ?? 0);
    }, 0);
    const meterMatch = /^(\d+)\/(4|8)$/.exec(record.signature?.meter ?? '');
    const barBeats = meterMatch ? Number(meterMatch[1]) * (4 / Number(meterMatch[2])) : NaN;
    if (!Number.isFinite(barBeats) || Math.abs(durationBeats - barBeats) > 0.0001) {
      errors.push(`${patternId}: motif is ${durationBeats} quarter beats, meter requires ${barBeats}`);
    }

    const motifKey = motif.degrees.map((degree, index) => `${degree}/${motif.durations[index]}`).join(' ');
    if (motifKeys.has(motifKey)) errors.push(`${patternId}: duplicate motif with ${motifKeys.get(motifKey)}`);
    motifKeys.set(motifKey, patternId);
    const signatureKey = [
      record.signature?.tempo?.bpm,
      record.signature?.meter,
      record.signature?.tonality?.tonic,
      record.signature?.tonality?.mode,
      motifKey,
    ].join('|');
    if (signatureKeys.has(signatureKey)) errors.push(`${patternId}: duplicate signature with ${signatureKeys.get(signatureKey)}`);
    signatureKeys.set(signatureKey, patternId);
  }

  if (record.signature?.bars !== 4) errors.push(`${patternId}: loop must be four bars`);
  if (record.signature?.tempo?.unit !== 'quarter') errors.push(`${patternId}: tempo unit must be quarter`);
  if (!Number.isInteger(record.signature?.tempo?.bpm) || record.signature.tempo.bpm < 60 || record.signature.tempo.bpm > 180) {
    errors.push(`${patternId}: BPM must be an integer from 60 to 180`);
  }
  if (
    typeof record.signature?.tonality?.tonic !== 'string' ||
    !/^[A-G](?:-flat|-sharp)?$/.test(record.signature.tonality.tonic) ||
    typeof record.signature?.tonality?.mode !== 'string' ||
    record.signature.tonality.mode.length < 4
  ) {
    errors.push(`${patternId}: tonality is incomplete`);
  }
  if (typeof record.signature?.leadTimbre !== 'string' || record.signature.leadTimbre.trim().length < 6) {
    errors.push(`${patternId}: lead timbre is missing`);
  } else if (leadTimbres.has(record.signature.leadTimbre)) {
    errors.push(`${patternId}: duplicate lead timbre with ${leadTimbres.get(record.signature.leadTimbre)}`);
  } else {
    leadTimbres.set(record.signature.leadTimbre, patternId);
  }
  if (
    typeof record.signature?.arrangement !== 'string' ||
    record.signature.arrangement.trim().length < 20 ||
    typeof record.signature?.semanticMapping !== 'string' ||
    record.signature.semanticMapping.trim().length < 20
  ) {
    errors.push(`${patternId}: arrangement and semantic mapping are required`);
  }
  if (record.generation?.negativePrompt !== NEGATIVE_PROMPT) errors.push(`${patternId}: negative prompt drift`);
  if (record.render?.seamlessLoop !== true) errors.push(`${patternId}: seamlessLoop must be true`);
  if (record.render?.sampleRateHz !== 48000 || record.render?.bitDepth !== 24) {
    errors.push(`${patternId}: master must be 48 kHz / 24-bit`);
  }
  if (record.render?.integratedLufs !== -18 || record.render?.truePeakDbtp !== -1) {
    errors.push(`${patternId}: loudness contract drift`);
  }
  if (JSON.stringify(record.render?.formats) !== JSON.stringify(['wav', 'ogg', 'mp3'])) {
    errors.push(`${patternId}: render formats must be wav, ogg, mp3`);
  }
  const expectedFiles = {
    motifMidi: 'motif.mid',
    master: 'loop-master.wav',
    web: 'loop.ogg',
    fallback: 'loop.mp3',
  };
  if (JSON.stringify(record.render?.reservedFiles) !== JSON.stringify(expectedFiles)) {
    errors.push(`${patternId}: reserved filenames drifted`);
  }
  if (!Array.isArray(record.bindings?.problemIds)) {
    errors.push(`${patternId}: problemIds must be an array`);
  } else {
    if (new Set(record.bindings.problemIds).size !== record.bindings.problemIds.length) {
      errors.push(`${patternId}: duplicate problem binding`);
    }
    if (record.bindings.problemIds.some((id) => typeof id !== 'string' || !ID_PATTERN.test(id))) {
      errors.push(`${patternId}: invalid problem binding`);
    }
  }
  if (!['designed', 'rendered', 'approved'].includes(record.status)) errors.push(`${patternId}: invalid status`);

  if (record.generation?.promptFile !== 'prompt.md') errors.push(`${patternId}: promptFile must be prompt.md`);
  const inspectedPrompt = inspectOwnedFile(dirname(signaturePath), record.generation?.promptFile);
  if (inspectedPrompt.status !== 'ok') {
    errors.push(`${patternId}: missing prompt.md`);
  } else {
    const prompt = readFileSync(inspectedPrompt.path, 'utf8');
    const hookDegrees = Array.isArray(motif?.degrees) ? motif.degrees : [];
    const hookDurations = Array.isArray(motif?.durations) ? motif.durations : [];
    const hook = hookDegrees
      .map((degree, index) => `${degree}/${hookDurations[index] ?? '?'}`)
      .join(' ');
    const meter = typeof record.signature?.meter === 'string' ? record.signature.meter : '';
    const bpm = Number.isInteger(record.signature?.tempo?.bpm) ? record.signature.tempo.bpm : '';
    const timingPattern = meter && bpm
      ? new RegExp(
          `exactly\\s+4\\s+bars[\\s\\S]{0,80}${meter.replace('/', '\\/')}[\\s\\S]{0,60}${bpm}\\s*BPM`,
          'i',
        )
      : null;
    if (!/entirely original/i.test(prompt)) errors.push(`${patternId}: prompt must require original music`);
    if (!/wordless LinearBits mnemonic/i.test(prompt)) errors.push(`${patternId}: prompt must identify the mnemonic`);
    if (!timingPattern?.test(prompt)) errors.push(`${patternId}: prompt must state exact bars, meter, and BPM`);
    if (!hook || !prompt.includes(hook)) errors.push(`${patternId}: prompt does not state the authoritative motif`);
    if (!/seamless/i.test(prompt)) errors.push(`${patternId}: prompt must require a seamless loop`);
    if (!prompt.includes(NEGATIVE_PROMPT)) errors.push(`${patternId}: negative prompt mismatch`);
    for (const bar of [1, 2, 3, 4]) {
      if (!new RegExp(`bar\\s+${bar}`, 'i').test(prompt)) errors.push(`${patternId}: prompt does not direct bar ${bar}`);
    }
    if (!/mono(?:[- ]compatible| compatibility)/i.test(prompt)) errors.push(`${patternId}: prompt must require mono compatibility`);
    if (!/no more than (?:4|four) layers/i.test(prompt)) errors.push(`${patternId}: prompt must cap the arrangement at four layers`);
    if (!/focused (?:on )?learning/i.test(prompt)) errors.push(`${patternId}: prompt must target focused learning`);
    if (promptBodies.has(prompt)) errors.push(`${patternId}: duplicate prompt with ${promptBodies.get(prompt)}`);
    promptBodies.set(prompt, patternId);
    if (/in the style of|sounds like|inspired by/i.test(prompt)) {
      errors.push(`${patternId}: prompt requests imitation`);
    }
  }

  const reserved = Object.values(expectedFiles);
  const renderedFiles = [];
  for (const file of reserved) {
    const inspected = inspectOwnedFile(dirname(signaturePath), file);
    if (inspected.status === 'ok') renderedFiles.push(file);
    else if (inspected.status === 'unsafe') errors.push(`${patternId}: unsafe rendered file ${file}`);
  }
  if (record.status === 'designed' && renderedFiles.length > 0) {
    errors.push(`${patternId}: rendered files exist while status is designed`);
  }
  if (['rendered', 'approved'].includes(record.status) && renderedFiles.length !== reserved.length) {
    errors.push(`${patternId}: rendered status requires all reserved files`);
  }
}

const expectedDirectories = new Set(EXPECTED.map(([patternId]) => patternId));
for (const entry of readdirSync(ROOT, { withFileTypes: true })) {
  if (!entry.name.startsWith('pattern-')) continue;
  if (entry.isSymbolicLink()) errors.push(`music signature directory ${entry.name} is a symbolic link`);
  else if (!entry.isDirectory()) errors.push(`music signature entry ${entry.name} is not a directory`);
  else if (!expectedDirectories.has(entry.name)) errors.push(`orphan music signature directory ${entry.name}`);
}

if (errors.length > 0) {
  console.error(errors.map((error) => `- ${error}`).join('\n'));
  process.exitCode = 1;
} else {
  const courseCount = entries.filter((entry) => entry.scope === 'course').length;
  const supplementalCount = entries.filter((entry) => entry.scope === 'supplemental').length;
  console.log(`music signatures: ${entries.length} valid (${courseCount} course + ${supplementalCount} supplemental)`);
}
