import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cpSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const assets = dirname(here);

function createFixture() {
  const fixture = mkdtempSync(join(tmpdir(), 'music-signatures-contract-'));
  const fixtureAssets = join(fixture, 'assets');
  cpSync(join(assets, 'asset-index.json'), join(fixtureAssets, 'asset-index.json'), {
    recursive: true,
  });
  cpSync(here, join(fixtureAssets, 'music-signatures'), { recursive: true });
  return { fixture, fixtureAssets };
}

function validate(fixtureAssets) {
  return spawnSync(process.execPath, [join(fixtureAssets, 'music-signatures', 'validate.mjs')], {
    encoding: 'utf8',
  });
}

test('catalog validation rejects a signature symlink even when its target is valid JSON', () => {
  const { fixture, fixtureAssets } = createFixture();
  try {
    const signature = join(
      fixtureAssets,
      'music-signatures',
      'pattern-two-pointers',
      'signature.json',
    );
    const outside = join(fixture, 'outside-signature.json');
    cpSync(signature, outside);
    rmSync(signature);
    symlinkSync(outside, signature);

    const result = validate(fixtureAssets);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /unsafe signature path/);
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test('malformed motif arrays fail as catalog errors instead of crashing the validator', () => {
  const { fixture, fixtureAssets } = createFixture();
  try {
    const signature = join(
      fixtureAssets,
      'music-signatures',
      'pattern-two-pointers',
      'signature.json',
    );
    const record = JSON.parse(readFileSync(signature, 'utf8'));
    record.signature.motif.degrees = '12345678';
    writeFileSync(signature, `${JSON.stringify(record, null, 2)}\n`);

    const result = validate(fixtureAssets);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /motif must contain exactly eight degrees and durations/);
    assert.doesNotMatch(result.stderr, /TypeError/);
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});
