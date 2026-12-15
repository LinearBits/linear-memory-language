import { describe, expect, it } from 'vitest';
import { MEMORY_ROOM_LEXICON } from '@/content/_generated/memoryRoomLexicon';
import { loadMemoryRoomSpec, memoryRoomSpecSummary } from '@/content/memoryRoomSpecs';
import { loadCipherArt } from '@/content/cipherArt';
import type {
  MemoryRoomPayload,
  MemoryRoomReferencedLexicon,
  MemoryRoomSpec,
  MemoryRoomSpecSummary,
} from '@/lib/memory/roomSpec';
import { comparePayloads, kinshipVerdict, sharedSigns, type CompareRow } from './roomKinship';

const LEXICON: MemoryRoomReferencedLexicon = {
  version: 'test',
  settings: [
    { id: 'pantry-run', name: 'Pantry run', structure: 'Array / list' },
    { id: 'key-cabinet', name: 'Key cabinet', structure: 'Hash map / set' },
  ],
  beacons: [
    { id: 'long-arms', name: 'Long arms', family: 'pointers', meaning: 'Two ends walk inward.' },
  ],
  props: [{ id: 'output-bench', group: 'output', idea: 'Collect the answers.' }],
  characters: [
    { id: 'ness', name: 'Ness', kind: 'human' },
    { id: 'bruno', name: 'Bruno', kind: 'human' },
    { id: 'gigabyte', name: 'Gigabyte', kind: 'owner' },
  ],
};

const BASE: MemoryRoomSpecSummary = {
  id: 'room-a',
  shard: 'pantry-run',
  setting: 'pantry-run',
  kit: 'long-arms',
  turn: 'sum too big, right steps in',
  owner: null,
  beacon: 'long-arms',
  performers: ['ness'],
  cast: ['ness'],
  register: 'steady craft',
  intensity: 'subtle',
  climbKey: 'O(n)',
  props: [],
  modifiers: [],
  witness: null,
  hasNull: false,
  hasTrap: true,
  rug: { color: 'green', stripes: 1, difficulty: 'Easy' },
};

function room(summary: Partial<MemoryRoomSpecSummary> = {}): MemoryRoomPayload {
  const merged = { ...BASE, ...summary };
  return {
    itemId: merged.id,
    spec: {} as MemoryRoomSpec,
    summary: merged,
    referencedLexicon: LEXICON,
  };
}

function verdictOf(a: MemoryRoomPayload, b: MemoryRoomPayload) {
  return kinshipVerdict(comparePayloads(a, b));
}

describe('comparePayloads', () => {
  it('lays out the nine axes in reading order, naming values from the lexicon', () => {
    const rows = comparePayloads(room(), room({ id: 'room-b', cast: ['bruno', 'ness'] }));
    expect(rows.map((row) => row.axis)).toEqual([
      'anchor',
      'setting',
      'kit',
      'starring',
      'register',
      'climb',
      'difficulty',
      'props',
      'modifiers',
    ]);
    const byAxis = new Map(rows.map((row) => [row.axis, row]));
    expect(byAxis.get('anchor')).toMatchObject({ left: 'Long arms', same: true });
    expect(byAxis.get('setting')).toMatchObject({ left: 'Pantry run', same: true });
    expect(byAxis.get('difficulty')).toMatchObject({ left: 'Easy · 1 border stripe', same: true });
    expect(byAxis.get('starring')).toMatchObject({
      left: 'Ness',
      right: 'Bruno, Ness',
      same: false,
    });
  });
});

describe('kinshipVerdict (§13 two-cue test)', () => {
  it('holds rooms that share an anchor to two of setting, kit and starring', () => {
    // Same beacon, setting and kit: only the cast separates them.
    const blur = verdictOf(room(), room({ id: 'room-b', cast: ['ness', 'bruno'] }));
    expect(blur).toMatchObject({ sharesAnchor: true, corpusDifferences: 1, passes: false });

    // Differing on everything outside the corpus axes does not rescue it.
    const stillBlur = verdictOf(
      room(),
      room({
        id: 'room-b',
        cast: ['bruno'],
        register: 'comic chaos',
        climbKey: 'O(n²)',
        props: ['output-bench'],
        rug: { color: 'red', stripes: 3, difficulty: 'Hard' },
      }),
    );
    expect(stillBlur).toMatchObject({ sharesAnchor: true, corpusDifferences: 1, passes: false });
    expect(stillBlur.differences).toBe(5);

    const distinct = verdictOf(
      room(),
      room({ id: 'room-b', setting: 'key-cabinet', cast: ['bruno'] }),
    );
    expect(distinct).toMatchObject({ sharesAnchor: true, corpusDifferences: 2, passes: true });
  });

  it('holds every other pair to three differing axes overall', () => {
    const other = { id: 'room-b', beacon: 'too-hot-too-cold' };
    expect(verdictOf(room(), room({ ...other, climbKey: 'O(log n)' }))).toMatchObject({
      sharesAnchor: false,
      differences: 2,
      passes: false,
    });
    expect(
      verdictOf(room(), room({ ...other, climbKey: 'O(log n)', register: 'quiet suspense' })),
    ).toMatchObject({ sharesAnchor: false, differences: 3, passes: true });
  });

  it('reads an owner room by its owner, never by an absent beacon', () => {
    const owned = room({ beacon: null, owner: 'gigabyte', kit: 'gigabyte' });
    const rows = comparePayloads(owned, room({ id: 'room-b', beacon: null, owner: 'gigabyte' }));
    expect(rows[0]).toMatchObject({ left: 'Gigabyte (owner)', same: true });
  });

  it('names the differing axes in row order', () => {
    const verdict = verdictOf(
      room(),
      room({ id: 'room-b', modifiers: ['sorting'], cast: ['bruno'], climbKey: 'O(1)' }),
    );
    expect(verdict.differing).toEqual(['starring', 'climb', 'modifiers']);
  });

  it('fails an empty comparison, as the room comparison always has', () => {
    const rows: CompareRow[] = [];
    expect(kinshipVerdict(rows)).toEqual({
      passes: false,
      sharesAnchor: false,
      differences: 0,
      corpusDifferences: 0,
      differing: [],
    });
  });

  it('flags the corpus pair the house actually holds', async () => {
    const payloadFor = async (id: string): Promise<MemoryRoomPayload> => ({
      itemId: id,
      spec: (await loadMemoryRoomSpec(id))!,
      summary: memoryRoomSpecSummary(id)!,
      referencedLexicon: MEMORY_ROOM_LEXICON,
    });
    const verdict = verdictOf(
      await payloadFor('two-sum-sorted'),
      await payloadFor('three-sum-core'),
    );
    expect(verdict).toMatchObject({ sharesAnchor: true, passes: false });
    expect(verdict.differing).toContain('starring');
  });
});

describe('sharedSigns', () => {
  it('lists what both rooms hold, each with its lane and public art key', async () => {
    const signs = sharedSigns(
      room({
        props: ['skipped-lid', 'output-bench'],
        modifiers: ['Frequency counting', 'sorting'],
      }),
      room({ id: 'room-b', props: ['output-bench'], modifiers: ['counting'] }),
    );
    expect(signs).toEqual([
      {
        lane: 'door',
        kind: 'setting',
        id: 'pantry-run',
        label: 'Pantry run',
        artKey: 'setting/pantry-run',
      },
      {
        lane: 'act',
        kind: 'beacon',
        id: 'long-arms',
        label: 'Long arms',
        artKey: 'beacon/long-arms',
      },
      {
        lane: 'data',
        kind: 'prop',
        id: 'output-bench',
        label: 'output bench',
        artKey: 'prop/output-bench',
      },
      {
        lane: 'data',
        kind: 'modifier',
        id: 'counting',
        label: 'counting',
        artKey: 'modifier/frequency-counting',
      },
      { lane: 'room', kind: 'climb', id: 'one-straight-run', label: 'O(n)', artKey: null },
      {
        lane: 'room',
        kind: 'register',
        id: 'steady-craft',
        label: 'steady craft',
        artKey: 'tone/steady-craft',
      },
    ]);
    const manifest = await loadCipherArt();
    for (const sign of signs) {
      if (sign.artKey) expect(manifest[sign.artKey], sign.artKey).toBeDefined();
    }
  });

  it('gives an owner its name and no cipher art', () => {
    const owned = { beacon: null, owner: 'gigabyte', kit: 'gigabyte' };
    const signs = sharedSigns(room(owned), room({ id: 'room-b', ...owned }));
    expect(signs.find((sign) => sign.kind === 'owner')).toEqual({
      lane: 'act',
      kind: 'owner',
      id: 'gigabyte',
      label: 'Gigabyte',
      artKey: null,
    });
    expect(signs.some((sign) => sign.kind === 'beacon')).toBe(false);
  });

  it('shares nothing the two rooms do not both hold', () => {
    const signs = sharedSigns(
      room({ modifiers: ['visited'] }),
      room({
        id: 'room-b',
        setting: 'key-cabinet',
        beacon: 'too-hot-too-cold',
        climbKey: 'O(log n)',
        register: 'warm triumph',
        props: ['output-bench'],
        modifiers: ['reversal'],
      }),
    );
    expect(signs).toEqual([]);
  });
});
