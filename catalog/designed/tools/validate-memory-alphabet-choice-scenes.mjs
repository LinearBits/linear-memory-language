#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { imageContractProblems } from './room-extension-lib.mjs';

const EXPECTED_SCENES = 282;
const allowMissing = process.argv.includes('--allow-missing');
const designedAssetRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const sceneRoot = join(designedAssetRoot, 'memory-alphabet-choice-scenes');
const indexPath = join(sceneRoot, 'index.json');
const findings = [];
const missing = [];
const flag = (id, rule, detail) => findings.push({ id, rule, detail });

if (!existsSync(indexPath)) {
  flag('index', 'missing', 'memory-alphabet-choice-scenes/index.json does not exist');
} else {
  const index = JSON.parse(readFileSync(indexPath, 'utf8'));
  const scenes = Array.isArray(index.scenes) ? index.scenes : [];
  if (index.scope !== 'choice-dialog-alternates') flag('index', 'scope', 'scope is incorrect');
  if (scenes.length !== EXPECTED_SCENES) {
    flag('index', 'count', `${scenes.length} scenes, expected ${EXPECTED_SCENES}`);
  }
  const ids = new Set();
  for (const scene of scenes) {
    if (ids.has(scene.id)) flag(scene.id, 'duplicate-id', 'scene id is repeated');
    ids.add(scene.id);
    const promptPath = join(sceneRoot, scene.prompt);
    const imagePath = join(sceneRoot, scene.image);
    if (!existsSync(promptPath)) {
      flag(scene.id, 'prompt-missing', scene.prompt);
    } else {
      const prompt = readFileSync(promptPath, 'utf8');
      for (const heading of [
        '## References',
        '## Scene and action',
        '## Camera and light',
        '## House style',
        '## Exclusions and acceptance',
      ]) {
        if (!prompt.includes(heading)) flag(scene.id, 'prompt-section', `missing ${heading}`);
      }
      if (!prompt.includes(scene.id))
        flag(scene.id, 'prompt-id', 'prompt does not identify the option');
      if (!prompt.toLowerCase().includes(scene.object.toLowerCase())) {
        flag(scene.id, 'prompt-object', `prompt does not name ${scene.object}`);
      }
    }
    if (!existsSync(imagePath)) {
      missing.push(scene.id);
    } else {
      for (const problem of imageContractProblems(imagePath)) {
        flag(scene.id, 'image-contract', problem);
      }
    }
  }
}

const result = {
  scenes: EXPECTED_SCENES,
  complete: EXPECTED_SCENES - missing.length,
  missing,
  findings,
};
if (process.argv.includes('--json')) console.log(JSON.stringify(result, null, 2));
else {
  console.log(
    `memory alphabet choice scenes: ${result.complete}/${EXPECTED_SCENES} images · ${findings.length} finding(s)`,
  );
  if (!allowMissing) for (const id of missing) console.error(`- ${id} · room-missing`);
  for (const finding of findings) {
    console.error(`- ${finding.id} · ${finding.rule}: ${finding.detail}`);
  }
}

process.exit(findings.length || (!allowMissing && missing.length) ? 1 : 0);
