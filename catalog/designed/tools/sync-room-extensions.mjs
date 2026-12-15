#!/usr/bin/env node
import { existsSync } from 'node:fs';
import { loadRooms } from './lib.mjs';
import {
  EXPECTED_ROOM_COUNT,
  EXTENSION_REGISTRY_PATH,
  IMAGE_CONTRACT,
  absoluteRegistryPath,
  readExtensionRegistry,
  registryPathFor,
  retiredRoomPairs,
  retiredSourcePaths,
  sha256File,
  writeExtensionRegistry,
} from './room-extension-lib.mjs';

const PILOT_ID = 'imp-25-critical-connections-in-a-network';

function pendingReview() {
  return {
    state: 'pending',
    mnemonic: { status: 'pending', notes: '' },
    corrections: [],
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

function approvedPilotReview() {
  return {
    state: 'approved',
    mnemonic: {
      status: 'pass',
      notes: 'Approved pilot: the original algorithm mnemonic remains inferable in the extended room.',
    },
    corrections: [],
    enrichment: {
      status: 'pass',
      notes: 'Approved pilot: added depth and scene support preserve the parent room instead of replacing it.',
    },
    qa: {
      parentContinuity: 'pass',
      spatialExtension: 'pass',
      characterAndPropIdentity: 'pass',
      technicalImage: 'pass',
      notes: 'Pilot approval recorded; PNG dimensions, mode, hashes, and parent difference are enforced by the validator.',
    },
  };
}

const rooms = loadRooms();
if (rooms.length !== EXPECTED_ROOM_COUNT) {
  throw new Error(`Refusing to sync: rooms.json has ${rooms.length} rooms, expected ${EXPECTED_ROOM_COUNT}`);
}

const previous = readExtensionRegistry();
const retired = retiredRoomPairs();
const retiredSources = retiredSourcePaths();
// A recorded path is kept while its file exists; otherwise the default path is derived again.
const recordedPath = (pathname) =>
  typeof pathname === 'string' && !retiredSources.has(pathname) && existsSync(absoluteRegistryPath(pathname)) ? pathname : null;
const records = {};
for (const spec of rooms) {
  const previousRecord = previous?.rooms?.[spec.id];
  const defaultReview = spec.id === PILOT_ID ? approvedPilotReview() : pendingReview();
  const decision = previousRecord?.decision ?? 'extend';
  const parentPath = recordedPath(previousRecord?.parent?.path) ?? registryPathFor(spec, 'parent');
  const parentRetired = retired.has(`${spec.id}/problem`) || retiredSources.has(parentPath);
  const parentAbsolute = absoluteRegistryPath(parentPath);
  if (!parentRetired && !existsSync(parentAbsolute)) throw new Error(`Missing parent room: ${parentPath}`);

  const entry = {
    roomId: spec.id,
    setting: spec.setting,
    kit: spec.kit,
    decision,
  };
  if (!parentRetired) {
    entry.parent = {
      ...previousRecord?.parent,
      path: parentPath,
      sha256: sha256File(parentAbsolute),
    };
  }
  if (decision !== 'one-room') {
    const extendedPath = recordedPath(previousRecord?.extended?.path) ?? registryPathFor(spec, 'extended');
    const extendedRetired = retired.has(`${spec.id}/problem-extended`) || retiredSources.has(extendedPath);
    const extendedAbsolute = absoluteRegistryPath(extendedPath);
    const extendedExists = !extendedRetired && existsSync(extendedAbsolute);
    if (!extendedRetired) {
      entry.extended = {
        ...previousRecord?.extended,
        path: extendedPath,
        sha256: extendedExists ? sha256File(extendedAbsolute) : null,
        generationState: extendedExists ? 'complete' : 'pending',
      };
    }
  }
  entry.review = previousRecord?.review ?? defaultReview;
  const previousExtendedHash = previousRecord?.extended?.sha256;
  if (entry.extended?.sha256 && previousExtendedHash && entry.extended.sha256 !== previousExtendedHash) {
    entry.review = { ...pendingReview(), corrections: entry.review.corrections ?? [] };
  }
  records[spec.id] = entry;
}

writeExtensionRegistry({
  schemaVersion: 1,
  contract: {
    expectedRooms: EXPECTED_ROOM_COUNT,
    parentFilename: 'room.png',
    extendedFilename: 'variants/room-extended.png',
    image: {
      width: IMAGE_CONTRACT.width,
      height: IMAGE_CONTRACT.height,
      bitDepth: IMAGE_CONTRACT.bitDepth,
      colorModel: IMAGE_CONTRACT.colorModel,
    },
  },
  rooms: records,
});

console.log(`room-extension registry: ${rooms.length} rooms -> ${EXTENSION_REGISTRY_PATH}`);
