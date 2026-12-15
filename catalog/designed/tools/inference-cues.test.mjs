import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { assemblePrompt, isMainEntry, promptMd } from './assemble-rooms.mjs';
import { buildInferenceBlock, CARRIER_DOG, INFERENCE_HUMAN_LIMITS, inferenceCharacterCount, validateRoomInferences } from './inference-cues.mjs';
import { PATHS, ROOT } from './lib.mjs';

const registry = JSON.parse(readFileSync(PATHS.assetIndex, 'utf8')).inferenceCues;
const base = {
  id: 'inference-fixture', setting: 'pantry-run', kit: 'magnifying-glass',
  anchor: { beacon: 'magnifying-glass', performer: 'ness', action: 'inspects the task', face: 'calm focus' },
  cast: ['ness'], data: 'one unfinished task', oddity: 'the task is impossibly stubborn',
  tone: { register: 'steady craft' }, climb: { complexity: 'O(n)' },
};
const cue = (id = 'aged-wait', participants = ['ness']) => ({
  id, participants, evidence: 'Ness aged beside her younger unframed photo; task unfinished.', consequence: 'The same operation took ages.',
});
const withCue = (entry, changes = {}) => ({ ...structuredClone(base), ...changes, inferences: [entry] });
const rules = (spec) => validateRoomInferences(spec, registry).map((finding) => finding.rule);

test('recognizes direct and symlinked CLI entrypoints without writing rooms', () => {
  const entry = join(ROOT, 'tools', 'assemble-rooms.mjs');
  const temporary = mkdtempSync(join(tmpdir(), 'memory-room-entry-'));
  try {
    const linkedEntry = join(temporary, 'assemble-rooms.mjs');
    symlinkSync(entry, linkedEntry);
    assert.equal(isMainEntry(entry), true);
    assert.equal(isMainEntry(linkedEntry), true);
    assert.equal(isMainEntry(join(ROOT, 'tools', 'inference-cues.test.mjs')), false);
    assert.equal(isMainEntry(''), false);
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
});

test('legacy rooms have no inference requirements or output', () => {
  assert.deepEqual(validateRoomInferences(base, undefined), []);
  assert.deepEqual(buildInferenceBlock(base, undefined, () => ''), { text: '', extraBodies: 0 });
  assert.doesNotMatch(assemblePrompt(base, {}).text, /\[INFERENCE:/);
});

test('rejects malformed contracts instead of silently discarding fields', () => {
  assert.ok(rules({ ...base, inferences: {} }).includes('inference-shape'));
  assert.ok(rules({ ...base, inferences: [cue(), cue()] }).includes('inference-count'));
  assert.ok(rules(withCue(cue('unknown'))).includes('inference-id'));
  assert.ok(rules(withCue({ ...cue(), evidence: '' })).includes('inference-proof'));
  assert.ok(rules(withCue({ ...cue(), consequence: '' })).includes('inference-proof'));
  assert.ok(rules(withCue({ ...cue(), unrecognized: true })).includes('inference-field'));
  assert.ok(rules(withCue(cue('aged-wait', ['generic-person']))).includes('inference-participants'));
  assert.ok(rules(withCue(cue(), { cast: [] })).includes('inference-cast'));
  assert.ok(rules(withCue(cue('aged-wait', ['ness', 'ness']))).includes('inference-participants'));
});

test('carrier requires its own counted body and cannot replace a traversal owner', () => {
  assert.ok(rules(withCue(cue('cache-carrier'))).includes('inference-animal'));
  assert.ok(rules(withCue(cue('aged-wait', ['ness', CARRIER_DOG]))).includes('inference-animal'));
  const carrier = withCue(cue('cache-carrier', ['ness', CARRIER_DOG]));
  assert.deepEqual(rules(carrier), []);
  assert.equal(inferenceCharacterCount(withCue(cue('cache-carrier', ['ness', CARRIER_DOG, CARRIER_DOG]))), 1);
  const crowded = { ...carrier, support: [{ owner: 'badger' }, { owner: 'buffer' }], notes: 'fired-rule overflow allowed' };
  assert.ok(rules(crowded).includes('inference-density'));
});

test('all approved inference contracts enforce their minimum participants', () => {
  assert.deepEqual(Object.keys(INFERENCE_HUMAN_LIMITS).sort(), registry.map((entry) => entry.id).sort());
  for (const { id } of registry) {
    const humans = ['ness', 'tya', 'bruno'].slice(0, INFERENCE_HUMAN_LIMITS[id].minimum);
    const participants = id === 'cache-carrier' ? [...humans, CARRIER_DOG] : humans;
    assert.deepEqual(rules(withCue(cue(id, participants), { cast: humans })), [], id);
    if (humans.length > 1) {
      assert.ok(rules(withCue(cue(id, humans.slice(1)), { cast: humans })).includes('inference-participants'), id);
    }
  }
  const fourHumans = ['ness', 'tya', 'bruno', 'leo'];
  assert.ok(rules(withCue(cue('exclusive-access', fourHumans), { cast: fourHumans })).includes('inference-participants'));
});

test('a future registry entry cannot bypass missing participant rules', () => {
  const findings = validateRoomInferences(withCue(cue('future-inference')), [{ id: 'future-inference' }]);
  assert.ok(findings.some((finding) => finding.rule === 'inference-participants' && /limits are missing/.test(finding.detail)));
});

test('the photograph costs an element and never ages minions', () => {
  assert.ok(rules(withCue(cue(), { support: [{ owner: 'badger' }], trap: 'wrong turn' })).includes('inference-elements'));
  assert.ok(rules(withCue(cue(), { anchor: { beacon: 'minions', performer: 'ness' } })).includes('inference-collision'));
  assert.ok(rules(withCue(cue('shared-result'))).includes('inference-participants'));
});

test('separate DATA groups each consume the inference room density budget', () => {
  const threeHumans = withCue(cue('pigeonhole-overflow', ['ness', 'tya', 'bruno']), {
    cast: ['ness', 'tya', 'bruno'],
    data: [{ group: 'two exclusive chairs' }],
  });
  assert.deepEqual(rules(threeHumans), []);
  const crowded = { ...threeHumans, data: [...threeHumans.data, { group: 'a separate request tray' }] };
  assert.ok(rules(crowded).includes('inference-elements'));
  assert.throws(() => buildInferenceBlock(crowded, registry, () => ''), /at least 8 elements.*2 DATA group/);
});

test('co-anchor bodies are counted individually while Mr. Null is element-only', () => {
  const twoOwners = withCue(cue('shared-handle', ['ness', 'tya']), {
    anchor: { pair: [{ owner: 'buffer' }, { owner: 'buffer' }] }, cast: ['ness', 'tya'],
  });
  assert.ok(rules(twoOwners).includes('inference-density'));
  const marker = withCue(cue('cache-carrier', ['ness', CARRIER_DOG]), {
    support: [{ owner: 'badger' }], null_marker: 'through the invalid doorway',
  });
  assert.ok(!rules(marker).includes('inference-density'));
  assert.ok(rules(marker).includes('inference-elements'));
  const pairedHumans = withCue(cue('shared-handle', ['ness', 'tya']), {
    anchor: { pair: [{ performer: 'ness' }, { performer: 'tya' }] }, cast: ['ness', 'tya'],
  });
  const result = buildInferenceBlock(pairedHumans, [{ id: 'shared-handle', guard: 'One object, never copies.' }], () => { throw new Error('already-rendered co-anchor look duplicated'); });
  assert.equal(result.extraBodies, 0);
});

test('assembles the complete visual proof in room order and links its isolated asset', () => {
  const spec = withCue(cue());
  const result = assemblePrompt(spec, {});
  assert.ok(result.text.indexOf('[DATA]') < result.text.indexOf('[INFERENCE:aged-wait]'));
  assert.ok(result.text.indexOf('[INFERENCE:aged-wait]') < result.text.indexOf('[ODDITY]'));
  assert.ok(result.text.includes(registry.find((rule) => rule.id === 'aged-wait').guard));
  assert.ok(!result.text.includes(registry.find((rule) => rule.id === 'aged-wait').prompt));
  assert.match(promptMd(spec, {}), /memory-language\/inference-cues\/aged-wait\/prompt\.md/);
  assert.throws(() => assemblePrompt(withCue({ ...cue(), evidence: 'visible '.repeat(81) }), {}), /cap 80/);
});

test('new inference participants keep a canonical look within the same block', () => {
  const minimalRegistry = [{ id: 'shared-handle', guard: 'One shared object, never copies.' }];
  const spec = withCue({ id: 'shared-handle', participants: ['ness', 'tya'], evidence: 'Two grips twist one soft object.', consequence: 'Both observe its change.' }, { cast: ['ness', 'tya'] });
  const result = buildInferenceBlock(spec, minimalRegistry, (human) => `${human} canonical look.`);
  assert.match(result.text, /tya canonical look\. Mouth closed, head and torso turned toward the working object/);
  assert.doesNotMatch(result.text, /ness canonical look/);
  assert.equal(result.extraBodies, 1);
});

test('the optional cue is rejected when the complete proof cannot fit the room', () => {
  const spec = withCue(cue(), { settingLine: 'furniture '.repeat(500) });
  assert.throws(() => assemblePrompt(spec, {}), /remove the optional cue/);
});

test('asset briefs isolate 4:3 study cards from context-specific 16:9 room fragments', () => {
  for (const rule of registry) {
    const brief = readFileSync(join(ROOT, rule.promptPath), 'utf8');
    const reference = brief.split('## RENDER PROMPT — reference sheet')[1].split('## RENDER PROMPT — in-situ plate')[0];
    const fragment = brief.split('## RENDER PROMPT — in-situ plate')[1].split('## Retrieval check')[0];
    assert.match(reference, /4:3/);
    assert.doesNotMatch(reference, /16:9/);
    assert.ok(!fragment.includes(rule.prompt), rule.id);
    assert.ok(fragment.includes(rule.guard), rule.id);
    if (rule.id === 'lazy-work') {
      assert.deepEqual(new Set(rule.characterReferences), new Set([
        'memory-language/characters/tya/sheet.png',
        'memory-language/characters/ben/sheet.png',
      ]));
    }
  }
});
