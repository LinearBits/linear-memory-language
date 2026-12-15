#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs';
import { loadPendingRoomRevisions, loadRooms } from './lib.mjs';
import {
  VISUAL_CUE_REVIEW_PATH,
  IMAGE_CONTRACT,
  absoluteRegistryPath,
  imageContractProblems,
  inspectPng,
  retiredSourcePaths,
  sha256File,
} from './room-extension-lib.mjs';

const retiredSources = retiredSourcePaths();

const strict = process.argv.includes('--strict') || process.argv.includes('--final');
const json = process.argv.includes('--json');
const onlyRoomIdsArg = process.argv.find((arg) => arg.startsWith('--only-room-ids='));
const onlyRoomIds = onlyRoomIdsArg
  ? new Set(onlyRoomIdsArg.slice('--only-room-ids='.length).split(',').filter(Boolean))
  : null;
const errors = [];
const flag = (roomId, rule, detail) => errors.push({ roomId, rule, detail });

let registry;
try {
  registry = JSON.parse(readFileSync(VISUAL_CUE_REVIEW_PATH, 'utf8'));
} catch (error) {
  flag(null, 'registry-read', error.message);
  finish(0, 0, 0);
}

if (registry?.schemaVersion !== 1) flag(null, 'schema-version', `expected 1, got ${registry?.schemaVersion}`);
if (registry?.contract?.defaultPublicationState !== 'excluded') {
  flag(null, 'default-policy', 'defaultPublicationState must be excluded');
}
if (registry?.contract?.publishableState !== 'approved') {
  flag(null, 'publishable-state', 'publishableState must be approved');
}

const rooms = loadRooms();
const roomById = new Map(rooms.map((room) => [room.id, room]));
for (const roomId of onlyRoomIds ?? []) {
  if (!roomById.has(roomId)) flag(roomId, 'unknown-room', 'roomId is not present in rooms.json');
}
const reviews = registry?.reviews;
if (!reviews || Array.isArray(reviews) || typeof reviews !== 'object') {
  flag(null, 'registry-shape', 'reviews must be an object keyed by roomId');
  finish(0, 0, 0);
}

// Held-back reviews are checked like published ones but are not publication candidates.
const pendingReviews = Object.entries(loadPendingRoomRevisions().rooms ?? {})
  .map(([roomId, pending]) => [roomId, pending.visualCueReview]).filter(([, record]) => record);
const reviewSets = [
  ...rooms.map((room) => ({ room, record: reviews[room.id], pending: false })),
  ...pendingReviews.map(([roomId, record]) => ({ room: roomById.get(roomId), record, pending: true, roomId })),
];
const sources = [];
for (const { room, record, pending, roomId } of reviewSets) {
  if (!room) {
    flag(roomId, 'pending-room', 'a pending review must revise a published room');
    continue;
  }
  if (onlyRoomIds && !onlyRoomIds.has(room.id)) continue;
  if (!record) continue;
  for (const review of [record, record.replacement].filter(Boolean)) {
    const imagePath = review.imagePath;
    const promptPath = review.promptPath;
    const prefix = `problems/${room.setting}/${room.kit}/${room.id}/variants/`;
    const validImagePath = typeof imagePath === 'string' && imagePath.startsWith(prefix) &&
      /^room-[a-z0-9][a-z0-9.-]*\.png$/.test(imagePath.slice(prefix.length));
    const validPromptPath = typeof promptPath === 'string' && promptPath.startsWith(prefix) &&
      /^prompt-[a-z0-9][a-z0-9.-]*\.md$/.test(promptPath.slice(prefix.length));
    if (!validImagePath || !validPromptPath) {
      flag(room.id, 'source-path', 'cue image or prompt is outside its room variants');
      continue;
    }
    const retiredByReview = review.state === 'rejected'
      && (review.reasonCodes?.includes('retired-by-user-review') || retiredSources.has(imagePath));
    if (!retiredByReview && !existsSync(absoluteRegistryPath(imagePath))) flag(room.id, 'source-missing', imagePath);
    sources.push({ room, imagePath, promptPath, review, pending });
  }
  if (record.replacement && record.state !== 'rejected') {
    flag(room.id, 'replacement-original-state', 'replacement requires a rejected original');
  }
}
const publishedSources = sources.filter((source) => !source.pending).length;
if (!onlyRoomIds && registry.contract?.expectedSources !== publishedSources) {
  flag(null, 'source-count', `expectedSources ${registry.contract?.expectedSources}, found ${publishedSources}`);
}

let approved = 0;
let rejected = 0;
for (const { room, imagePath, promptPath, review } of sources) {
  if (!review) {
    flag(room.id, 'review-missing', imagePath);
    continue;
  }
  if (review.roomId !== room.id) flag(room.id, 'room-id', `got ${JSON.stringify(review.roomId)}`);
  if (review.imagePath !== imagePath) flag(room.id, 'image-path', `expected ${imagePath}, got ${review.imagePath}`);
  if (review.promptPath !== promptPath) flag(room.id, 'prompt-path', `expected ${promptPath}, got ${review.promptPath}`);
  const imageAbsolute = absoluteRegistryPath(imagePath);
  const promptAbsolute = absoluteRegistryPath(promptPath);
  const retiredByReview = review.state === 'rejected'
    && (review.reasonCodes?.includes('retired-by-user-review') || retiredSources.has(imagePath));
  const rejectedWithoutPrompt = review.state === 'rejected'
    && review.reasonCodes?.includes('prompt-provenance-missing')
    && review.promptSha256 === null
    && review.grammarVersion === null;
  if (!rejectedWithoutPrompt && !retiredByReview) {
    for (const detail of reviewedImageContractProblems(imageAbsolute, review.grammarVersion)) {
      flag(room.id, 'image-contract', detail);
    }
  }
  if (!existsSync(promptAbsolute)) {
    if (!rejectedWithoutPrompt && !retiredByReview) flag(room.id, 'prompt-missing', promptPath);
  } else if (!rejectedWithoutPrompt && !retiredByReview && review.promptSha256 !== sha256File(promptAbsolute)) {
    flag(room.id, 'prompt-hash', 'review is not bound to the current prompt');
  }
  if (!retiredByReview && existsSync(imageAbsolute) && review.imageSha256 !== sha256File(imageAbsolute)) {
    flag(room.id, 'image-hash', 'review is not bound to the current image');
  }
  if (!['v2.2', 'v2.6', 'v2.15', 'v2.17', 'v3.1'].includes(review.grammarVersion) && !rejectedWithoutPrompt) {
    flag(room.id, 'grammar-version', 'must be a reviewed grammar version');
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(review.reviewedAt ?? '')) flag(room.id, 'reviewed-at', 'must be YYYY-MM-DD');
  if (!review.notes?.trim()) flag(room.id, 'notes', 'must be non-empty');
  if (review.state === 'approved') {
    const metadata = review.metadata;
    const metadataKeys = metadata && typeof metadata === 'object' && !Array.isArray(metadata)
      ? Object.keys(metadata).sort().join(',')
      : '';
    if (!metadata || Array.isArray(metadata) || typeof metadata !== 'object'
      || !['enrichment,mnemonic', 'characters,enrichment,mnemonic'].includes(metadataKeys)
      || (Object.hasOwn(metadata, 'characters') && !Array.isArray(metadata.characters))
      || typeof metadata.mnemonic !== 'string' || !metadata.mnemonic.trim()
      || typeof metadata.enrichment !== 'string' || !metadata.enrichment.trim()) {
      flag(room.id, 'metadata', 'approved cues require mnemonic and enrichment');
    }
    approved += 1;
  } else if (review.state === 'rejected') {
    rejected += 1;
    if (!Array.isArray(review.reasonCodes) || !review.reasonCodes.length) {
      flag(room.id, 'reason-codes', 'rejected cues require at least one reason code');
    }
  } else {
    flag(room.id, 'state', 'must be approved or rejected');
  }
}

for (const roomId of Object.keys(reviews)) {
  if (!roomById.has(roomId)) flag(roomId, 'review-extra', 'roomId is not present in rooms.json');
}

finish(sources.length, approved, rejected);

function reviewedImageContractProblems(imagePath, grammarVersion) {
  if (!['v2.15', 'v2.17', 'v3.1'].includes(grammarVersion) && !/\/room-audit-scene-texture-v\d+\.png$/.test(imagePath)) {
    return imageContractProblems(imagePath);
  }
  try {
    const image = inspectPng(imagePath);
    const issues = [];
    if (image.width < IMAGE_CONTRACT.width || image.height < IMAGE_CONTRACT.height ||
      Math.abs(image.width / image.height - IMAGE_CONTRACT.width / IMAGE_CONTRACT.height) > 0.03) {
      issues.push(`source ${image.width}x${image.height} must cover the 1376x768 16:9 export`);
    }
    if (image.bitDepth !== IMAGE_CONTRACT.bitDepth || image.colorType !== IMAGE_CONTRACT.colorType) {
      issues.push('source must be an 8-bit RGB PNG');
    }
    return issues;
  } catch (error) {
    return [error.message];
  }
}

function finish(sources, approved, rejected) {
  const summary = { sources, reviewed: approved + rejected, approved, rejected, errors: errors.length, mode: strict ? 'strict' : 'progress' };
  if (json) console.log(JSON.stringify({ summary, errors }, null, 1));
  else {
    console.log(`visual cues: sources ${sources} · reviewed ${summary.reviewed} · approved ${approved} · rejected ${rejected} · errors ${errors.length} · ${summary.mode}`);
    for (const error of errors.slice(0, 60)) console.log(`- ${error.roomId ?? 'registry'} · ${error.rule}: ${error.detail}`);
  }
  if (errors.length) process.exit(1);
  if (strict && summary.reviewed !== sources) process.exit(2);
  process.exit(0);
}
