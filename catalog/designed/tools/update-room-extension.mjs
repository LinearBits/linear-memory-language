#!/usr/bin/env node
import { existsSync } from 'node:fs';
import {
  EXTENSION_REGISTRY_PATH,
  absoluteRegistryPath,
  imageContractProblems,
  readExtensionRegistry,
  sha256File,
  writeExtensionRegistry,
} from './room-extension-lib.mjs';

function usage(message) {
  if (message) console.error(message);
  console.error(`Usage:
  node tools/update-room-extension.mjs generated <roomId>
  node tools/update-room-extension.mjs request-correction <roomId> --note "what must change"
  node tools/update-room-extension.mjs resolve-corrections <roomId>
  node tools/update-room-extension.mjs approve <roomId> --mnemonic "review" --enrichment "review" --qa "review"`);
  process.exit(2);
}

function option(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : null;
}

const [, , command, roomId] = process.argv;
if (!command || !roomId) usage();
const registry = readExtensionRegistry();
if (!registry) usage(`Missing registry: ${EXTENSION_REGISTRY_PATH}`);
const record = registry.rooms?.[roomId];
if (!record) usage(`Unknown roomId: ${roomId}`);

function captureExtendedImage() {
  const pathname = absoluteRegistryPath(record.extended.path);
  if (!existsSync(pathname)) usage(`Missing extended image: ${record.extended.path}`);
  const imageProblems = imageContractProblems(pathname, { allowResize: record.extended.allowResize === true });
  if (imageProblems.length) usage(`Invalid extended image: ${imageProblems.join('; ')}`);
  const previousHash = record.extended.sha256;
  record.extended.sha256 = sha256File(pathname);
  record.extended.generationState = 'complete';
  return record.extended.sha256 !== previousHash;
}

if (command === 'generated') {
  if (!record.extended) usage(`${roomId} has no extended room`);
  const changed = captureExtendedImage();
  if (!changed) {
    if (record.review.state !== 'approved') record.review.state = 'pending';
  } else {
    // A new image has not been reviewed: drop every pass recorded for the previous one.
    record.review = {
      state: 'pending',
      mnemonic: { status: 'pending', notes: '' },
      corrections: record.review.corrections ?? [],
      enrichment: { status: 'pending', notes: '' },
      qa: {
        parentContinuity: 'pending',
        spatialExtension: 'pending',
        characterAndPropIdentity: 'pending',
        technicalImage: 'pending',
        notes: '',
      },
    };
  }
} else if (command === 'request-correction') {
  const note = option('--note');
  if (!note?.trim()) usage('request-correction requires a non-empty --note');
  record.review.corrections.push({ note: note.trim(), status: 'open' });
  record.review.state = 'needs-correction';
} else if (command === 'resolve-corrections') {
  for (const correction of record.review.corrections) {
    if (correction.status === 'open') correction.status = 'resolved';
  }
  record.review.state = 'pending';
} else if (command === 'approve') {
  const mnemonic = option('--mnemonic');
  const enrichment = option('--enrichment');
  const qa = option('--qa');
  if (!mnemonic?.trim() || !enrichment?.trim() || !qa?.trim()) {
    usage('approve requires non-empty --mnemonic, --enrichment, and --qa notes');
  }
  if (record.review.corrections.some((correction) => correction.status !== 'resolved')) {
    usage('Resolve every requested correction before approval');
  }
  if (!record.extended) usage(`${roomId} has no extended room`);
  captureExtendedImage();
  record.review = {
    ...record.review,
    state: 'approved',
    mnemonic: { status: 'pass', notes: mnemonic.trim() },
    enrichment: { status: 'pass', notes: enrichment.trim() },
    qa: {
      parentContinuity: 'pass',
      spatialExtension: 'pass',
      characterAndPropIdentity: 'pass',
      technicalImage: 'pass',
      notes: qa.trim(),
    },
  };
} else {
  usage(`Unknown command: ${command}`);
}

writeExtensionRegistry(registry);
console.log(`${roomId}: ${record.extended?.generationState ?? 'one-room'}/${record.review.state}`);
