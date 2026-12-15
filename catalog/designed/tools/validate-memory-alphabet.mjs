#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { imageContractProblems, sha256File } from './room-extension-lib.mjs';

const designedAssetRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const alphabetRoot = join(designedAssetRoot, 'memory-alphabet');
const indexPath = join(alphabetRoot, 'index.json');
const expectedIds = [
  'n0-ring',
  'n1-candle',
  'n2-tya-twins',
  'n3-heart',
  'n4-door',
  'n5-hand',
  'n6-snail',
  'n7-axe',
  'n8-hourglass',
  'n9-umbrella',
  'a-anchor',
  'b-bell',
  'c-cat',
  'd-drum',
  'e-egg',
  'f-feather',
  'g-guitar',
  'h-hammer',
  'i-ice-cream',
  'j-jar',
  'k-key',
  'l-leaf',
  'm-moon',
  'n-nut',
  'o-octopus',
  'p-piano',
  'q-quill',
  'r-rocket',
  's-sword',
  't-trophy',
  'u-ufo',
  'v-volcano',
  'w-whale',
  'x-xylophone',
  'y-yoyo',
  'z-zap',
];
const canonicalCharacters = new Set(['bruno', 'buffer', 'leo', 'link', 'ness', 'tya']);
const requiredStyle = `[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.`;

const findings = [];
const flag = (id, rule, detail) => findings.push({ id, rule, detail });

if (!existsSync(indexPath)) {
  flag('index', 'missing', 'memory-alphabet/index.json does not exist');
} else {
  let index;
  try {
    index = JSON.parse(readFileSync(indexPath, 'utf8'));
  } catch (error) {
    flag('index', 'json', error.message);
  }

  if (index) {
    if (index.templateId !== 'classic') flag('index', 'template', 'templateId must be classic');
    if (index.visualStandard !== 'd-drum') flag('index', 'visual-standard', 'visualStandard must be d-drum');
    const approvedStandardPath = join(alphabetRoot, 'd-drum', 'room.png');
    if (!existsSync(approvedStandardPath)) {
      flag('d-drum', 'visual-standard-missing', 'approved visual standard image is missing');
    } else if (sha256File(approvedStandardPath) !== index.visualStandardSha256) {
      flag('d-drum', 'visual-standard-changed', 'approved Drum image does not match its recorded SHA-256');
    }
    const scenes = Array.isArray(index.scenes) ? index.scenes : [];
    if (scenes.length !== expectedIds.length) {
      flag('index', 'count', `${scenes.length} scenes, expected ${expectedIds.length}`);
    }

    const seenIds = new Set();
    const seenLetters = new Set();
    for (const [position, scene] of scenes.entries()) {
      const id = scene?.id ?? `scene-${position}`;
      const expectedId = expectedIds[position];
      if (id !== expectedId) flag(id, 'order', `position ${position + 1} must be ${expectedId}`);
      if (seenIds.has(id)) flag(id, 'duplicate-id', 'scene id is repeated');
      seenIds.add(id);

      const expectedSymbol = position < 10 ? String(position) : String.fromCharCode(65 + position - 10);
      if (scene.letter !== expectedSymbol) flag(id, 'letter', `letter must be ${expectedSymbol}`);
      if (seenLetters.has(scene.letter)) flag(id, 'duplicate-letter', `letter ${scene.letter} is repeated`);
      seenLetters.add(scene.letter);

      if (!scene.object?.trim()) flag(id, 'object', 'object is required');
      if (!canonicalCharacters.has(scene.character)) flag(id, 'character', `unknown character ${scene.character}`);
      if (!scene.address?.includes('·')) flag(id, 'address', 'address must include room and locus');
      if (!scene.interaction?.trim()) flag(id, 'interaction', 'interaction is required');

      const expectedImage = `${id}/room.png`;
      const expectedPrompt = `${id}/prompt.md`;
      if (scene.image !== expectedImage) flag(id, 'image-path', `image must be ${expectedImage}`);
      if (scene.prompt !== expectedPrompt) flag(id, 'prompt-path', `prompt must be ${expectedPrompt}`);

      const imagePath = join(alphabetRoot, expectedImage);
      const promptPath = join(alphabetRoot, expectedPrompt);
      const characterSheet = join(designedAssetRoot, 'memory-language', 'characters', scene.character, 'sheet.png');
      if (!existsSync(characterSheet)) flag(id, 'character-sheet', `missing ${scene.character}/sheet.png`);

      if (!existsSync(imagePath)) {
        flag(id, 'room-missing', `missing ${expectedImage}`);
      } else {
        for (const problem of imageContractProblems(imagePath)) flag(id, 'image-contract', problem);
      }

      if (!existsSync(promptPath)) {
        flag(id, 'prompt-missing', `missing ${expectedPrompt}`);
      } else {
        const prompt = readFileSync(promptPath, 'utf8');
        if (!prompt.includes(requiredStyle)) flag(id, 'house-style', 'prompt does not contain the exact house [STYLE] block');
        if (!prompt.toLowerCase().includes(id) && !prompt.startsWith(`# ${scene.letter} —`)) {
          flag(id, 'prompt-id', `prompt does not identify ${id}`);
        }
        const objectKey = scene.object.toLowerCase().split(/\s+/)[0];
        if (!prompt.toLowerCase().includes(objectKey)) flag(id, 'prompt-object', `prompt does not name ${scene.object}`);
        if (!prompt.toLowerCase().includes(scene.character.toLowerCase())) flag(id, 'prompt-character', `prompt does not name ${scene.character}`);
        if (!/^## (?:Canon(?:ical)? references|References)$/m.test(prompt)) {
          flag(id, 'references', 'prompt needs a canonical References section');
        }
        if (!/^## (?:Scene(?: and action)?|Render prompt)$/m.test(prompt)) {
          flag(id, 'scene', 'prompt needs a Scene or Render prompt section');
        }
        if (!/^## Camera(?: and light)?$/m.test(prompt) && !/^\[(?:CAMERA|COMPOSITION)\]/m.test(prompt)) {
          flag(id, 'camera', 'prompt needs a Camera section or block');
        }
        if (!/^## Exclusions(?: and acceptance)?$/m.test(prompt) && !/^\[(?:EXCLUSIONS|NEGATIVE)\]/m.test(prompt)) {
          flag(id, 'exclusions', 'prompt needs an Exclusions section or negative block');
        }
        if (!/^## (?:Acceptance check|Retrieval check)$/m.test(prompt) && !/first glance/i.test(prompt)) {
          flag(id, 'retrieval-check', 'prompt needs an acceptance or retrieval check');
        }
      }
    }

    for (const expectedId of expectedIds) {
      if (!seenIds.has(expectedId)) flag(expectedId, 'index-missing', 'expected scene is absent from index');
    }
  }
}

if (existsSync(alphabetRoot)) {
  const actualFolders = readdirSync(alphabetRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  for (const folder of actualFolders) {
    if (!expectedIds.includes(folder)) flag(folder, 'unexpected-folder', 'folder is not part of the Classic alphabet');
  }
  for (const expectedId of expectedIds) {
    if (!actualFolders.includes(expectedId)) flag(expectedId, 'folder-missing', 'scene folder is missing');
  }
}

const result = { scenes: expectedIds.length, findings };
if (process.argv.includes('--json')) {
  console.log(JSON.stringify(result, null, 2));
} else if (findings.length) {
  console.error(`memory alphabet: ${expectedIds.length} expected · ${findings.length} finding(s)`);
  for (const finding of findings) console.error(`- ${finding.id} · ${finding.rule}: ${finding.detail}`);
} else {
  console.log(`memory alphabet: ${expectedIds.length}/${expectedIds.length} scenes · prompts complete · PNG contract valid`);
}

process.exit(findings.length ? 1 : 0);
