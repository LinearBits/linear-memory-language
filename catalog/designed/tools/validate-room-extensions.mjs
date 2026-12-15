#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs';
import { loadRooms } from './lib.mjs';
import {
  EXPECTED_ROOM_COUNT,
  EXTENSION_REGISTRY_PATH,
  absoluteRegistryPath,
  imageContractProblems,
  registryPathFor,
  retiredRoomPairs,
  retiredSourcePaths,
  sha256File,
} from './room-extension-lib.mjs';

const strict = process.argv.includes('--strict') || process.argv.includes('--final');
const json = process.argv.includes('--json');
const showAll = process.argv.includes('--all');
const errors = [];
const flag = (roomId, rule, detail) => errors.push({ roomId, rule, detail });
const SHA256 = /^[a-f0-9]{64}$/;
const retired = retiredRoomPairs();
const retiredSources = retiredSourcePaths();

let registry;
try {
  registry = JSON.parse(readFileSync(EXTENSION_REGISTRY_PATH, 'utf8'));
} catch (error) {
  flag(null, 'registry-read', error.message);
  finish([], new Set());
}

const corpus = loadRooms();
const corpusIds = corpus.map((room) => room.id);
const corpusSet = new Set(corpusIds);
if (corpus.length !== EXPECTED_ROOM_COUNT) {
  flag(null, 'corpus-count', `rooms.json has ${corpus.length} entries, expected ${EXPECTED_ROOM_COUNT}`);
}
if (corpusSet.size !== corpus.length) {
  flag(null, 'corpus-duplicate', `rooms.json has ${corpus.length - corpusSet.size} duplicate roomId entries`);
}
if (registry?.schemaVersion !== 1) flag(null, 'schema-version', `expected 1, got ${registry?.schemaVersion}`);
if (registry?.contract?.expectedRooms !== EXPECTED_ROOM_COUNT) {
  flag(null, 'contract-count', `expectedRooms must be ${EXPECTED_ROOM_COUNT}`);
}

const records = registry?.rooms;
if (!records || Array.isArray(records) || typeof records !== 'object') {
  flag(null, 'registry-shape', 'rooms must be an object keyed by roomId');
  finish([], new Set());
}

const registryIds = Object.keys(records);
const registrySet = new Set(registryIds);
if (registryIds.length !== EXPECTED_ROOM_COUNT) {
  flag(null, 'registry-count', `registry has ${registryIds.length} room keys, expected ${EXPECTED_ROOM_COUNT}`);
}
for (const roomId of corpusIds) {
  if (!registrySet.has(roomId)) flag(roomId, 'coverage-missing', 'roomId is missing from the registry');
}
for (const roomId of registryIds) {
  if (!corpusSet.has(roomId)) flag(roomId, 'coverage-extra', 'roomId is not present in rooms.json');
}

const extendedHashes = new Map();
const approved = new Set();
const incomplete = [];
for (const spec of corpus) {
  const record = records[spec.id];
  if (!record) continue;
  if (record.roomId !== spec.id) flag(spec.id, 'room-id', `entry roomId is ${JSON.stringify(record.roomId)}`);
  if (record.setting !== spec.setting) flag(spec.id, 'setting', `expected ${spec.setting}, got ${record.setting}`);
  if (record.kit !== spec.kit) flag(spec.id, 'kit', `expected ${spec.kit}, got ${record.kit}`);
  const oneRoom = record.decision === 'one-room';
  if (!['extend', 'correct-and-extend', 'one-room'].includes(record.decision)) {
    flag(spec.id, 'decision', 'must be extend, correct-and-extend, or one-room');
  }

  const roomPrefix = `problems/${spec.setting}/${spec.kit}/${spec.id}/`;
  const recordedPath = (pathname) =>
    typeof pathname === 'string' && pathname.startsWith(roomPrefix) && pathname.endsWith('.png') ? pathname : null;
  const expectedParent = recordedPath(record.parent?.path) ?? registryPathFor(spec, 'parent');
  const expectedExtended = recordedPath(record.extended?.path) ?? registryPathFor(spec, 'extended');
  const parentRetired = retired.has(`${spec.id}/problem`);
  const extendedRetired = oneRoom || retired.has(`${spec.id}/problem-extended`);
  if (parentRetired && record.parent !== undefined) {
    flag(spec.id, 'parent-retired', 'retired parent metadata must be removed');
  } else if (!parentRetired && record.parent?.path !== expectedParent) {
    flag(spec.id, 'parent-path', `expected ${expectedParent}, got ${record.parent?.path}`);
  } else if (!parentRetired && retiredSources.has(expectedParent)) {
    flag(spec.id, 'parent-retired', `parent source is retired: ${expectedParent}`);
  }
  if (oneRoom && record.extended !== undefined) {
    flag(spec.id, 'extended', 'a one-room record has no extended room');
  } else if (extendedRetired && record.extended !== undefined) {
    flag(spec.id, 'extended-retired', 'retired extension metadata must be removed');
  } else if (!extendedRetired && record.extended?.path !== expectedExtended) {
    flag(spec.id, 'extended-path', `expected ${expectedExtended}, got ${record.extended?.path}`);
  } else if (!extendedRetired && retiredSources.has(expectedExtended)) {
    flag(spec.id, 'extended-retired', `extended source is retired: ${expectedExtended}`);
  }

  const parentAbsolute = absoluteRegistryPath(expectedParent);
  let parentHash = null;
  if (parentRetired) {
    if (strict && existsSync(parentAbsolute)) flag(spec.id, 'parent-source-retired', expectedParent);
  } else if (!existsSync(parentAbsolute)) {
    flag(spec.id, 'parent-missing', expectedParent);
  } else {
    for (const detail of imageContractProblems(parentAbsolute)) flag(spec.id, 'parent-image', detail);
    parentHash = sha256File(parentAbsolute);
    if (!SHA256.test(record.parent?.sha256 ?? '')) {
      flag(spec.id, 'parent-hash-format', 'parent sha256 must be 64 lowercase hexadecimal characters');
    } else if (record.parent.sha256 !== parentHash) {
      flag(spec.id, 'parent-hash', `registry ${record.parent.sha256}, actual ${parentHash}`);
    }
  }

  if (!extendedRetired && !['pending', 'complete'].includes(record.extended?.generationState)) {
    flag(spec.id, 'generation-state', 'must be pending or complete');
  }
  if (!['pending', 'needs-correction', 'approved'].includes(record.review?.state)) {
    flag(spec.id, 'review-state', 'must be pending, needs-correction, or approved');
  }

  const completed = !extendedRetired && (record.extended?.generationState === 'complete' || record.review?.state === 'approved');
  if (completed) {
    const extendedAbsolute = absoluteRegistryPath(expectedExtended);
    if (!existsSync(extendedAbsolute)) {
      flag(spec.id, 'extended-missing', expectedExtended);
    } else {
      for (const detail of imageContractProblems(extendedAbsolute, { allowResize: record.extended?.allowResize === true })) flag(spec.id, 'extended-image', detail);
      const extendedHash = sha256File(extendedAbsolute);
      if (!SHA256.test(record.extended?.sha256 ?? '')) {
        flag(spec.id, 'extended-hash-format', 'extended sha256 must be 64 lowercase hexadecimal characters');
      } else if (record.extended.sha256 !== extendedHash) {
        flag(spec.id, 'extended-hash', `registry ${record.extended.sha256}, actual ${extendedHash}`);
      }
      if (parentHash && extendedHash === parentHash) {
        flag(spec.id, 'extended-identical', 'extended room is byte-identical to its parent');
      }
      const duplicate = extendedHashes.get(extendedHash);
      if (duplicate) {
        flag(spec.id, 'extended-duplicate', `same extended image hash as ${duplicate}`);
        flag(duplicate, 'extended-duplicate', `same extended image hash as ${spec.id}`);
      } else {
        extendedHashes.set(extendedHash, spec.id);
      }
    }
  }
  if (extendedRetired && strict && existsSync(absoluteRegistryPath(expectedExtended))) {
    flag(spec.id, 'extended-source-retired', expectedExtended);
  }

  if (record.review?.state === 'approved') {
    approved.add(spec.id);
    if (!extendedRetired && record.extended?.generationState !== 'complete') {
      flag(spec.id, 'approval-generation', 'approved review requires generationState complete');
    }
    requireReviewPass(spec.id, 'mnemonic', record.review?.mnemonic);
    requireReviewPass(spec.id, 'enrichment', record.review?.enrichment);
    if (oneRoom) continue;
    if (!Array.isArray(record.review?.corrections)) {
      flag(spec.id, 'corrections', 'corrections must be an array');
    } else {
      for (const [index, correction] of record.review.corrections.entries()) {
        if (!correction?.note?.trim()) flag(spec.id, 'correction-note', `correction ${index + 1} has no note`);
        if (correction?.status !== 'resolved') {
          flag(spec.id, 'correction-open', `correction ${index + 1} is not resolved`);
        }
      }
    }
    for (const field of ['parentContinuity', 'spatialExtension', 'characterAndPropIdentity', 'technicalImage']) {
      if (record.review?.qa?.[field] !== 'pass') flag(spec.id, `qa-${field}`, 'approved review requires pass');
    }
    if (!record.review?.qa?.notes?.trim()) flag(spec.id, 'qa-notes', 'approved review requires non-empty QA notes');
  } else {
    incomplete.push(spec.id);
  }
}

finish(incomplete, approved);

function requireReviewPass(roomId, field, value) {
  if (value?.status !== 'pass') flag(roomId, `review-${field}`, 'approved review requires pass');
  if (!value?.notes?.trim()) flag(roomId, `review-${field}-notes`, 'approved review requires non-empty notes');
}

function finish(incomplete, approved) {
  const summary = {
    corpus: EXPECTED_ROOM_COUNT,
    registry: registry?.rooms && !Array.isArray(registry.rooms) ? Object.keys(registry.rooms).length : 0,
    generated: registry?.rooms && !Array.isArray(registry.rooms)
      ? Object.values(registry.rooms).filter((record) => record?.extended?.generationState === 'complete' || record?.decision === 'one-room').length
      : 0,
    approved: approved.size,
    incomplete: incomplete.length,
    errors: errors.length,
    mode: strict ? 'strict' : 'progress',
  };

  if (json) {
    console.log(JSON.stringify({ summary, incomplete, errors }, null, 1));
  } else {
    console.log(
      `room extensions: registry ${summary.registry}/${summary.corpus} · generated ${summary.generated}/${summary.corpus} · approved ${summary.approved}/${summary.corpus} · errors ${summary.errors} · ${summary.mode}`,
    );
    const shownIncomplete = showAll ? incomplete : incomplete.slice(0, 20);
    if (shownIncomplete.length) console.log(`incomplete (${incomplete.length}): ${shownIncomplete.join(', ')}`);
    if (!showAll && incomplete.length > shownIncomplete.length) {
      console.log(`… ${incomplete.length - shownIncomplete.length} more; use --all or --json for the full list`);
    }
    for (const error of errors.slice(0, showAll ? errors.length : 60)) {
      console.log(`- ${error.roomId ?? 'registry'} · ${error.rule}: ${error.detail}`);
    }
    if (!showAll && errors.length > 60) console.log(`… ${errors.length - 60} more errors; use --all or --json`);
  }

  if (errors.length) process.exit(1);
  if (strict && approved.size !== EXPECTED_ROOM_COUNT) process.exit(2);
  process.exit(0);
}
