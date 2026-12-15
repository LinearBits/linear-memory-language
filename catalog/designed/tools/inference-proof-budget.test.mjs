import assert from 'node:assert/strict';
import test from 'node:test';
import { buildInferenceBlock, CARRIER_DOG } from './inference-cues.mjs';
import { HUMAN_IDS, characterPaste, loadAssetIndex, loadGrammar } from './lib.mjs';

const grammar = loadGrammar();
const registry = loadAssetIndex().inferenceCues;
const cases = [
  ['aged-wait', ['ness'],
    'Silver-haired Ness waits beside an unfinished horse and an unframed photo of younger Ness with the same pose and unfinished horse.',
    'The same worker and unchanged task show a long elapsed interval.'],
  ['cache-carrier', ['ness', CARRIER_DOG],
    'Ness holds an empty scalloped mold matching a finished piece on the dog\'s tray; fresh clay and shaping tool remain untouched.',
    'Reuse this completed answer instead of repeating the work.'],
  ['shared-result', ['tya', 'ben'],
    'Tya and Ben offer identical molds toward one half-shaped piece under one press; the neighboring work position is bare.',
    'Both matching requests wait for one in-progress result.'],
  ['lazy-work', ['tya', 'ben'],
    'Tya hands Ben a star mold, starting the first press into one smooth lump; every unrequested lump stays untouched.',
    'Demand starts only the requested work.'],
  ['shared-handle', ['tya', 'ben'],
    'Tya pulls one handle of an unbroken clay ring; the stretch reaches Ben\'s other handle through the same continuous material.',
    'Both references observe changes to one shared object.'],
  ['undo-checkpoint', ['ness'],
    'Ness reseats the same dented bent star in its unchanged scalloped mold; one side regains the earlier contour while another remains bent.',
    'The retained prior shape lets this trial change be undone.'],
  ['stale-answer', ['ness'],
    'Ness\'s saved star fits the removed inner collar exactly but leaves a broad gap in the newly expanded mold.',
    'The previously valid answer no longer satisfies the changed request.'],
  ['circular-wait', ['ness', 'bruno'],
    'Ness grips the only mallet but needs shears for her cloth; Bruno grips those shears but needs her mallet for his peg. Both reach without releasing.',
    'Each holds what the other needs, so neither task advances.'],
  ['producer-backpressure', ['tya', 'bruno'],
    'All three rack slots remain occupied; Tya holds the next parcel outside while Bruno pulls a parcel that has not yet cleared its slot.',
    'The producer must wait until consumption frees capacity.'],
  ['idempotent-press', ['bruno'],
    'Bruno presses the same stamp into an already-complete hardened star impression; its shoulders rest flush and no new mark appears.',
    'Repeating the same operation preserves the completed result.'],
  ['independent-copy', ['tya'],
    'Tya stretches one clay star while a separate matching star remains intact across a wide air gap.',
    'Changing one object does not change its independent copy.'],
  ['consumed-token', ['ness'],
    'Ness holds matching spent tab halves beside an already-delivered prize; neither half spans both catches of the whole-tab slot.',
    'The redeemed permission cannot authorize another use.'],
  ['pigeonhole-overflow', ['ness', 'bruno', 'tya'],
    'Ness and Bruno fully occupy two single-person chairs; Tya hovers between them with no third chair or spare seat width.',
    'Three people cannot each occupy a different one of two seats.'],
  ['signature-collision', ['leo'],
    'Leo opens two identical wrappers with matching scallop seals; one reveals a banana and the other a dumbbell.',
    'Equal signatures do not prove the underlying keys equal.'],
  ['local-recompute', ['ness'],
    'Ness places one fresh muffin into the burnt muffin\'s exact empty recess while all good neighboring muffins remain untouched.',
    'Recompute the affected result while preserving proven unaffected results.'],
  ['dangling-handle', ['h'],
    'H raises a detached suitcase handle; its broken stubs match the collapsed case that remains on the floor.',
    'The reference survives without its live usable target.'],
  ['saturated-bound', ['bruno'],
    'Bruno pushes harder while both plate edges already rest flush on solid spacers above the dough.',
    'Further input leaves the output fixed at its bound.'],
  ['partial-batch', ['tya'],
    'Tya packs three cupcakes into two identical two-well boxes: two in the first, one in the second beside an empty well.',
    'The nonempty remainder requires one more box.'],
  ['overlap-correction', ['leo'],
    'Leo lifts corners of two offset translucent rectangles; crossing edges expose a double-layer center and separate single-layer ends.',
    'The shared region enters both totals, so subtract it once.'],
  ['conserved-transfer', ['tya'],
    'Tya presses one scalloped clay piece onto a receiver\'s belly; the donor has its exactly matching cavity and no extra material appears.',
    'The same amount lost and gained preserves their combined total.'],
  ['all-results-join', ['ness'],
    'Ness holds bread and fruit in two tray recesses; the third remains empty while its soup bowl is still being filled.',
    'The combined result waits for every distinct required task.'],
  ['exclusive-access', ['ness', 'bruno'],
    'Ness freely works inside the bolted single-workbench booth; Bruno waits outside with unfinished clay and holds nothing she needs.',
    'The waiting worker needs the current holder to release access.'],
  ['order-matters', ['tya'],
    'Tya compares matching cupcakes: icing coats one already-inserted candle; the other clean candle pierces a fresh break in set icing.',
    'Reversing the same operations changes the result.'],
  ['fallback-tool', ['leo'],
    'Leo stirs the same batter with a fork while the broken whisk\'s detached wire head and useless handle lie unused beside it.',
    'A working alternative continues the task after primary failure.'],
  ['deadline-stop', ['bruno'],
    'An emptied fixed sand reservoir sits above a full independent cup; its lever stops Bruno\'s press above a half-shaped star.',
    'The expired deadline stops work before completion.'],
  ['propagation-lag', ['ness', 'tya'],
    'Ness uses a new star insert beside its removed old circle; Tya still uses a circle while a matching star travels between their stations.',
    'The farther replica stays old until the update arrives.'],
];

test('proof examples cover every enabled inference and every visual guard remains compact', () => {
  assert.deepEqual(cases.map(([id]) => id).sort(), registry.map(({ id }) => id).sort());
  for (const rule of registry) {
    assert.ok(rule.guard.trim().split(/\s+/).length <= 25, `${rule.id}: visual guard exceeds 25 words`);
    assert.match(rule.when, /Authoring limits:/, `${rule.id}: detailed authoring limits must remain available`);
  }
});

for (const [id, participants, evidence, consequence] of cases) {
  test(`${id} retains meaningful complete evidence within the 80-word room block`, () => {
    const humans = participants.filter((participant) => HUMAN_IDS.has(participant));
    const spec = {
      id: `proof-budget-${id}`,
      anchor: { performer: humans[0] },
      support: humans.slice(1).map((performer) => ({ performer })),
      cast: humans,
      inferences: [{ id, participants, evidence, consequence }],
    };
    const rendered = buildInferenceBlock(spec, registry, (human) => characterPaste(grammar, human));
    const rule = registry.find((entry) => entry.id === id);
    assert.ok(rendered.text.includes(evidence));
    assert.ok(rendered.text.includes(consequence));
    assert.ok(rendered.text.includes(rule.guard));
    assert.ok(rendered.text.trim().split(/\s+/).length <= 80);
    assert.equal(rendered.extraBodies, participants.includes(CARRIER_DOG) ? 1 : 0);
  });
}
