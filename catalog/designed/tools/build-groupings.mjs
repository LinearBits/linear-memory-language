#!/usr/bin/env node
// Cross-cutting views over the catalog: which problems share a scene (setting+anchor),
// a pattern, or the same main code blocks — so one asset kit can serve a whole family.
//   node tools/build-groupings.mjs
// Writes problems/BY-SHARED-CODE.md, problems/BY-PATTERN.md, problems/BY-SCENE.md.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PATHS, loadAssetIndex, loadProblems, loadRooms, stripMd } from './lib.mjs';

const problems = loadProblems();
const rooms = loadRooms();
const index = loadAssetIndex();
const settingsById = new Map(index.settings.map((s) => [s.id, s]));
const roomById = new Map(rooms.map((r) => [r.id, r]));
const propsById = new Map(index.props.map((p) => [p.id, p]));

const CONCEPT_LABELS = {
  'guard-empty': 'Guard the empty input',
  dequeue: 'Pop from a queue',
  enqueue: 'Push onto a queue',
  'node-struct': 'Declare a node struct',
  'sort-call': 'Sort first',
  'running-best': 'Keep a running best',
  'window-slide': 'Slide a window',
  swap: 'Swap two items in place',
  'binary-search-init': 'Set lo / hi',
  'binary-search-mid': 'Take the midpoint',
  'hashmap-count': 'Count into a hash map',
  'prefix-sum': 'Accumulate a prefix sum',
  'two-pointer-move': 'Move two pointers',
  'visited-mark': 'Mark visited',
  'dfs-recurse': 'Recurse into a neighbour',
  'bfs-loop': 'Drain a frontier level',
  'dp-table': 'Fill a DP table',
  'heap-push': 'Push onto a heap',
};
const label = (c) => CONCEPT_LABELS[c] ?? c.replace(/-/g, ' ');

const roomLink = (id) => {
  const r = roomById.get(id);
  const p = problems.find((x) => x.id === id);
  const title = p?.title ?? id;
  return r ? `[${title}](./${r.setting}/${r.kit}/${id}/prompt.md)` : `${title} _(not yet encoded)_`;
};
const roomKit = (id) => {
  const r = roomById.get(id);
  return r ? `\`${r.setting}\` / \`${r.kit}\`` : '—';
};

/* ------------------------------------------------------- 1. by shared code */
const byConcept = new Map();
for (const p of problems) {
  for (const e of p.echoes ?? []) {
    if (!e.startsWith('concept:')) continue;
    const c = e.slice('concept:'.length);
    if (!byConcept.has(c)) byConcept.set(c, []);
    byConcept.get(c).push(p);
  }
}
const codeLines = [
  '# Grouped by shared code blocks',
  '',
  'Problems whose reference solutions contain the **same main code block** — the same loop,',
  'the same guard, the same data-structure move. Rooms in one group can reuse the same beacon,',
  'the same props and often the same setting: author them as one batch.',
  '',
  `_${byConcept.size} shared blocks across ${problems.filter((p) => (p.echoes ?? []).length).length} problems._`,
  '',
];
// Blocks that appear in most solutions (an empty-input guard, a node struct) say nothing
// about which scene a problem belongs in — list them once and move on.
const UBIQUITOUS = 90;
const ubiquitous = [...byConcept.entries()].filter(([, l]) => l.length > UBIQUITOUS);
if (ubiquitous.length) {
  codeLines.push(
    `**Too common to group by** (in >${UBIQUITOUS} solutions, no scene signal): ${ubiquitous
      .map(([c, l]) => `${label(c)} (${l.length})`)
      .join(' · ')}`,
    '',
  );
}
for (const [c, list] of [...byConcept.entries()].sort((a, b) => b[1].length - a[1].length)) {
  if (list.length < 2 || list.length > UBIQUITOUS) continue;
  codeLines.push(`## ${label(c)} — \`${c}\` · ${list.length} problems`);
  const kits = new Map();
  for (const p of list) {
    const r = roomById.get(p.id);
    const k = r ? `${r.setting} / ${r.kit}` : 'not encoded';
    kits.set(k, (kits.get(k) ?? 0) + 1);
  }
  const top = [...kits.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, n]) => `${k} ×${n}`);
  codeLines.push(`Scene kits already used: ${top.join(' · ')}`);
  codeLines.push('');
  for (const p of list.sort((a, b) => a.id.localeCompare(b.id))) {
    codeLines.push(`- ${roomLink(p.id)} · ${p.difficulty ?? ''} · ${roomKit(p.id)}`);
  }
  codeLines.push('');
}
writeFileSync(join(PATHS.problemsDir, 'BY-SHARED-CODE.md'), codeLines.join('\n'));

/* ---------------------------------------------------------- 2. by pattern */
const byPattern = new Map();
for (const p of problems) {
  const key = (p.pattern ?? '(no pattern recorded)').trim();
  if (!byPattern.has(key)) byPattern.set(key, []);
  byPattern.get(key).push(p);
}
const patLines = [
  '# Grouped by solving pattern',
  '',
  'The catalog pattern each problem is filed under. A pattern usually maps to one beacon —',
  'check the scene kit column: patterns whose rooms scatter across kits are worth a second look.',
  '',
];
const shared = [...byPattern.entries()].filter(([, l]) => l.length > 1).sort((a, b) => b[1].length - a[1].length);
const singles = [...byPattern.entries()].filter(([, l]) => l.length === 1).sort((a, b) => a[0].localeCompare(b[0]));
patLines.push(`_${shared.length} patterns cover more than one problem; ${singles.length} are one-offs (listed at the end)._`, '');
for (const [pat, list] of shared) {
  patLines.push(`## ${pat} · ${list.length}`);
  for (const p of list.sort((a, b) => a.id.localeCompare(b.id))) {
    patLines.push(`- ${roomLink(p.id)} · ${p.difficulty ?? ''} · ${roomKit(p.id)}`);
  }
  patLines.push('');
}
patLines.push('## One-off patterns', '');
for (const [pat, list] of singles) {
  patLines.push(`- **${pat}** — ${roomLink(list[0].id)} · ${roomKit(list[0].id)}`);
}
patLines.push('');
writeFileSync(join(PATHS.problemsDir, 'BY-PATTERN.md'), patLines.join('\n'));

/* ------------------------------------------------------------ 3. by scene */
const byScene = new Map();
for (const r of rooms) {
  const key = `${r.setting}/${r.kit}`;
  if (!byScene.has(key)) byScene.set(key, []);
  byScene.get(key).push(r);
}
const sceneLines = [
  '# Grouped by scene — one asset kit, many rooms',
  '',
  'Every row is a **scene kit**: one setting asset + one anchor asset. Render the kit once and',
  'every room below reuses it — only the data, the oddity and the tone change.',
  '',
  '| Scene kit | Rooms | Shared props | Humans cast |',
  '| --- | --- | --- | --- |',
];
for (const [key, list] of [...byScene.entries()].sort((a, b) => b[1].length - a[1].length)) {
  const props = new Set();
  const humans = new Set();
  for (const r of list) {
    for (const p of r.props ?? []) props.add(p.id);
    for (const c of r.cast ?? []) humans.add(c);
  }
  const [setting, kit] = key.split('/');
  sceneLines.push(
    `| [\`${setting}\` / \`${kit}\`](./${setting}/${kit}/README.md) | ${list.length} | ${[...props].slice(0, 6).map((p) => `\`${p}\``).join(' ') || '—'} | ${[...humans].join(', ') || '—'} |`,
  );
}
sceneLines.push('', '## Rooms per kit', '');
for (const [key, list] of [...byScene.entries()].sort()) {
  const [setting, kit] = key.split('/');
  sceneLines.push(`### \`${setting}\` / \`${kit}\` — ${settingsById.get(setting)?.room ?? setting}`);
  for (const r of list.sort((a, b) => a.id.localeCompare(b.id))) sceneLines.push(`- ${roomLink(r.id)} — _${r.turn ?? ''}_`);
  sceneLines.push('');
}
writeFileSync(join(PATHS.problemsDir, 'BY-SCENE.md'), sceneLines.join('\n'));

console.log(
  `groupings: ${byConcept.size} shared code blocks · ${byPattern.size} patterns · ${byScene.size} scene kits (${rooms.length} rooms encoded)`,
);
