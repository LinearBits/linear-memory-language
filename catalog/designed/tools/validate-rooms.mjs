#!/usr/bin/env node
// Structural checks over problems/rooms.json against the grammar's hard rules.
//   node tools/validate-rooms.mjs            # report
//   node tools/validate-rooms.mjs --json     # machine-readable findings
//   node tools/validate-rooms.mjs --strict   # fail on every finding
// Held-back revisions in problems/pending-room-revisions.json are checked too, labelled "(pending)".
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  PATHS,
  loadAssetIndex,
  loadProblems,
  loadRooms,
  loadPendingRoomRevisions,
  loadGrammar,
  characterPaste,
  OWNER_IDS,
  HUMAN_IDS,
  climbKey,
  performers,
  anchorKind,
} from './lib.mjs';
import { buildInferenceBlock, inferenceCharacterCount, inferenceParticipants, validateRoomInferences } from './inference-cues.mjs';
import { resolveRuntimeDanger, usesRuntimeDanger } from './runtime-danger.mjs';
import { sceneTextures } from './scene-textures.mjs';
import { extraDimensionBodies, validateDimensionClones } from './array-dimensions.mjs';

const index = loadAssetIndex();
const problems = loadProblems();
const rooms = loadRooms();
const pendingRooms = Object.entries(loadPendingRoomRevisions().rooms ?? {});
const grammar = loadGrammar();
const settings = new Set(index.settings.map((s) => s.id));
const beacons = new Set(index.beacons.map((b) => b.id));
const beaconsById = new Map(index.beacons.map((b) => [b.id, b]));
const props = new Set(index.props.map((p) => p.id));
const byId = new Map(problems.map((p) => [p.id, p]));
const TONES = new Set(['steady craft', 'quiet suspense', 'warm triumph', 'comic chaos', 'hushed wonder']);
const STATE_BEACONS = new Set(['sad-return', 'minion-basket', 'too-hot-too-cold', 'split-staircase', 'null-doorway', 'taller-arrival', 'shorter-arrival', 'barrier', 'greedy-grab', 'big-head', 'rolled-sheet']);

const findings = [];
const flag = (id, severity, rule, detail) => findings.push({ id, severity, rule, detail });
const seen = new Set();

const publishedById = new Map(rooms.map((spec) => [spec.id, spec]));
const entries = [
  ...rooms.map((spec) => ({ spec, label: spec.id, pending: null })),
  ...pendingRooms.map(([id, pending]) => ({ spec: pending.spec ?? {}, label: `${id} (pending)`, pending: { id, ...pending } })),
];
for (const { spec, label, pending } of entries) {
  const p = byId.get(spec.id);
  if (!p) { flag(label, 'blocker', 'unknown-problem', 'id not in problems.json'); continue; }
  if (pending) {
    const published = publishedById.get(pending.id);
    if (spec.id !== pending.id || !published) flag(label, 'blocker', 'pending-room', 'a pending revision must revise a published room under its own id');
    const promptPath = pending.roomPrompt?.path ? join(PATHS.problemsDir, '..', pending.roomPrompt.path) : null;
    if (!promptPath || !pending.roomPrompt.path.startsWith(`problems/${published?.setting}/${published?.kit}/${spec.id}/variants/`) || !existsSync(promptPath)) {
      flag(label, 'blocker', 'pending-prompt', 'the revised room prompt must sit in the published room variants');
    } else if (createHash('sha256').update(readFileSync(promptPath)).digest('hex') !== pending.roomPrompt.sha256) {
      flag(label, 'blocker', 'pending-prompt', 'the revised room prompt changed after review');
    }
  } else {
    if (seen.has(spec.id)) flag(label, 'blocker', 'duplicate', 'spec listed twice');
    seen.add(spec.id);
  }
  if (!settings.has(spec.setting)) flag(label, 'blocker', 'setting-id', `unknown setting "${spec.setting}"`);
  const a = spec.anchor ?? {};
  const kind = anchorKind(a);
  const anchorHumans = performers(a.performer);
  if (kind === 'none') flag(label, 'blocker', 'anchor-missing', 'anchor names no owner, beacon or performer');
  if (a.owner && !OWNER_IDS.has(a.owner)) flag(label, 'blocker', 'anchor-owner', `"${a.owner}" is not an owner (only badger/gigabyte/buffer may anchor as owners; Mr. Null is a marker)`);
  if (a.beacon && !beacons.has(a.beacon)) flag(label, 'blocker', 'anchor-beacon', `unknown beacon "${a.beacon}"`);
  for (const h of anchorHumans) if (!HUMAN_IDS.has(h)) flag(label, 'blocker', 'performer', `performer "${h}" is not a free human`);
  if (anchorHumans.length > 2) flag(label, 'blocker', 'co-anchor', `${anchorHumans.length} performers — a co-anchor is at most a pair (§4)`);
  if (a.owner && anchorHumans.length) flag(label, 'major', 'owner-performer', 'an owner anchor has no human performer');
  if (a.beacon === 'null-doorway') flag(label, 'blocker', 'null-anchor', 'null-doorway is a marker, never the anchor (§3.5)');
  // A modifier anchors only when it IS the whole solution (§3.3) — the notes must say so.
  if (kind === 'modifier' && !/pure[- ]sort|whole solution|modifier anchors|zero owner or beacon/i.test(spec.notes ?? ''))
    flag(label, 'major', 'modifier-anchor', 'anchor is a modifier but the notes do not justify it (a modifier anchors only when it is the whole solution)');
  const anchorId = a.owner || a.beacon;
  const anchorAssetId = a.beacon ? beaconsById.get(a.beacon)?.assetId : null;
  const rolledSheetBigHeadKit = a.beacon === 'rolled-sheet' && spec.kit === 'big-head';
  if (anchorId && spec.kit && spec.kit !== anchorId && spec.kit !== anchorAssetId && !rolledSheetBigHeadKit)
    flag(label, 'minor', 'kit', `kit "${spec.kit}" differs from the anchor id "${anchorId}"`);
  // A modifier-anchored room is kitted by whatever carries the modifier: the data cue (a
  // beacon) or the implementation prop that stages it.
  if (!anchorId && spec.kit && !beacons.has(spec.kit) && !props.has(spec.kit))
    flag(label, 'minor', 'kit', `kit "${spec.kit}" is neither a beacon nor a prop id`);

  const supports = spec.support ?? [];
  for (const s of supports) {
    if (s.owner && !OWNER_IDS.has(s.owner)) flag(label, 'blocker', 'support-owner', `"${s.owner}" is not an owner`);
    if (s.beacon && !beacons.has(s.beacon)) flag(label, 'blocker', 'support-beacon', `unknown beacon "${s.beacon}"`);
    if (s.performer && !HUMAN_IDS.has(s.performer)) flag(label, 'blocker', 'support-performer', `"${s.performer}" is not a free human`);
  }
  for (const c of spec.cast ?? []) if (!HUMAN_IDS.has(c)) flag(label, 'blocker', 'cast', `"${c}" is not a free human`);
  for (const h of anchorHumans) if (!(spec.cast ?? []).includes(h)) flag(label, 'minor', 'cast-missing', `performer "${h}" is not listed in cast`);
  for (const detail of validateDimensionClones(spec, p, grammar.version)) flag(label, 'blocker', 'array-dimensions', detail);
  if (spec.dimensionClones && (!HUMAN_IDS.has(spec.dimensionClones.human) || !(spec.cast ?? []).includes(spec.dimensionClones.human))) {
    flag(label, 'blocker', 'dimension-human', 'dimension copies must clone a human already listed in cast');
  }
  if (spec.witness?.human && !HUMAN_IDS.has(spec.witness.human)) flag(label, 'blocker', 'witness', `"${spec.witness.human}" is not a free human`);
  for (const pr of spec.props ?? []) if (!props.has(pr.id)) flag(label, 'major', 'prop-id', `unknown prop "${pr.id}"`);
  const inferenceFindings = validateRoomInferences(spec, index.inferenceCues);
  for (const finding of inferenceFindings) flag(label, 'blocker', finding.rule, finding.detail);
  if (!inferenceFindings.length && spec.inferences?.length) {
    try { buildInferenceBlock(spec, index.inferenceCues, (key) => characterPaste(grammar, key)); }
    catch (error) { flag(label, 'blocker', 'inference-render-contract', error.message); }
  }
  try {
    if (usesRuntimeDanger(spec, grammar.version)) resolveRuntimeDanger(spec, grammar);
  } catch (error) {
    flag(label, 'blocker', 'runtime-danger', error.message);
  }
  try { sceneTextures(spec, grammar.version); }
  catch (error) { flag(label, 'blocker', 'scene-texture', error.message); }

  // Owner rules: technique in the solution ⇒ owner in the scene.
  const tags = new Set((p.tags ?? []).map((t) => t.toLowerCase()));
  const text = `${p.pattern ?? ''} ${p.summary ?? ''} ${p.brief?.recipe ?? ''}`.toLowerCase();
  const present = new Set([a.owner, ...supports.map((s) => s.owner)].filter(Boolean));
  // Owner rules read the REFERENCE SOLUTION, never the tag alone (§10 encoder input 1).
  // Badger owns DFS as a WALK OF A STRUCTURE (cells, edges, children); backtracking over a
  // pure choice space (N-Queens, subsets, restore-IP, memoised index recursion) is the
  // sad-return / big-head family — the grammar's own §11 N-Queens room carries no Badger.
  const code = `${p.pythonSolution ?? ''}\n${p.referenceSolution?.text ?? ''}`.toLowerCase();
  const hasCode = code.trim().length > 20;
  const walksAStructure = ['graph', 'grid', 'matrix', 'tree', 'binary-tree', 'maze', 'trie'].some((t) => tags.has(t));
  const placesNotWalks = /plac(e|es|ing|ement)|choose.*unchoose|unchoose|permutation|subset|combination|parenthes|partition the string/.test(text);

  // From the code: a frontier drained over a STRUCTURE is BFS — a deque used as the problem's
  // own data structure (a moving average, a max-queue) is not. Recursion or an explicit stack
  // over neighbours is DFS — a bare `.pop()` is not.
  const structureCode = /adj|neighbou?r|\bgraph\b|\bgrid\b|\.left|\.right|children|\brow\b.*\bcol\b|directions/.test(code);
  const codeBfs = /(popleft\(|\bqueue\.shift\(|deque\()/.test(code) && (structureCode || walksAStructure) && /visit|seen|level|dist|frontier|adj|neighbou?r/.test(code);
  const codeDfs = /\bdfs\b|def visit\b|def explore\b|def walk\b|stack\s*=\s*\[|stack\s*:=/.test(code);
  // A recursion whose arguments are indices into strings/arrays walks a choice space, not a structure.
  const codeStructureWalk = codeDfs && structureCode;

  const usesDfs = hasCode
    ? codeStructureWalk && !placesNotWalks
    : (tags.has('dfs') || (tags.has('backtracking') && walksAStructure)) && !placesNotWalks;
  const usesBfs = hasCode ? codeBfs : tags.has('bfs') || /\bbfs\b|breadth-first|level[- ]order/.test(text);
  const isString = tags.has('string') || tags.has('strings');
  // A problem tagged both dfs and bfs is solved by ONE of them: either owner satisfies the rule.
  const eitherTraversal = !hasCode && tags.has('dfs') && tags.has('bfs');
  const hasTraversalOwner = present.has('badger') || present.has('gigabyte');

  if (usesDfs && !present.has('badger') && !(eitherTraversal && hasTraversalOwner))
    flag(label, 'major', 'owner-badger', 'the reference solution walks a structure depth-first but Badger is not in the scene (owner rule, §3.1)');
  if (usesBfs && !present.has('gigabyte') && !(eitherTraversal && hasTraversalOwner))
    flag(label, 'major', 'owner-gigabyte', 'the reference solution drains a frontier queue but Gigabyte is not in the scene (owner rule, §3.1)');
  if (isString && !present.has('buffer'))
    flag(label, 'major', 'owner-buffer', 'string problem but Buffer is not in the scene (owner rule, §3.1: essential in every string problem)');

  // Density: characters ≤ 3 (4 only with fired-rule overflow noted).
  const humans = new Set([
    ...anchorHumans,
    ...supports.flatMap((s) => performers(s.performer)),
    spec.witness?.human,
    ...(spec.cast ?? []),
    ...inferenceParticipants(spec).filter((participant) => HUMAN_IDS.has(participant)),
  ].filter(Boolean));
  const characters = humans.size + present.size + inferenceCharacterCount(spec) + extraDimensionBodies(spec);
  const dimensionAllowance = spec.dimensionClones?.rank === 3 ? 4 : 3;
  if (characters > dimensionAllowance + 1) flag(label, 'blocker', 'density-characters', `${characters} characters in frame (cap ${dimensionAllowance}, overflow ${dimensionAllowance + 1})`);
  else if (characters > dimensionAllowance && !/overflow|fired/i.test(spec.notes ?? '')) flag(label, 'major', 'density-overflow', `${characters} characters without an overflow note`);

  // Scored
  const reg = String(spec.tone?.register ?? '').toLowerCase();
  if (!TONES.has(reg)) flag(label, 'major', 'tone', `register "${spec.tone?.register}" is not one of the five`);
  if (!spec.oddity) flag(label, 'blocker', 'oddity', 'no oddity');
  if (!spec.turn || spec.turn.split(/\s+/).length > 7) flag(label, 'minor', 'turn', 'turn should be about five words');
  if (!spec.probe?.room || !spec.probe?.who || !spec.probe?.impossible || !spec.probe?.means) flag(label, 'major', 'probe', 'probe needs all four answers');
  // §7a: the climb is the WORST case of the reference solution — "not average, not amortized".
  // A catalog figure qualified "average"/"amortized" is therefore not the authority, and a spec
  // that names the worst case is right to differ.
  const catalogIsAverage = /average|amortiz|expected/i.test(p.timeComplexity ?? '');
  const specNamesWorst = /worst/i.test(spec.climb?.complexity ?? '');
  if (
    spec.climb?.complexity &&
    p.timeComplexity &&
    climbKey(spec.climb.complexity) !== climbKey(p.timeComplexity) &&
    !(catalogIsAverage && specNamesWorst)
  )
    flag(label, 'minor', 'climb', `climb ${spec.climb.complexity} vs catalog ${p.timeComplexity}`);
  if (a.beacon && STATE_BEACONS.has(a.beacon) && /reaction/i.test(a.face ?? '') && !/direct/i.test(spec.notes ?? '')) flag(label, 'minor', 'state-face', 'a state beacon keeps its state face; reactions go to a witness (§8a rule 1 exception)');
  if (!spec.data) flag(label, 'major', 'data', 'no DATA group');
}
for (const p of problems) if (!seen.has(p.id)) flag(p.id, 'blocker', 'missing', 'no room spec');
const missing = findings.filter((f) => f.rule === 'missing').length;

const bySev = { blocker: 0, major: 0, minor: 0 };
for (const f of findings) bySev[f.severity] += 1;
if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ counts: bySev, findings }, null, 1));
} else {
  console.log(
    `rooms: ${rooms.length}/${problems.length} (+${pendingRooms.length} pending) · blockers ${bySev.blocker} (${missing} = problems with no spec yet) · major ${bySev.major} · minor ${bySev.minor}`,
  );
  const shown = findings.filter((f) => f.rule !== 'missing');
  for (const f of shown.slice(0, 60)) console.log(`- [${f.severity}] ${f.id} · ${f.rule}: ${f.detail}`);
  if (shown.length > 60) console.log(`… ${shown.length - 60} more (excluding ${missing} not-yet-encoded)`);
}
const strict = process.argv.includes('--strict');
process.exit(strict ? (findings.length ? 1 : 0) : bySev.blocker ? 1 : 0);
