/**
 * The measured coordinates are data, and data rots quietly: a cue renamed in
 * the grammar, a plate republished under a new hash, a stray 120 in an x. None
 * of those throw at runtime — the dot simply goes back to a grammar zone, or
 * worse, points at nothing. So they are checked here against the two sources
 * that decide whether a coordinate still means anything: the catalog manifest
 * (does this plate revision still exist?) and the decoded room (does this cue?).
 */
import { describe, expect, it } from 'vitest';
import { CATALOG_MANIFEST } from '@linearbits/shared/assets/catalog-manifest-full';
import { PROBLEM_ROOM_SELECTION_POLICY } from '@linearbits/shared/assets/problem-room-selections';
import PLACEMENTS from '@/content/memoryRoomPlatePlacements.json';
import VARIANT_FACTS from '@/content/memoryRoomVariantFacts.json';
import { loadMemoryRoomSpec, memoryRoomSpecSummary } from '@/content/memoryRoomSpecs';
import { rawProblemMemoryRooms } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import { memoryRoomSceneSpecFromRoomSpec } from '@/surfaces/learning/learn/memory-room/decoder/specDecode';
import { memoryRoomPlateAlignment, memoryRoomPlateClaim } from './plateClaim';
import { resolveMemoryRoomScene } from '@/surfaces/learning/learn/memory-room/decoder/roomDecodeRegistry';

const table = PLACEMENTS as Record<string, Record<string, number[]>>;

const publishedKeys = new Set(Object.values(CATALOG_MANIFEST.assets).map((entry) => entry.key));

describe('memory-room plate placements', () => {
  it('covers a meaningful share of the published plates', () => {
    // New art lands before it is measured, and a repainted plate loses its old
    // coordinates. This floor catches a silent collapse of the remaining set.
    expect(Object.keys(table).length).toBeGreaterThan(
      Math.floor(PROBLEM_ROOM_SELECTION_POLICY.scope.roomsPublished * 0.19),
    );
  });

  it('is keyed by asset revisions the catalog still publishes', () => {
    const orphans = Object.keys(table).filter((key) => !publishedKeys.has(key));
    expect(orphans).toEqual([]);
  });

  it('keeps measurements for selected rooms, including unsorted Two Sum', () => {
    const selections = PROBLEM_ROOM_SELECTION_POLICY.selections;
    const visualCues = selections.filter((selection) => selection.selectedVariant === 'visual-cue');
    const measured = selections.filter((selection) => table[selection.selectedAssetKey]);
    expect(visualCues).toHaveLength(PROBLEM_ROOM_SELECTION_POLICY.scope.visualCueRoomsPublished);
    expect(measured.length).toBeGreaterThan(10);
    const twoSum = selections.find((selection) => selection.itemId === 'prep-arrays-two-sum');
    expect(twoSum?.selectedRoomId).toBe('problem');
    expect(table[twoSum!.selectedAssetKey]).toBeTruthy();
  });

  it('requires measured or revision-authored positions outside the approximate Design inventory', async () => {
    const missing: string[] = [];
    for (const selection of PROBLEM_ROOM_SELECTION_POLICY.selections) {
      for (const room of selection.publishedRooms) {
        if (table[room.assetKey]) continue;
        const authored = resolveMemoryRoomScene(room.logicalPath, room.assetKey);
        if (authored?.plateAlignment !== 'aligned' || !authored.hotspots.length) {
          // Design rooms and the new LRU alternate deliberately carry the
          // visible "Dots approximate" claim until their plates are measured.
          if (
            selection.itemId.startsWith('prep-design-') ||
            (selection.itemId === 'lru-cache-core' && room.roomId.startsWith('problem-alternate-'))
          ) {
            const spec = await loadMemoryRoomSpec(selection.itemId);
            expect(spec, selection.itemId).toBeTruthy();
            const scene = memoryRoomSceneSpecFromRoomSpec(spec!, {
              key: `${selection.itemId}:${room.roomId}`,
              assetPath: room.logicalPath,
              assetKey: room.assetKey,
              title: selection.title,
              roomName: room.roomId,
              kindLabel: 'Problem room',
              encoding: spec!.turn,
            });
            expect(memoryRoomPlateAlignment(scene).key, selection.itemId).toBe('legacy');
            expect(memoryRoomPlateClaim(scene, true).label, selection.itemId).toBe(
              'Authored · dots approximate',
            );
            continue;
          }
          missing.push(`${selection.itemId} ${room.roomId}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it('keys historical example corrections by published alternate revision', () => {
    const selected = new Set(
      PROBLEM_ROOM_SELECTION_POLICY.selections.map((selection) => selection.selectedAssetKey),
    );
    const bad = Object.keys(VARIANT_FACTS).filter(
      (key) => !publishedKeys.has(key) || selected.has(key),
    );
    expect(bad).toEqual([]);
  });

  it('holds two finite percentages per cue, inside the plate', () => {
    const bad: string[] = [];
    for (const [assetKey, cues] of Object.entries(table)) {
      for (const [cueId, point] of Object.entries(cues)) {
        const [x, y, standIn] = point;
        // `[x, y]`, or `[x, y, 0]` for a cue pinned to a stand-in. A third
        // element that is anything but 0 means the writer invented a shape the
        // reader does not know how to interpret.
        if (
          point.length < 2 ||
          point.length > 3 ||
          typeof x !== 'number' ||
          typeof y !== 'number'
        ) {
          bad.push(`${assetKey} ${cueId}: not a pair`);
          continue;
        }
        if (point.length === 3 && standIn !== 0) {
          bad.push(`${assetKey} ${cueId}: unknown third element ${standIn}`);
        }
        if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 100 || y < 0 || y > 100) {
          bad.push(`${assetKey} ${cueId}: ${x},${y}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it('marks a minority of cues as stand-ins, not most of them', () => {
    let cues = 0;
    let standIns = 0;
    for (const placements of Object.values(table)) {
      for (const point of Object.values(placements)) {
        cues += 1;
        if (point.length === 3) standIns += 1;
      }
    }
    // A cue pinned to a stand-in is an honest outcome for art that predates the
    // sentence, and later selected rooms are often workshop / classroom renders
    // that omit the framed climb print. A table where stand-ins are common
    // still means the pass stopped looking.
    expect(standIns / cues).toBeLessThan(0.12);
  });

  it('names cues the rooms on those plates actually have', async () => {
    const cuesByAsset = new Map<string, Set<string>>();
    for (const selection of PROBLEM_ROOM_SELECTION_POLICY.selections) {
      const itemId = selection.itemId;
      const summary = memoryRoomSpecSummary(itemId);
      if (!summary) continue;
      const spec = await loadMemoryRoomSpec(itemId);
      if (!spec) continue;
      for (const room of rawProblemMemoryRooms(
        itemId,
        selection.title,
        undefined,
        selection.courseId,
      )) {
        if (cuesByAsset.has(room.imageAssetKey)) continue;
        const scene = memoryRoomSceneSpecFromRoomSpec(spec, {
          key: `${itemId}:${room.id}`,
          assetPath: room.imageLogicalPath,
          assetKey: room.imageAssetKey,
          title: itemId,
          roomName: room.name,
          kindLabel: room.kind,
          encoding: spec.turn,
        });
        cuesByAsset.set(room.imageAssetKey, new Set(scene.hotspots.map((hotspot) => hotspot.id)));
      }
    }

    const unknown: string[] = [];
    const missingPublished: string[] = [];
    for (const [assetKey, cues] of Object.entries(table)) {
      const known = cuesByAsset.get(assetKey);
      // An asset with no decoded room at all is caught by the manifest test
      // above; here only a cue that its own room does not have is a failure.
      if (!known) continue;
      for (const cueId of Object.keys(cues)) {
        if (!known.has(cueId)) unknown.push(`${assetKey} ${cueId}`);
      }
      for (const cueId of known) {
        if (!Object.prototype.hasOwnProperty.call(cues, cueId)) {
          missingPublished.push(`${assetKey} ${cueId}`);
        }
      }
    }
    expect(unknown).toEqual([]);
    expect(missingPublished).toEqual([]);
  }, 60_000);

  it('does not stack two dots on the same spot', () => {
    const stacked: string[] = [];
    for (const [assetKey, cues] of Object.entries(table)) {
      const seen = new Map<string, string>();
      for (const [cueId, [x, y]] of Object.entries(cues)) {
        // Half a percent is well inside one dot's own glyph: two cues that
        // close are one clickable dot, and the buried one is unreachable.
        const bucket = `${Math.round((x ?? 0) * 2)}:${Math.round((y ?? 0) * 2)}`;
        const other = seen.get(bucket);
        if (other) stacked.push(`${assetKey}: ${other} / ${cueId}`);
        else seen.set(bucket, cueId);
      }
    }
    expect(stacked).toEqual([]);
  });

  it('keeps measured cue centers apart at full plate size', () => {
    const crowded: string[] = [];
    for (const [assetKey, cues] of Object.entries(table)) {
      const points = Object.entries(cues);
      for (let index = 0; index < points.length; index += 1) {
        const [firstId, first] = points[index]!;
        for (const [secondId, second] of points.slice(index + 1)) {
          if (
            Math.abs(first[0]! - second[0]!) * 13.76 < 24 &&
            Math.abs(first[1]! - second[1]!) * 7.68 < 24
          ) {
            crowded.push(`${assetKey}: ${firstId} / ${secondId}`);
          }
        }
      }
    }
    expect(crowded).toEqual([]);
  });
});
