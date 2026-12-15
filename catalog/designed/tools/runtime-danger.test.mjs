import assert from 'node:assert/strict';
import test from 'node:test';
import { assemblePrompt, promptMd } from './assemble-rooms.mjs';
import { loadGrammar } from './lib.mjs';
import { resolveRuntimeDanger, usesRuntimeDanger } from './runtime-danger.mjs';

const grammar = loadGrammar();
const base = {
  id: 'current-runtime-fixture', grammar: 'v2.5', setting: 'pantry-run', kit: 'magnifying-glass',
  anchor: { beacon: 'magnifying-glass', performer: 'ness', action: 'inspects the task', face: 'calm focus' },
  cast: ['ness'], data: 'one unfinished task', oddity: 'the task is impossibly stubborn',
  tone: { register: 'steady craft' }, danger: { complexity: 'O(n)' },
};
const withRuntime = (complexity, extra = {}) => ({ ...base, danger: { complexity, ...extra } });

test('current rooms use neutral difficulty stripes and an environmental runtime', () => {
  for (const [difficulty, stripes] of [['Easy', 1], ['Medium', 2], ['Hard', 3]]) {
    const rendered = assemblePrompt(base, { difficulty });
    assert.match(rendered.text, new RegExp(`\\[RUG\\] undyed neutral wool rug with ${stripes} border stripe`));
    assert.match(rendered.text, /\[DANGER\].*green moss/);
    assert.doesNotMatch(rendered.text, /\[CLIMB\]|small landscape picture/);
    assert.deepEqual(rendered.dropped, []);
  }
  assert.match(promptMd(base, {}), /grammar v2\.5/);
});

test('historical sources remain explicitly historical until a room is revised', () => {
  const historical = { ...base, grammar: undefined, danger: undefined, climb: { complexity: 'O(n)' } };
  assert.equal(usesRuntimeDanger(historical, grammar.version), false);
  assert.match(promptMd(historical, {}), /grammar legacy; historical channels/);
  assert.throws(() => assemblePrompt({ ...historical, grammar: 'v2.5' }, {}), /requires danger.complexity/);
  assert.equal(usesRuntimeDanger({ ...historical, inferences: [{ id: 'stale-answer' }] }, grammar.version), true);
  assert.throws(() => usesRuntimeDanger({ ...historical, grammar: 'v2.3', inferences: [{ id: 'stale-answer' }] }, grammar.version), /requires grammar v2.5/);
  assert.throws(() => usesRuntimeDanger({ ...base, grammar: 'v2.3' }, grammar.version), /requires grammar v2.4/);
  assert.throws(() => usesRuntimeDanger({ ...base, grammar: 'v2.5junk' }, grammar.version), /invalid room grammar/);
  assert.throws(() => usesRuntimeDanger({ ...base, grammar: 'legacy' }, grammar.version), /cannot use a legacy/);
});

test('an explicit null beacon keeps a pure sort anchored on its modifier', () => {
  const sorting = {
    ...base,
    id: 'pure-sort-fixture',
    grammar: undefined,
    danger: undefined,
    climb: { complexity: 'O(n²)' },
    kit: 'height-lineup',
    anchor: { beacon: null, performer: 'ness', action: 'scans for the minimum', face: 'focused' },
    modifiers: [{ name: 'sorting', where: 'a grounded sorted lineup' }],
  };
  const rendered = assemblePrompt(sorting, { difficulty: 'Easy' }).text;
  assert.match(rendered, /\[MODIFIER-ANCHOR:sorting performed by NESS\]/);
  assert.doesNotMatch(rendered, /\[BEACON:height-lineup/);
  assert.match(promptMd(sorting, { difficulty: 'Easy' }), /- Anchor: the sorting modifier/);
  const implicitBeacon = { ...sorting, anchor: { performer: 'ness', action: 'scans', face: 'focused' } };
  assert.match(assemblePrompt(implicitBeacon, { difficulty: 'Easy' }).text, /\[BEACON:height-lineup performed by NESS\]/);
});

test('runtime mapping preserves input measures, output factors and bound qualifications', () => {
  for (const exact of ['O(V+E)', 'O(rows × cols)']) {
    assert.equal(resolveRuntimeDanger(withRuntime(exact), grammar).family, 'O(n)');
  }
  const exponential = resolveRuntimeDanger(withRuntime('O(n × 2ⁿ)'), grammar);
  assert.equal(exponential.family, 'O(2ⁿ)');
  assert.equal(exponential.exact, 'O(n × 2ⁿ)');
  assert.throws(() => resolveRuntimeDanger(withRuntime('O(n³)'), grammar), /reviewed danger.family/);
  assert.throws(() => resolveRuntimeDanger(withRuntime('O(n)', { family: 'O(n²)' }), grammar), /contradicts/);
  assert.throws(() => resolveRuntimeDanger(withRuntime('O(n)', { bound: 'expected' }), grammar), /assumptions/);
  assert.throws(() => resolveRuntimeDanger(withRuntime('O(n)', { bound: 'average' }), grammar), /danger.bound/);
  const expected = withRuntime('O(n)', { bound: 'expected', assumptions: 'ordinary hash table under uniform hashing' });
  assert.match(promptMd(expected, {}), /O\(n\) \(expected\)/);
  const reviewed = { ...withRuntime('O(a × c)', { family: 'O(n²)' }), notes: 'a and c are independent nested ranges; orange denotes repeated effort, not a common n.' };
  assert.equal(resolveRuntimeDanger(reviewed, grammar).exact, 'O(a × c)');
});

test('current prompt compression never drops required witnesses or implementation evidence', () => {
  const witness = { human: 'tya', doing: 'recoils from the stubborn task', face: 'surprise' };
  const valid = assemblePrompt({ ...base, witness, cast: ['ness', 'tya'] }, {});
  assert.match(valid.text, /\[WITNESS:TYA\]/);
  assert.throws(() => assemblePrompt({ ...base, witness, cast: ['ness', 'tya'], settingLine: 'furniture '.repeat(500) }, {}), /required room evidence exceeds/);
});

test('current prompts preserve structured data groups and positional null-marker evidence', () => {
  const rendered = assemblePrompt({
    ...base,
    data: [{ group: 'three numbered tiles 2, 7 and 11' }, { group: 'a target tile showing 9' }],
    null_marker: { doorway: 'diagonal', from: 'the rejected candidate tile' },
  }, {});
  assert.match(rendered.text, /\[DATA\] three numbered tiles 2, 7 and 11; a target tile showing 9/);
  assert.match(rendered.text, /\[NULL\].*open diagonal doorway, on the attack line from the rejected candidate tile/);
  assert.doesNotMatch(rendered.text, /\[object Object\]/);
  assert.equal(rendered.budget, 340);
  for (const data of [[], [{ group: '' }], [{ group: { hidden: 'input' } }], [{ group: 'tiles', omitted: 'another required value' }]]) {
    assert.throws(() => assemblePrompt({ ...base, data }, {}), /data|group/);
  }
  assert.throws(() => assemblePrompt({ ...base, null_marker: { doorway: 'diagonal' } }, {}), /null_marker/);
});

test('current tone keeps named state expressions instead of imposing calm on every participant', () => {
  const room = {
    ...base,
    anchor: { ...base.anchor, face: 'sad return: head down, lips flat, shoulders dropped, empty hands' },
    support: [{ owner: 'badger', doing: 'works on the branch', face: 'jaw set, mouth closed, eyes narrowed' }],
    witness: { human: 'tya', doing: 'recoils from the oddity', face: 'eyes round, mouth open, shoulders raised' },
    cast: ['ness', 'tya'],
  };
  const text = assemblePrompt(room, {}).text;
  const tone = text.split('\n').find((line) => line.startsWith('[TONE]'));
  assert.match(tone, /Only TYA reacts/);
  assert.match(tone, /NESS: lips flat/);
  assert.match(tone, /BADGER: mouth closed, eyes narrowed/);
  assert.match(tone, /TYA: eyes round, mouth open/);
  assert.doesNotMatch(tone, /calm working expression/);
  assert.match(text, /head down, lips flat, shoulders dropped, empty hands/);
  const noWitness = assemblePrompt({ ...room, witness: undefined, cast: ['ness'] }, {}).text;
  assert.match(noWitness, /Preserve each authored expression: BADGER: mouth closed, eyes narrowed; NESS: lips flat/);
});

test('current budgets count live coanchors and support humans, not null markers or furniture', () => {
  const pair = {
    ...base,
    anchor: { beacon: 'two-walkers', performer: ['ness', 'tya'], action: 'walk on one ring', face: 'mouths closed' },
    cast: ['ness', 'tya'],
  };
  assert.equal(assemblePrompt(pair, {}).budget, 415);
  assert.equal(assemblePrompt({ ...base, cast: ['ness', 'tya', 'bruno'] }, {}).budget, 340);
  const supported = {
    ...base,
    support: [{ beacon: 'two-walkers', performer: ['leo', 'bruno'], doing: 'walk on one ring', face: 'mouths closed' }],
    cast: ['ness', 'leo', 'bruno'],
  };
  assert.equal(assemblePrompt(supported, {}).budget, 490);
  const furniture = assemblePrompt({ ...base, support: [{ beacon: 'two-windows', performer: 'none' }] }, {});
  assert.equal(furniture.budget, 340);
  assert.doesNotMatch(furniture.text, /CAST:NONE|performed by NONE/);
});

test('current owner pairs render both bodies, faces and shared action', () => {
  const paired = {
    ...base, kit: 'buffer', cast: [],
    anchor: {
      pair: [{ owner: 'buffer', performer: 'none' }, { owner: 'buffer', performer: 'none' }],
      action: 'hold matching tiles at opposite ends',
      faces: ['eyes half closed, tiny smile', 'eyes relaxed, mouth closed'],
    },
  };
  const rendered = assemblePrompt(paired, {});
  assert.equal(rendered.budget, 415);
  assert.equal((rendered.text.match(/\[OWNER:BUFFER\]/g) ?? []).length, 2);
  assert.equal((rendered.text.match(/hold matching tiles at opposite ends/g) ?? []).length, 2);
  assert.match(rendered.text, /BUFFER 1: eyes half closed, tiny smile; BUFFER 2: eyes relaxed, mouth closed/);
  assert.equal((promptMd(paired, {}).match(/- Anchor owner:/g) ?? []).length, 2);
});

test('an inference-only human keeps its authored expression and consumes one body allowance', () => {
  const room = {
    ...base,
    cast: ['ness', 'bruno'],
    inferences: [{
      id: 'lazy-work', participants: ['ness', 'bruno'],
      evidence: 'Ness hands Bruno a mold above untouched clay.',
      consequence: 'Demand starts work.',
    }],
  };
  const rendered = assemblePrompt(room, {});
  assert.equal(rendered.budget, 415);
  assert.match(rendered.text, /\[INFERENCE:lazy-work\].*Bruno/);
  assert.match(rendered.text, /NESS: calm focus; BRUNO: Mouth closed/);
});

test('historical tone and body-budget behavior remain unchanged', () => {
  const historical = {
    ...base, grammar: 'v2.3', danger: undefined,
    witness: { human: 'tya', doing: 'recoils', face: 'surprise' },
    null_marker: 'in a diagonal doorway',
  };
  const rendered = assemblePrompt(historical, {});
  assert.equal(rendered.budget, 490);
  assert.match(rendered.text, /every other character holds their calm working expression/);
  assert.match(rendered.text, /\[CLIMB\]/);
});
