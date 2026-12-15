#!/usr/bin/env node
// Assemble every problem's memory-room prompt.md from problems/rooms.json (the specs),
// problems/problems.json (catalog data), assets/asset-index.json and the grammar.
//   node tools/assemble-rooms.mjs
//   node tools/assemble-rooms.mjs --only-ids=room-id,other-room-id
// Output: problems/<setting>/<kit>/<problem-id>/prompt.md + README indexes.
import { existsSync, mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PATHS,
  loadGrammar,
  loadAssetIndex,
  loadProblems,
  loadRooms,
  pasteBlocks,
  STYLE_BLOCK,
  RUG_BY_DIFFICULTY,
  climbKey,
  CHARACTER_NAMES,
  HUMAN_IDS,
  OWNER_IDS,
  stripMd,
  performers,
} from './lib.mjs';
import { buildInferenceBlock, inferenceCharacterCount } from './inference-cues.mjs';
import { HISTORICAL_CLIMBS, resolveRuntimeDanger, roomGrammarVersion, usesRuntimeDanger } from './runtime-danger.mjs';
import { sceneTextures } from './scene-textures.mjs';
import { dimensionCloneBlock, extraDimensionBodies } from './array-dimensions.mjs';

const grammar = loadGrammar();
const index = loadAssetIndex();
const problems = loadProblems();
const rooms = loadRooms();
const paste = pasteBlocks(grammar);
const byId = new Map(problems.map((p) => [p.id, p]));
const settingsById = new Map(index.settings.map((s) => [s.id, s]));
const beaconsById = new Map(index.beacons.map((b) => [b.id, b]));
const propsById = new Map(index.props.map((p) => [p.id, p]));

const REL = '../../../../assets';
const beaconAssetFamily = (id) => beaconsById.get(id)?.assetFamily ?? 'beacons';
const beaconAssetId = (id) => beaconsById.get(id)?.assetId ?? id;
const link = (family, id) => `[\`${id}\`](${REL}/${family}/${id}/prompt.md)`;
const beaconLink = (id) => `[\`${id}\`](${REL}/${beaconAssetFamily(id)}/${beaconAssetId(id)}/prompt.md)`;
const charLink = (key) => `[${CHARACTER_NAMES[key] ?? key}](../../../../memory-language/characters/${key === 'null' ? 'mr-null' : key}/${key === 'null' ? 'mr-null' : key}.md)`;
const words = (s) => String(s ?? '').trim().split(/\s+/).filter(Boolean).length;

function charBlock(kind, key, action, face) {
  const name = CHARACTER_NAMES[key] ?? key.toUpperCase();
  const block = paste.characters.get(name.toLowerCase().replace(/[^a-z]/g, '')) ?? '';
  const tail = [action, face].filter(Boolean).join('; ');
  return `[${kind}:${name}] ${block}${tail ? ` — ${tail}` : ''}`;
}

function names(list) {
  return list.map((h) => CHARACTER_NAMES[h] ?? h.toUpperCase()).join(' + ');
}

function beaconBlock(id, performerField, action, face) {
  const block = paste.beacons.get(id) ?? beaconsById.get(id)?.description ?? '';
  const cast = performers(performerField);
  const head = cast.length
    ? `[BEACON:${id} performed by ${names(cast)}]`
    : `[BEACON:${id}]`;
  const tail = [action, face].filter(Boolean).join('; ');
  const shared = cast.length > 1 ? ' Co-anchors: one shared action as a single visual unit.' : '';
  return `${head} ${stripMd(block)}${tail ? ` — ${tail}` : ''}${shared}`;
}

/** A modifier anchors when it IS the whole solution (§3.3) — performed like a beacon. */
function modifierBlock(spec, action, face) {
  const cast = performers(spec.anchor?.performer);
  const label = (spec.modifiers ?? [])[0]?.name || spec.kit || 'the modifier';
  const tail = [action, face].filter(Boolean).join('; ');
  return `[MODIFIER-ANCHOR:${label} performed by ${names(cast)}] ${tail}`;
}

function yamlish(spec) {
  return JSON.stringify(spec, null, 2);
}

/**
 * §12 budget (binding): ≤340 words for a one-performer room, +75 per extra body — image
 * models attend to the head and lose the tail. When a room runs over, the grammar says how
 * to compress: keep each face's tell and drop the brow/lid clauses first, then drop blocks
 * Historical specs retain their original compression behavior. Current rooms preserve
 * their witness, implementation evidence and environment, or fail for author revision.
 */
const wordsOf = (s) => String(s ?? '').trim().split(/\s+/).filter(Boolean).length;

/**
 * Keep the §8a(a) tell and the single most physical clause; drop the brow/lid clauses after
 * it. Recipes are written `tell: clause, clause, clause` (sometimes `; ` between groups).
 */
function compressFace(face) {
  const t = String(face ?? '').trim().replace(/[.;,]\s*$/, '');
  if (wordsOf(t) <= 12) return t;
  const colon = t.indexOf(':');
  if (colon > 0) {
    const tell = t.slice(0, colon).trim();
    const rest = t.slice(colon + 1).trim();
    const firstClause = rest.split(/,|;/)[0].trim();
    return `${tell}: ${firstClause}.`;
  }
  const parts = t.split(/,|;/);
  return parts.length > 1 ? `${parts[0].trim()}, ${parts[1].trim()}.` : t;
}

function currentData(spec) {
  if (spec.data == null) return '';
  if (typeof spec.data === 'string' && spec.data.trim()) return spec.data.trim();
  if (!Array.isArray(spec.data) || spec.data.length < 1 || spec.data.length > 2) {
    throw new Error(`${spec.id}: data must describe one or two visible groups`);
  }
  return spec.data.map((entry) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)
      || Object.keys(entry).some((key) => key !== 'group')
      || typeof entry.group !== 'string' || !entry.group.trim()) {
      throw new Error(`${spec.id}: each data entry requires a nonempty group description; unsupported fields cannot be discarded`);
    }
    return entry.group.trim();
  }).join('; ');
}

function currentNullMarker(spec) {
  const marker = spec.null_marker;
  if (marker == null) return '';
  if (typeof marker === 'string' && marker.trim()) return marker.trim();
  if (typeof marker !== 'object' || Array.isArray(marker)
    || Object.keys(marker).some((key) => !['doorway', 'from'].includes(key))
    || typeof marker.doorway !== 'string' || !marker.doorway.trim()
    || typeof marker.from !== 'string' || !marker.from.trim()) {
    throw new Error(`${spec.id}: null_marker requires visible doorway and from descriptions`);
  }
  return `in the open ${marker.doorway.trim()} doorway, on the attack line from ${marker.from.trim()}`;
}

function anchorParts(spec, modern) {
  const anchor = spec.anchor ?? {};
  if (!modern || !anchor.pair) return [anchor];
  if (!Array.isArray(anchor.pair) || anchor.pair.length !== 2
    || anchor.pair.some((part) => !part || typeof part !== 'object' || (!part.owner && !part.beacon))) {
    throw new Error(`${spec.id}: an anchor pair requires exactly two owner or beacon entries`);
  }
  return anchor.pair.map((part, position) => ({
    ...part,
    action: part.action ?? anchor.action,
    face: part.face ?? anchor.faces?.[position] ?? anchor.face,
  }));
}

function currentActors(spec, anchors) {
  const humans = new Map();
  const owners = [];
  for (const part of [...anchors, ...(spec.support ?? [])]) {
    if (OWNER_IDS.has(part.owner)) owners.push({ key: part.owner, face: part.face });
    for (const key of performers(part.performer).filter((human) => HUMAN_IDS.has(human))) {
      if (!humans.has(key)) humans.set(key, { key, face: part.face });
    }
  }
  if (spec.witness?.human) humans.set(spec.witness.human, { key: spec.witness.human, face: spec.witness.face });
  for (const cue of spec.inferences ?? []) {
    for (const key of cue.participants.filter((human) => HUMAN_IDS.has(human))) {
      if (!humans.has(key)) humans.set(key, { key, face: 'Mouth closed, head and torso turned toward the working object' });
    }
  }
  return { humans, owners };
}

function expressionContrast(spec, actors) {
  const entries = [...actors.owners, ...actors.humans.values()];
  if (entries.length < 2) return '';
  const seen = new Map();
  const expression = (face) => {
    const text = String(face ?? '').trim();
    const tells = text.split(/[,;]/).map((clause) => clause.trim())
      .filter((clause) => /mouth|lips?|eyes?|lids?|smil|grin|laugh|frown|teeth/i.test(clause));
    return tells.join(', ') || text || 'retain the separately authored expression';
  };
  const contrast = entries.map(({ key, face }) => {
    const occurrence = (seen.get(key) ?? 0) + 1;
    seen.set(key, occurrence);
    const repeated = entries.filter((entry) => entry.key === key).length > 1;
    const name = `${CHARACTER_NAMES[key] ?? key}${repeated ? ` ${occurrence}` : ''}`;
    return `${name}: ${expression(face)}`;
  });
  const reaction = spec.witness?.human ? ` Only ${CHARACTER_NAMES[spec.witness.human] ?? spec.witness.human} reacts.` : '';
  return `${reaction} Preserve each authored expression: ${contrast.join('; ')}.`;
}

export function assemblePrompt(spec, problem) {
  const inference = buildInferenceBlock(spec, index.inferenceCues, (key) => {
    const name = CHARACTER_NAMES[key] ?? key.toUpperCase();
    return paste.characters.get(name.toLowerCase().replace(/[^a-z]/g, '')) ?? '';
  });
  const setting = settingsById.get(spec.setting);
  const modern = usesRuntimeDanger(spec, grammar.version);
  const danger = modern ? resolveRuntimeDanger(spec, grammar) : null;
  const textures = sceneTextures(spec, grammar.version);
  const difficulty = problem?.difficulty ?? 'Medium';
  const historicalRug = RUG_BY_DIFFICULTY[difficulty] ?? RUG_BY_DIFFICULTY.Medium;
  const rug = modern ? { ...historicalRug, color: 'neutral', tint: 'undyed neutral wool' } : historicalRug;
  const ck = danger?.family ?? (spec.climb?.complexity ? climbKey(spec.climb.complexity) : climbKey(problem?.timeComplexity));
  const climbDesc = danger?.description ?? HISTORICAL_CLIMBS.get(ck) ?? HISTORICAL_CLIMBS.get('O(n)');
  const a = spec.anchor ?? {};
  const anchors = anchorParts(spec, modern);
  const actors = modern ? currentActors(spec, anchors) : null;
  const data = modern ? currentData(spec) : spec.data;
  const nullMarker = modern ? currentNullMarker(spec) : spec.null_marker;
  const anchorBeacon = Object.hasOwn(a, 'beacon')
    ? a.beacon
    : (beaconsById.has(spec.kit) ? spec.kit : null);
  const t = spec.tone ?? {};

  // The render prompt is pasted into an image model: no doc references may survive.
  const clean = (x) =>
    String(x)
      .replace(/\s*\(§[^)]*\)/g, '')
      .replace(/\s+and\s+§\s?\d+[a-z]?(?:\.\d+)?(?:\([a-z]\))?/g, '')
      .replace(/\s*§\s?\d+[a-z]?(?:\.\d+)?(?:\([a-z]\))?/g, '')
      .replace(/[ \t]{2,}/g, ' ');

  function buildParts(tight) {
    const parts = [];
    const push = (tag, text) => parts.push({ tag, text: clean(text) });
    const face = (f) => (tight && !modern ? compressFace(f) : f);
    const castFor = (field) => {
      const cast = performers(field);
      if (!modern) return cast;
      if (cast.every((human) => human === 'none')) return [];
      if (cast.some((human) => !HUMAN_IDS.has(human))) throw new Error(`${spec.id}: performer must name canonical humans or none`);
      return cast;
    };
    push('STYLE', STYLE_BLOCK);
    push(
      'SETTING',
      `[SETTING] ${spec.settingLine ?? `${setting?.room ?? spec.setting}: ${stripMd(setting?.detail ?? '').split(/\.\s/)[0]}.`}`,
    );
    for (const part of anchors) {
      const beacon = part.beacon || (anchors.length === 1 ? anchorBeacon : null);
      if (part.owner) push('ANCHOR', charBlock('OWNER', part.owner, part.action, face(part.face)));
      else if (beacon) {
        for (const h of castFor(part.performer)) push('CAST', charBlock('CAST', h, '', ''));
        push('ANCHOR', beaconBlock(beacon, modern ? castFor(part.performer) : part.performer, part.action, face(part.face)));
      } else if (part.performer && (!modern || castFor(part.performer).length)) {
        for (const h of castFor(part.performer)) push('CAST', charBlock('CAST', h, '', ''));
        push('ANCHOR', modifierBlock(spec, part.action, face(part.face)));
      }
    }
    for (const sup of spec.support ?? []) {
      if (sup.owner) push('SUPPORT', charBlock('OWNER', sup.owner, sup.doing, face(sup.face)));
      else if (sup.beacon) {
        for (const h of castFor(sup.performer)) push('CAST', charBlock('CAST', h, '', ''));
        push('SUPPORT', beaconBlock(sup.beacon, modern ? castFor(sup.performer) : sup.performer, sup.doing, face(sup.face)));
      }
    }
    if (spec.witness?.human)
      push('WITNESS', charBlock('WITNESS', spec.witness.human, spec.witness.doing, face(spec.witness.face)));
    const dimensionCopies = dimensionCloneBlock(spec);
    if (dimensionCopies) push('DIMENSIONS', dimensionCopies);
    if (nullMarker) push('NULL', `[NULL] ${paste.characters.get('mrnull') ?? 'Mr. Null'} — ${nullMarker}`);
    const mods = (spec.modifiers ?? []).map((m) => `${m.name}: ${m.where}`);
    const props = (spec.props ?? []).map((pr) => `${pr.id}: ${pr.where}`);
    if (mods.length || props.length) push('MODIFIERS', `[MODIFIERS] ${[...mods, ...props].join(' · ')}`);
    if (data) push('DATA', `[DATA] ${data}`);
    if (inference.text) push('INFERENCE', inference.text);
    if (spec.oddity) push('ODDITY', `[ODDITY] ${spec.oddity}`);
    const reacts = modern ? expressionContrast(spec, actors) : spec.witness?.human
      ? ` Only ${CHARACTER_NAMES[spec.witness.human] ?? spec.witness.human} reacts; every other character holds their calm working expression.`
      : '';
    const light = String(t.light ?? '').trim().replace(/([^.!?])$/, '$1.');
    const deep = t.deepSource
      ? ' The single primary source sits deep in the room, not at the door (deep-source exception, named).'
      : '';
    push('TONE', `[TONE] ${t.register ?? 'steady craft'}${t.intensity ? `, ${t.intensity}` : ''}: ${light}${deep}${reacts}`);
    push('RUG', modern
      ? `[RUG] ${rug.tint} rug with ${rug.stripes} border stripe${rug.stripes > 1 ? 's' : ''}; one complete band visible, underfoot, secondary.`
      : `[RUG] ${rug.tint} rug with ${rug.stripes} border stripe${rug.stripes > 1 ? 's' : ''}, in neutral fill or shadow, underfoot, partly under furniture, understated.`);
    if (danger) {
      push('DANGER', `[DANGER] ${danger.description}. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.`);
    } else {
      push('CLIMB', `[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of ${climbDesc.replace(/^\*\*|\*\*$/g, '')} (${ck}). Hallway-art scale; nothing in the room refers to it; it must not read as a window.`);
    }
    if (spec.trap)
      push('TRAP', `[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (${spec.trap})`);
    if (textures) push('TEXTURE', `[TEXTURE] ${textures.join('; ')}.`);
    return parts;
  }

  // §12 budget: 340 words for a one-performer room, +75 per extra body, counted after [STYLE].
  const bodies = modern
    ? Math.max(0, actors.humans.size + actors.owners.length + inferenceCharacterCount(spec) + extraDimensionBodies(spec) - 1)
    : (spec.support ?? []).length + (spec.witness?.human ? 1 : 0) + (spec.null_marker ? 1 : 0) + inference.extraBodies;
  const budget = 340 + 75 * bodies;
  const size = (list) => list.filter((x) => x.tag !== 'STYLE').reduce((n, x) => n + wordsOf(x.text), 0);

  // Required evidence survives compression; current specs fail rather than lose a witness.
  let parts = buildParts(false);
  let compressed = false;
  if (size(parts) > budget) {
    const tight = buildParts(true);
    if (size(tight) < size(parts)) {
      parts = tight;
      compressed = true;
    }
  }
  const dropped = [];
  for (const tag of modern ? [] : ['TRAP', 'MODIFIERS', 'WITNESS']) {
    if (size(parts) <= budget) break;
    if (tag === 'WITNESS' && spec.inferences?.some((cue) => cue.participants.includes(spec.witness?.human))) continue;
    const i = parts.findIndex((x) => x.tag === tag);
    if (i >= 0) {
      dropped.push(tag);
      parts.splice(i, 1);
    }
  }
  if (inference.text && size(parts) > budget) throw new Error(`${spec.id}: complete inference proof exceeds the room prompt budget; remove the optional cue and regenerate`);
  if (modern && size(parts) > budget) throw new Error(`${spec.id}: required room evidence exceeds the prompt budget (${size(parts)}/${budget} words); shorten the authored clauses or explicitly remove an optional trap and regenerate`);
  return {
    text: parts.map((x) => x.text).join('\n\n'),
    rug,
    ck,
    climbDesc,
    budget,
    words: size(parts),
    compressed,
    dropped,
    grammarVersion: roomGrammarVersion(spec, grammar.version),
    danger,
  };
}

export function promptMd(spec, problem) {
  if (spec.renderMode === 'worked-example-display') {
    const fence = String.fromCharCode(96).repeat(3);
    return `# ${problem?.title ?? spec.id} — worked example display

> ${problem?.difficulty ?? 'Medium'} · Design · ${spec.climb?.complexity ?? '—'}

## Visual contract

The wooden-framed open-machine display shows the exact published example input, output, and a four-step trace. The parent plate shows the full result and compact trace; the expanded plate shows the full input and each step. ${CHARACTER_NAMES[spec.cast?.[0]] ?? spec.cast?.[0] ?? 'A character'} observes the display${spec.support?.some((s) => s.owner === 'badger') ? ' with Badger marking the depth-first walk' : ''}.

${spec.data}

The source renderer is [render-design-example-rooms.mjs](../../../../tools/render-design-example-rooms.mjs). The [visual cue review](./variants/prompt-visual-cue.md) records the check against the generated problem brief.

## Room spec

${fence}json
${JSON.stringify(spec, null, 2)}
${fence}
`;
  }
  const { text, rug, ck, budget, words, compressed, dropped, grammarVersion, danger } = assemblePrompt(spec, problem);
  const setting = settingsById.get(spec.setting);
  const assets = [];
  assets.push(`- Setting: ${link('settings', spec.setting)} — ${setting?.room ?? ''}`);
  const a = spec.anchor ?? {};
  const anchorBeacon = Object.hasOwn(a, 'beacon')
    ? a.beacon
    : (beaconsById.has(spec.kit) ? spec.kit : null);
  const perfLinks = (field) => performers(field).map(charLink).join(' + ');
  const assetAnchors = anchorParts(spec, Boolean(danger));
  for (const part of assetAnchors) {
    const beacon = part.beacon || (assetAnchors.length === 1 ? anchorBeacon : null);
    const cast = performers(part.performer).filter((human) => !danger || HUMAN_IDS.has(human));
    if (part.owner) assets.push(`- Anchor owner: ${charLink(part.owner)}`);
    if (beacon)
      assets.push(
        `- Anchor beacon: ${beaconLink(beacon)}${cast.length ? ` performed by ${perfLinks(cast)}` : ' (furniture)'}${part.beacon ? '' : ' — the data cue this modifier-anchored room rides on'}`,
      );
    else if (cast.length) assets.push(`- Anchor: the ${(spec.modifiers ?? [])[0]?.name ?? spec.kit} modifier, performed by ${perfLinks(cast)} (§3.3 — it is the whole solution)`);
  }
  for (const s of spec.support ?? []) {
    if (s.owner) assets.push(`- Support owner: ${charLink(s.owner)}`);
    if (s.beacon) assets.push(`- Support beacon: ${link('beacons', s.beacon)}${performers(s.performer).length ? ` performed by ${perfLinks(s.performer)}` : ''}`);
  }
  if (spec.witness?.human) assets.push(`- Witness: ${charLink(spec.witness.human)}`);
  if (spec.null_marker) assets.push(`- Marker: ${charLink('null')}`);
  for (const cue of spec.inferences ?? []) {
    assets.push(`- Inference: [\`${cue.id}\`](../../../../memory-language/inference-cues/${cue.id}/prompt.md)`);
    for (const human of cue.participants.filter((participant) => HUMAN_IDS.has(participant))) assets.push(`- Inference participant: ${charLink(human)}`);
  }
  for (const p of spec.props ?? []) assets.push(`- Prop: ${link('props', p.id)} — ${propsById.get(p.id)?.idea ? stripMd(propsById.get(p.id).idea) : ''}`);
  assets.push(`- Rug: ${danger ? `[\`difficulty-rug\`](${REL}/channels/difficulty-rug/prompt-v2.5.md)` : link('channels', 'difficulty-rug')} — ${rug.tint}, ${rug.stripes} stripe${rug.stripes > 1 ? 's' : ''}`);
  assets.push(danger
    ? `- Runtime danger: ${link('channels', 'runtime-danger')} — ${danger.exact} (${danger.bound}); family ${danger.family}`
    : `- Historical climb: ${link('channels', 'climb-picture')} — ${ck}`);
  if (spec.trap) {
    assets.push(`- Trap door: ${link('channels', 'trap-door')}`);
    assets.push(`- Trap inhabitant: ${charLink('destiny')}`);
  }

  const legacy = problem?.memoryRoom?.hero ? `\`memory-scenes/problems/${problem.memoryRoom.hero}.webp\` (v1.x render — reference only, regenerate to this spec)` : '—';
  return `# ${problem?.title ?? spec.id} — memory room

> ${problem?.difficulty ?? ''} · ${problem?.course?.title ?? ''} / ${problem?.topic?.title ?? ''} · pattern: ${problem?.pattern || '—'} · ${problem?.timeComplexity || '—'}
> Folder: \`problems/${spec.setting}/${spec.kit}/${spec.id}/\` · legacy plate: ${legacy}
> Drop renders here: \`room.png\` (hero plate), \`room-thumb.png\`, \`variants/*.png\`.

## The problem, in one breath
- **Ask:** ${problem?.brief?.statements?.[0] ?? problem?.summary ?? ''}
- **Idea:** ${problem?.brief?.statements?.[1] || '—'}
- **Recipe:** ${problem?.brief?.recipe ?? '—'}${problem?.brief?.equation ? `\n- **Equation:** ${problem.brief.equation}` : ''}
- **Tags:** ${(problem?.tags ?? []).join(', ')} · **Shared code:** ${(problem?.echoes ?? []).filter((e) => e.startsWith('concept:')).map((e) => e.slice(8)).join(', ') || '—'}

## The turn (five words)
**${spec.turn ?? ''}**

## Room spec (grammar ${grammarVersion}${danger ? '' : '; historical channels — review before a current render'})
\`\`\`json
${yamlish(spec)}
\`\`\`

## Assets this room uses (unified — quote them, never redesign them)
${assets.join('\n')}

## Render prompt — paste-ready (§12 order)

_${words} words after the style block, budget ${budget}${compressed ? ' · faces compressed to their tell' : ''}${dropped.length ? ` · dropped from the tail: ${dropped.map((d) => `[${d}]`).join(', ')}` : ''}. The untrimmed wording is in the room spec above._

\`\`\`
${text}
\`\`\`

## Recall probe (§15)
1. **Which room?** ${spec.probe?.room ?? ''}
2. **Who is in it, doing what?** ${spec.probe?.who ?? ''}
3. **What is impossible?** ${spec.probe?.impossible ?? ''}
4. **What does it mean?** ${spec.probe?.means ?? ''}

${spec.notes ? `## Encoder notes\n${spec.notes}\n` : ''}`;
}

/* --------------------------------------------------------------- write all */
export function writeSelectedRooms(roomIds) {
  const selected = new Set(roomIds.map((id) => id.trim()).filter(Boolean));
  if (!selected.size) throw new Error('At least one room ID is required');
  const found = new Set();
  for (const spec of rooms) {
    if (!selected.has(spec.id)) continue;
    const problem = byId.get(spec.id);
    if (!problem) throw new Error(`Problem data missing for ${spec.id}`);
    const dir = join(PATHS.problemsDir, spec.setting, spec.kit, spec.id);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'prompt.md'), promptMd(spec, problem));
    found.add(spec.id);
  }
  const missing = [...selected].filter((id) => !found.has(id));
  if (missing.length) throw new Error(`Room IDs not found: ${missing.join(', ')}`);
  console.log(`assembled ${found.size} selected room prompts`);
}

export function writeAllRooms() {
const outDir = PATHS.problemsDir;
// Update generated Markdown in place. Room renders and variants live beside these files and
// must survive every prompt/spec regeneration.

const tree = new Map(); // setting → kit → [spec]
let written = 0;
for (const spec of rooms) {
  const problem = byId.get(spec.id);
  if (!problem) continue;
  const setting = spec.setting;
  const kit = spec.kit || spec.anchor?.owner || spec.anchor?.beacon || 'unassigned';
  const dir = join(outDir, setting, kit, spec.id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'prompt.md'), promptMd(spec, problem));
  written += 1;
  if (!tree.has(setting)) tree.set(setting, new Map());
  if (!tree.get(setting).has(kit)) tree.get(setting).set(kit, []);
  tree.get(setting).get(kit).push(spec);
}

const indexLines = [`# Problem rooms — index (${rooms.length} rooms, grammar ${grammar.version})`, '', 'Nested by **setting (room) → anchor kit (owner or beacon) → problem**. Rooms in one kit share the same setting asset, the same anchor asset and most props — render them as one family.', ''];
for (const [setting, kits] of [...tree.entries()].sort()) {
  const s = settingsById.get(setting);
  indexLines.push(`## ${s?.room ?? setting} — \`${setting}\``);
  const kitLines = [`# ${s?.room ?? setting} — \`${setting}\``, '', `Setting asset: [\`${setting}\`](../../assets/settings/${setting}/prompt.md). ${stripMd(s?.detail ?? '').split(/\.\s/)[0]}.`, '', '## Kits in this room'];
  for (const [kit, specs] of [...kits.entries()].sort()) {
    const isOwner = OWNER_IDS.has(kit);
    const kitLabel = isOwner ? `owner ${CHARACTER_NAMES[kit]}` : `beacon \`${kit}\``;
    indexLines.push(`- **${kit}** (${kitLabel}) — ${specs.length} room${specs.length > 1 ? 's' : ''}`);
    kitLines.push(`- [\`${kit}\`](./${kit}/README.md) — ${specs.length} room${specs.length > 1 ? 's' : ''}`);
    const propIds = new Set();
    const humans = new Set();
    for (const sp of specs) {
      for (const p of sp.props ?? []) propIds.add(p.id);
      for (const c of sp.cast ?? []) humans.add(c);
      for (const h of performers(sp.anchor?.performer)) humans.add(h);
    }
    const kitBeacon = specs.find((spec) => spec.anchor?.beacon)?.anchor.beacon ?? kit;
    const kitReadme = [
      `# Kit \`${kit}\` in ${s?.room ?? setting}`,
      '',
      `Shared assets for every room below — render the setting and the anchor once, then vary data, oddity and tone per problem.`,
      '',
      `- Setting: [\`${setting}\`](../../../assets/settings/${setting}/prompt.md)`,
      isOwner ? `- Anchor owner: [${CHARACTER_NAMES[kit]}](../../../memory-language/characters/${kit}/${kit}.md)` : `- Anchor beacon: [\`${kitBeacon}\`](../../../assets/${beaconAssetFamily(kitBeacon)}/${beaconAssetId(kitBeacon)}/prompt.md)`,
      propIds.size ? `- Props used across the kit: ${[...propIds].map((p) => `[\`${p}\`](../../../assets/props/${p}/prompt.md)`).join(', ')}` : '- Props used across the kit: none',
      humans.size ? `- Humans cast across the kit: ${[...humans].filter((h) => HUMAN_IDS.has(h)).map((h) => CHARACTER_NAMES[h] ?? h).join(', ')}` : '',
      '',
      '## Rooms',
      ...specs
        .sort((x, y) => x.id.localeCompare(y.id))
        .map((sp) => {
          const p = byId.get(sp.id);
          return `- [${p?.title ?? sp.id}](./${sp.id}/prompt.md) — ${p?.difficulty ?? ''} · turn: _${sp.turn ?? ''}_`;
        }),
      '',
    ].filter((l) => l !== undefined);
    writeFileSync(join(outDir, setting, kit, 'README.md'), kitReadme.join('\n'));
    for (const sp of specs.sort((x, y) => x.id.localeCompare(y.id))) {
      const p = byId.get(sp.id);
      indexLines.push(`  - [${p?.title ?? sp.id}](./${setting}/${kit}/${sp.id}/prompt.md) · ${p?.difficulty ?? ''}`);
    }
  }
  kitLines.push('');
  writeFileSync(join(outDir, setting, 'README.md'), kitLines.join('\n'));
  indexLines.push('');
}
writeFileSync(join(outDir, 'INDEX.md'), indexLines.join('\n'));
console.log(`assembled ${written} rooms into ${tree.size} settings`);
}

export function isMainEntry(entryPath = process.argv[1]) {
  return Boolean(entryPath) && existsSync(entryPath) && realpathSync(entryPath) === fileURLToPath(import.meta.url);
}

if (isMainEntry()) {
  const selected = process.argv.find((arg) => arg.startsWith('--only-ids='));
  if (selected) writeSelectedRooms(selected.slice('--only-ids='.length).split(','));
  else writeAllRooms();
}
