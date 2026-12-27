import { readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const cityRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = path.resolve(cityRoot, '..');
const outDir = path.join(cityRoot, 'src', 'data');

// Compiling without one of these would drop its pegs, prompts or sections from the site.
const alphabetIndexPath = path.join(repoRoot, 'catalog/designed/memory-alphabet/index.json');
const v3Path = path.join(repoRoot, 'docs/memory-room-grammar-v3-human-inference.md');
const missing = [alphabetIndexPath, v3Path].filter((file) => !existsSync(file));
if (missing.length) {
  console.error(`Missing source: ${missing.map((file) => path.relative(repoRoot, file)).join(', ')}. Nothing was written.`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

// --- 1. Memory Alphabet (36 pegs: 0-9, a-z) ---
{
  const raw = JSON.parse(readFileSync(alphabetIndexPath, 'utf8'));
  const alphabet = raw.scenes.map((scene) => {
    const promptPath = path.join(repoRoot, 'catalog/designed/memory-alphabet', scene.prompt);
    const promptText = readFileSync(promptPath, 'utf8').trim();
    return {
      id: scene.id,
      letter: scene.letter,
      kind: /^\d$/.test(scene.letter) ? 'numeral' : 'letter',
      object: scene.object,
      character: scene.character,
      address: scene.address,
      interaction: scene.interaction,
      prompt: promptText,
    };
  });
  writeFileSync(
    path.join(outDir, 'alphabet.json'),
    JSON.stringify({ schemaVersion: raw.schemaVersion, visualStandard: raw.visualStandard, scenes: alphabet }, null, 2) + '\n',
    'utf8',
  );
  console.log(`Compiled alphabet.json (${alphabet.length} pegs)`);
}

// --- 2. Cast (14 recurring characters) ---
const portraitAlias = {
  badger: 'badger-512.webp',
  ben: null,
  bruno: 'bruno-512.webp',
  buffer: 'buffer-512.webp',
  destiny: null,
  dex: 'dex-512.webp',
  gigabyte: 'gigabyte-512.webp',
  h: 'h-512.webp',
  leo: 'leo-512.webp',
  link: 'link-512.webp',
  'mr-null': null,
  ness: 'ness-512.webp',
  'prof-quest': 'quest-512.webp',
  tya: 'tya-512.webp',
};

const thumbAlias = {
  badger: 'badger-128.webp',
  ben: null,
  bruno: 'bruno-128.webp',
  buffer: 'buffer-128.webp',
  destiny: null,
  dex: 'dex-128.webp',
  gigabyte: 'gigabyte-128.webp',
  h: 'h-128.webp',
  leo: 'leo-128.webp',
  link: 'link-128.webp',
  'mr-null': null,
  ness: 'ness-128.webp',
  'prof-quest': 'quest-128.webp',
  tya: 'tya-128.webp',
};

function extractBullet(md, label) {
  const re = new RegExp(`^- \\*\\*${label}[^*]*\\*\\*:?\\s*(.+)$`, 'im');
  const m = md.match(re);
  return m ? m[1].replace(/\s+/g, ' ').trim() : '';
}

function extractSection(md, heading) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`^## ${escaped}[^\\n]*\\n([\\s\\S]*?)(?=^## |$)`, 'm');
  const m = md.match(re);
  return m ? m[1].trim() : '';
}

const charsDir = path.join(cityRoot, 'content/memory-language/characters');
const castEntries = [];
for (const slug of readdirSync(charsDir).sort()) {
  const dir = path.join(charsDir, slug);
  if (!existsSync(path.join(dir, `${slug}.md`))) continue;
  const md = readFileSync(path.join(dir, `${slug}.md`), 'utf8');
  const titleLine = md.match(/^# (.+)$/m)?.[1] ?? slug;
  const cleanTitle = titleLine.replace(/\p{Extended_Pictographic}/gu, '').replace(/\uFE0F/g, '').trim();
  const [rawName, rawRole = ''] = cleanTitle.split('—').map((s) => s.trim());
  const roleGroup = /owner/i.test(rawRole)
    ? 'owner'
    : /trap/i.test(rawRole)
      ? 'trap'
      : 'free-cast';
  const portraitFile = portraitAlias[slug] ?? null;
  const thumbFile = thumbAlias[slug] ?? null;
  const safePortrait =
    portraitFile && existsSync(path.join(cityRoot, 'public/assets/city-cast', portraitFile))
      ? `/assets/city-cast/${portraitFile}`
      : thumbFile && existsSync(path.join(cityRoot, 'public/assets/city-cast', thumbFile))
        ? `/assets/city-cast/${thumbFile}`
        : null;

  castEntries.push({
    id: slug,
    name: rawName,
    role: rawRole || (roleGroup === 'owner' ? 'owner' : 'free cast'),
    roleGroup,
    portrait: safePortrait,
    owns: extractBullet(md, 'Owns'),
    recognize:
      extractBullet(md, 'Recognize at a glance') ||
      extractBullet(md, 'Canonical look') ||
      extractBullet(md, 'Look'),
    signatureVerb: extractBullet(md, 'Signature verb'),
    propKit: extractBullet(md, 'Prop kit'),
    studentInfers: extractBullet(md, 'What the student infers'),
    castingNotes: extractBullet(md, 'Best cast for') || extractBullet(md, 'Casting'),
    pasteBlock: extractSection(md, 'Verbatim paste block'),
    // Owners have one working and one reaction face; the human cast have numbered recipes.
    workingFace: extractBullet(md, 'Working face') || extractBullet(md, 'Signature recipe 1'),
    reactionFace: extractBullet(md, 'Reaction face') || extractBullet(md, 'Reaction recipe'),
    bodyMarkdown: md,
  });
}

// Sort: owners first, then trap, then free cast
const groupOrder = { owner: 0, trap: 1, 'free-cast': 2 };
castEntries.sort((a, b) => groupOrder[a.roleGroup] - groupOrder[b.roleGroup] || a.name.localeCompare(b.name));
writeFileSync(path.join(outDir, 'cast.json'), JSON.stringify(castEntries, null, 2) + '\n', 'utf8');
console.log(`Compiled cast.json (${castEntries.length} characters)`);

// --- 3. Inference Cues (26-27 cues) ---
const cuesIndexPath = path.join(cityRoot, 'content/memory-language/inference-cues/index.json');
const cuesRaw = JSON.parse(readFileSync(cuesIndexPath, 'utf8'));
const cues = cuesRaw.entries.map((entry) => ({
  id: entry.id,
  name: entry.name,
  meaning: entry.meaning,
  observation: entry.observation,
  inference: entry.inference,
  hops: entry.hops,
  code: entry.code,
  when: entry.when,
  guard: entry.guard,
  budget: entry.budget,
  question: entry.question,
  hint: entry.hint,
  nearMiss: entry.nearMiss,
  nearMissRequires: entry.nearMissRequires,
  prompt: entry.prompt,
  characterReferences: entry.characterReferences ?? [],
}));
writeFileSync(
  path.join(outDir, 'cues.json'),
  JSON.stringify({ version: cuesRaw.source?.version ?? 'v2.19', entries: cues }, null, 2) + '\n',
  'utf8',
);
console.log(`Compiled cues.json (${cues.length} inference cues)`);

// --- 4. Grammar v2.19 Sections (24 modular files) ---
const sectionGroups = {
  '00-intro.md': 'Foundation',
  '01-1-prime-rules.md': 'Foundation',
  '02-2-the-room-sentence.md': 'Foundation',
  '03-3-owners-beacons-the-free-cast.md': 'Cast & Symbols',
  '04-3a-the-gear-law.md': 'Cast & Symbols',
  '05-3b-the-light-law.md': 'Cast & Symbols',
  '06-4-choosing-the-anchor.md': 'Cast & Symbols',
  '07-5-settings-lexicon.md': 'World & Staging',
  '08-5a-mandated-analogies.md': 'World & Staging',
  '09-5b-the-house-the-route.md': 'World & Staging',
  '10-6-data-staging.md': 'World & Staging',
  '11-7-difficulty-tint.md': 'Signals & Emotion',
  '12-7a-complexity.md': 'Signals & Emotion',
  '13-8-the-oddity.md': 'Signals & Emotion',
  '14-8a-the-emotional-score.md': 'Signals & Emotion',
  '15-8b-the-trap-door.md': 'Signals & Emotion',
  '16-9-composition-readability.md': 'Authoring & Recall',
  '17-10-the-encoder.md': 'Authoring & Recall',
  '18-11-worked-examples.md': 'Authoring & Recall',
  '19-12-prompt-assembly.md': 'Authoring & Recall',
  '20-13-qa-checklist.md': 'Authoring & Recall',
  '21-14-roster-notes-open-slots-owner-decisions.md': 'Authoring & Recall',
  '22-15-the-retrieval-loop.md': 'Authoring & Recall',
  '23-log-amendment-log.md': 'Reference',
};

const sectionsDir = path.join(cityRoot, 'content/memory-language/sections');
const v2Sections = readdirSync(sectionsDir)
  .filter((f) => f.endsWith('.md'))
  .sort()
  .map((file) => {
    const markdown = readFileSync(path.join(sectionsDir, file), 'utf8').trim();
    const headingLine =
      markdown.match(/^#{1,2} (.+)$/m)?.[1] ?? file.replace(/\.md$/, '');
    const cleanTitle = headingLine.replace(/_/g, '').trim();
    const codeMatch = cleanTitle.match(/^(\d+[a-z]?)\.\s*(.+)$/);
    const num = file === '00-intro.md' ? 'Intro' : file === '23-log-amendment-log.md' ? 'Log' : (codeMatch?.[1] ?? '');
    const shortTitle = file === '00-intro.md'
      ? 'Overview & Four Layers'
      : file === '23-log-amendment-log.md'
        ? 'Amendment Log'
        : (codeMatch?.[2] ?? cleanTitle).split('—')[0].trim();
    const summaryMatch = markdown
      .replace(/^#.*$/gm, '')
      .split(/\n{2,}/)
      .map((p) => p.replace(/\n/g, ' ').replace(/[*_`]/g, '').trim())
      .find((p) => p.length > 40 && !p.startsWith('|') && !p.startsWith('>') && !p.startsWith('-'));
    return {
      id: file.replace(/\.md$/, ''),
      num,
      title: shortTitle,
      fullTitle: cleanTitle,
      group: sectionGroups[file] ?? 'Reference',
      summary: summaryMatch ? (summaryMatch.length > 165 ? summaryMatch.slice(0, 162) + '…' : summaryMatch) : '',
      bytes: Buffer.byteLength(markdown, 'utf8'),
      markdown,
    };
  });

// --- 5. Grammar v3.1 Human Inference (split by ## heading) ---
const v3Sections = [];
{
  const v3Raw = readFileSync(v3Path, 'utf8');
  const parts = v3Raw.split(/(?=^## \d+\. )/m);
  parts.forEach((chunk, idx) => {
    const trimmed = chunk.trim();
    if (!trimmed) return;
    if (idx === 0 && !/^## /.test(trimmed)) return; // skip doc preamble; we keep sections 0..N
    const heading = trimmed.match(/^## (.+)$/m)?.[1] ?? `Section ${idx}`;
    const m = heading.match(/^(\d+)\.\s*(.+)$/);
    const num = m ? m[1] : String(idx);
    const title = (m ? m[2] : heading).split('—')[0].trim();
    const slug = `v3-${num}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
    const summaryMatch = trimmed
      .replace(/^#.*$/gm, '')
      .split(/\n{2,}/)
      .map((p) => p.replace(/\n/g, ' ').replace(/[*_`]/g, '').trim())
      .find((p) => p.length > 40 && !p.startsWith('|') && !p.startsWith('>') && !p.startsWith('-'));
    v3Sections.push({
      id: slug,
      num: `v3.${num}`,
      title,
      fullTitle: heading,
      group: 'Human Inference v3.1',
      summary: summaryMatch ? (summaryMatch.length > 165 ? summaryMatch.slice(0, 162) + '…' : summaryMatch) : '',
      bytes: Buffer.byteLength(trimmed, 'utf8'),
      markdown: trimmed,
    });
  });
}

// Store lightweight TOC index separately so Grammar page loads instantly and lazy-loads heavy markdown!
const toc = [
  ...v3Sections.map(({ markdown: _m, ...meta }) => ({ ...meta, edition: 'v3' })),
  ...v2Sections.map(({ markdown: _m, ...meta }) => ({ ...meta, edition: 'v2' })),
];
writeFileSync(path.join(outDir, 'grammar-toc.json'), JSON.stringify(toc, null, 2) + '\n', 'utf8');

const sectionsOutDir = path.join(outDir, 'grammar-sections');
mkdirSync(sectionsOutDir, { recursive: true });
// A renamed section would otherwise leave its old file behind, still shipped in the build.
const sectionFiles = new Set([...v3Sections, ...v2Sections].map((section) => `${section.id}.json`));
for (const file of readdirSync(sectionsOutDir)) {
  if (file.endsWith('.json') && !sectionFiles.has(file)) rmSync(path.join(sectionsOutDir, file));
}
for (const section of [...v3Sections, ...v2Sections]) {
  writeFileSync(
    path.join(sectionsOutDir, `${section.id}.json`),
    JSON.stringify(section) + '\n',
    'utf8',
  );
}
console.log(`Compiled grammar-toc.json (${toc.length} sections: ${v3Sections.length} v3.1 + ${v2Sections.length} v2.19)`);

// --- 6. Compact asset index summary ---
const assetIndexPath = path.join(cityRoot, 'content/assets/asset-index.json');
if (existsSync(assetIndexPath)) {
  const assetRaw = JSON.parse(readFileSync(assetIndexPath, 'utf8'));
  const summary = {
    version: assetRaw.version ?? 'v2.19',
    counts: {
      settings: (assetRaw.settings ?? []).length,
      beacons: (assetRaw.beacons ?? []).length,
      props: (assetRaw.props ?? []).length,
      musicSignatures: (assetRaw.musicSignatures ?? []).length,
      channels: (assetRaw.channels ?? []).length,
      characters: (assetRaw.characters ?? []).length,
      inferenceCues: (assetRaw.inferenceCues ?? []).length,
    },
    settings: (assetRaw.settings ?? []).map((s) => ({
      id: s.id,
      name: s.name,
      structure: s.structure,
    })),
    beacons: (assetRaw.beacons ?? []).map((b) => ({
      id: b.id,
      name: b.name,
      family: b.family,
      meaning: b.meaning,
    })),
  };
  writeFileSync(
    path.join(outDir, 'assets-summary.json'),
    JSON.stringify(summary, null, 2) + '\n',
    'utf8',
  );
  console.log(
    `Compiled assets-summary.json (${summary.counts.settings} settings, ${summary.counts.beacons} beacons, ${summary.counts.props} props)`,
  );
}
