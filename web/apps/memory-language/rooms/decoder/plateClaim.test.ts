import { describe, expect, it } from 'vitest';
import { memoryRoomPlateAlignment, memoryRoomPlateClaim } from './plateClaim';
import type {
  MemoryRoomHotspot,
  MemoryRoomSceneSpec,
} from '@/surfaces/learning/learn/memory-room/decoder/types';

function spec(
  plateAlignment: MemoryRoomSceneSpec['plateAlignment'],
  hotspots: readonly MemoryRoomHotspot[],
): MemoryRoomSceneSpec {
  return {
    key: 'two-sum:plate',
    assetPath: 'memory-scenes/problems/arrays/two-sum.webp',
    title: 'Two Sum',
    roomName: 'The Ledger Room',
    kindLabel: 'Problem room',
    encoding: 'Dash checks the ledger before every step.',
    grammar: 'v2.0',
    verification: 'authored',
    status: 'verified',
    ...(plateAlignment ? { plateAlignment } : {}),
    characters: [],
    facts: [],
    hotspots,
  };
}

const dot = (id: string, placement?: MemoryRoomHotspot['placement']): MemoryRoomHotspot => ({
  id,
  label: id,
  x: 50,
  y: 50,
  detail: id,
  ...(placement ? { placement } : {}),
});

describe('memoryRoomPlateAlignment', () => {
  it('upgrades a legacy plate whose every dot was read off it to "measured"', () => {
    const alignment = memoryRoomPlateAlignment(
      spec('legacy', [dot('a', 'measured'), dot('b', 'authored')]),
    );
    expect(alignment.key).toBe('measured');
    expect(alignment.label).toBe('Mapped to this painting');
    expect(alignment.derived).toBe(false);
  });

  it('keeps a legacy plate approximate while any dot still sits on a grammar zone', () => {
    const alignment = memoryRoomPlateAlignment(
      spec('legacy', [dot('a', 'measured'), dot('b', 'derived')]),
    );
    expect(alignment.key).toBe('legacy');
    expect(alignment.derived).toBe(true);
  });

  it('reads the spec verdict straight for aligned and unpublished plates', () => {
    expect(memoryRoomPlateAlignment(spec('aligned', [dot('a')])).key).toBe('aligned');
    expect(memoryRoomPlateAlignment(spec(undefined, [])).key).toBe('unknown');
  });
});

describe('memoryRoomPlateClaim', () => {
  it('never claims a photo check for a room whose spec is still in test', () => {
    const unreviewed = {
      ...spec('unknown', []),
      status: 'needs-review',
      publicationState: 'test',
    } satisfies MemoryRoomSceneSpec;
    expect(memoryRoomPlateClaim(unreviewed, true)).toMatchObject({
      verified: false,
      label: 'Authored · unreviewed',
    });
    expect(
      memoryRoomPlateClaim({ ...spec('aligned', []), publicationState: 'test' }, true).verified,
    ).toBe(false);
  });

  it('verifies only an authored room on a signed-off plate', () => {
    expect(memoryRoomPlateClaim(spec('aligned', []), true)).toMatchObject({
      verified: true,
      label: 'Authored · photo verified',
    });
    expect(memoryRoomPlateClaim(spec('aligned', []), false)).toMatchObject({
      verified: false,
      label: 'Needs photo review',
    });
    expect(
      memoryRoomPlateClaim({ ...spec('unknown', []), status: 'needs-review' }, true),
    ).toMatchObject({
      verified: false,
      label: 'Needs photo review',
    });
    expect(memoryRoomPlateClaim(spec('legacy', [dot('a', 'measured')]), true).label).toBe(
      'Authored · dots on plate',
    );
    expect(memoryRoomPlateClaim(spec('legacy', [dot('a')]), true).label).toBe(
      'Authored · dots approximate',
    );
  });
});
