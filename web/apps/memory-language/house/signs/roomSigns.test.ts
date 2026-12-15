import { beforeAll, describe, expect, it } from 'vitest';
import { MEMORY_LANGUAGE_CIPHER_ART } from '@/content/_generated/memoryLanguageCipherArt';
import { MEMORY_ROOM_LEXICON } from '@/content/_generated/memoryRoomLexicon';
import { loadMemoryRoomSpec, memoryRoomSpecSummary } from '@/content/memoryRoomSpecs';
import { OWNER_GLYPHS, TONE_SWATCHES } from '@/lib/memory/memoryLanguageGlyphs';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import { memoryRoomSceneSpecFromRoomSpec } from '@/surfaces/learning/learn/memory-room/decoder/specDecode';
import { orderedFacts, type MemoryRoomSceneSpec } from '../../rooms/houseConsole';
import { buildRoomSigns, linesMentionText, signForFocus, type RoomSign } from './roomSigns';

type Room = Readonly<{
  scene: MemoryRoomSceneSpec;
  payload: MemoryRoomPayload;
  signs: readonly RoomSign[];
}>;

async function room(id: string): Promise<Room> {
  const spec = await loadMemoryRoomSpec(id);
  const summary = memoryRoomSpecSummary(id);
  if (!spec || !summary) throw new Error(`no authored room for ${id}`);
  const payload: MemoryRoomPayload = {
    itemId: id,
    spec,
    summary,
    referencedLexicon: MEMORY_ROOM_LEXICON,
  };
  const scene = memoryRoomSceneSpecFromRoomSpec(
    spec,
    {
      key: `${id}:primary`,
      assetPath: `memory-scenes/problems/${id}.webp`,
      title: id,
      roomName: id,
      kindLabel: 'Problem room',
      encoding: spec.turn,
    },
    'legacy',
    MEMORY_ROOM_LEXICON,
  );
  return { scene, payload, signs: buildRoomSigns({ spec: scene, payload, cueLines: new Map() }) };
}

function bySlot(signs: readonly RoomSign[], slot: RoomSign['slot']): RoomSign {
  const sign = signs.find((candidate) => candidate.slot === slot);
  if (!sign) throw new Error(`no ${slot} sign`);
  return sign;
}

const rooms = new Map<string, Room>();
const ROOM_IDS = [
  'two-sum-sorted',
  'course-schedule',
  'n-queens',
  'prep-arrays-find-duplicate-number',
  'prep-hash-maps-find-top-k-frequent-elements',
  'prep-design-stock-price-fluctuation',
];

beforeAll(async () => {
  for (const id of ROOM_IDS) rooms.set(id, await room(id));
});

function get(id: string): Room {
  return rooms.get(id)!;
}

describe('buildRoomSigns', () => {
  it('reads the room in sentence order, one sign per cue', () => {
    for (const { scene, signs } of rooms.values()) {
      expect(signs.map((sign) => sign.factId)).toEqual(orderedFacts(scene).map((fact) => fact.id));
      expect(signs.map((sign) => sign.order)).toEqual(signs.map((_, index) => index));
    }
  });

  it('numbers each sign with its dot on the plate', () => {
    const { scene, signs } = get('two-sum-sorted');
    for (const sign of signs) {
      const hotspot = scene.hotspots.find((candidate) => candidate.factId === sign.factId)!;
      expect(sign.dotNumber).toBe(scene.hotspots.indexOf(hotspot) + 1);
      expect(sign.hotspotId).toBe(hotspot.id);
      expect(sign.placement).toBe('derived');
    }
  });

  it('keys the door, the beacon and the room codes to the public cipher', () => {
    const { signs } = get('two-sum-sorted');
    const setting = bySlot(signs, 'setting');
    expect(setting.lane).toBe('door');
    expect(setting.artKey).toBe('setting/pantry-run');
    expect(setting.questionId).toBe('setting-pantry-run');

    const anchor = bySlot(signs, 'anchor');
    expect(anchor.lane).toBe('act');
    expect(anchor.artKey).toBe('beacon/long-arms');
    expect(anchor.trainKey).toBe('beacon/long-arms');
    expect(anchor.questionId).toBe('beacon-long-arms');
    expect(anchor.kindLabel).toMatch(/^Beacon · /);
    expect(anchor.family).toBeTruthy();

    const tone = bySlot(signs, 'tone');
    expect(tone.artKey).toBeNull();
    expect(tone.drawKey && TONE_SWATCHES[tone.drawKey]).toBeTruthy();
    expect(tone.trainKey).toBe('tone/steady-craft');
  });

  it('draws the climb and the rug, and still trains them', () => {
    const { signs } = get('two-sum-sorted');
    const climb = bySlot(signs, 'climb');
    expect(climb.artKey).toBeNull();
    expect(climb.svg).toBe('climb');
    expect(climb.drawKey).toBe('O(n)');
    expect(climb.trainKey).toBe('climb/one-straight-run');

    const rug = bySlot(signs, 'rug');
    expect(rug.artKey).toBeNull();
    expect(rug.svg).toBe('rug');
    expect(rug.drawKey).toBe('Medium');
    expect(rug.trainKey).toBe('difficulty/medium');
  });

  it('uses the selected room complexity when its solution differs from the main room', () => {
    const { scene, payload } = get('two-sum-sorted');
    const alternateScene = {
      ...scene,
      facts: scene.facts.map((fact) =>
        fact.slot === 'climb' ? { ...fact, value: 'O(n²) time · O(1) space' } : fact,
      ),
    };
    const signs = buildRoomSigns({ spec: alternateScene, payload, cueLines: new Map() });
    const climb = bySlot(signs, 'climb');
    expect(climb.drawKey).toBe('O(n²)');
    expect(climb.name).toBe('Climb O(n²)');
  });

  it('gives a setting without a crop its glyph instead', () => {
    const setting = bySlot(get('course-schedule').signs, 'setting');
    expect(setting.artKey).toBeNull();
    expect(setting.trainKey).toBeNull();
    expect(setting.glyph).toBeTruthy();
  });

  it('draws an owner as its own glyph, with nobody else carrying it', () => {
    const anchor = bySlot(get('course-schedule').signs, 'anchor');
    expect(anchor.artKey).toBeNull();
    expect(anchor.trainKey).toBeNull();
    expect(anchor.glyph).toBe(OWNER_GLYPHS.gigabyte);
    expect(anchor.carriedBy).toEqual([]);
  });

  it('keys Mr. Null to the null doorway beacon', () => {
    const sign = bySlot(get('n-queens').signs, 'null');
    expect(sign.lane).toBe('trap');
    expect(sign.artKey).toBe('beacon/null-doorway');
    expect(sign.questionId).toBe('beacon-null-doorway');
  });

  it('folds an authored modifier onto its cipher sign', () => {
    const modifiers = get('prep-hash-maps-find-top-k-frequent-elements').signs.filter(
      (sign) => sign.slot === 'modifier',
    );
    expect(modifiers.map((sign) => sign.artKey)).toContain('modifier/frequency-counting');
    expect(
      modifiers.find((sign) => sign.artKey === 'modifier/frequency-counting')?.questionId,
    ).toBe('modifier-frequency-counting');
  });

  it('keys props by their lexicon id and names them by their idea', () => {
    const prop = get('prep-hash-maps-find-top-k-frequent-elements').signs.find(
      (sign) => sign.artKey === 'prop/pigeonhole-bucket-rack',
    );
    expect(prop).toBeDefined();
    expect(prop!.lane).toBe('data');
    expect(prop!.kindLabel).toMatch(/^Prop · /);
    expect(prop!.questionId).toBe('prop-pigeonhole-bucket-rack');
  });

  it('names the humans carrying a beacon without crediting them with it', () => {
    const anchor = bySlot(get('two-sum-sorted').signs, 'anchor');
    expect(anchor.carriedBy).toEqual(['Ness']);
    expect(anchor.name).not.toMatch(/Ness/);
  });

  it('gives a witness no meaning and no technique', () => {
    const witness = [...rooms.values()]
      .flatMap((entry) => entry.signs)
      .find((sign) => sign.slot === 'witness');
    expect(witness).toBeDefined();
    expect(witness!.meaning).toBeNull();
    expect(witness!.code).toBeNull();
    expect(witness!.artKey).toBeNull();
    expect(witness!.trainKey).toBeNull();
    expect(witness!.carriedBy).toEqual([]);
  });

  it('only ever names art the manifest has', () => {
    for (const { signs } of rooms.values()) {
      for (const sign of signs) {
        if (sign.artKey) expect(MEMORY_LANGUAGE_CIPHER_ART[sign.artKey], sign.artKey).toBeDefined();
      }
    }
  });

  it('counts the solution lines that mention each cue', () => {
    const { scene, payload } = get('two-sum-sorted');
    const signs = buildRoomSigns({
      spec: scene,
      payload,
      cueLines: new Map([['anchor', { lines: [1, 2], matched: ['l', 'r'] }]]),
    });
    expect(bySlot(signs, 'anchor').codeLines).toBe(2);
    expect(bySlot(signs, 'anchor').hasCode).toBe(true);
    expect(bySlot(signs, 'data').hasCode).toBe(false);
  });

  it('still reads a room before its vocabulary arrives', () => {
    const { scene, payload } = get('two-sum-sorted');
    const signs = buildRoomSigns({ spec: scene, payload: null, cueLines: new Map() });
    expect(signs).toHaveLength(orderedFacts(scene).length);
    expect(bySlot(signs, 'anchor').artKey).toBe('beacon/long-arms');
    expect(bySlot(signs, 'setting').artKey).toBe('setting/pantry-run');
    // The decoder's headline credits the performer; the sign never does.
    expect(orderedFacts(scene).find((fact) => fact.slot === 'anchor')?.value).toMatch(/Ness/);
    expect(bySlot(signs, 'anchor').value).toBe(payload.spec.anchor.action);
  });
});

describe('signForFocus', () => {
  it('finds a sign by its fact, then by its dot', () => {
    const { signs } = get('two-sum-sorted');
    expect(signForFocus(signs, { factId: 'anchor' })?.slot).toBe('anchor');
    expect(signForFocus(signs, { hotspotId: 'trap' })?.slot).toBe('trap');
    expect(signForFocus(signs, null)).toBeNull();
    expect(signForFocus(signs, { characterId: 'nobody' })).toBeNull();
  });
});

describe('linesMentionText', () => {
  it('says lines mention a cue, never that they carry it out', () => {
    const texts = [
      linesMentionText({ hasCode: true, codeLines: 2 }, ['l', 'r'], 'go'),
      linesMentionText({ hasCode: true, codeLines: 1 }, ['seen'], 'python'),
      linesMentionText({ hasCode: true, codeLines: 0 }, [], 'go'),
      linesMentionText({ hasCode: true, codeLines: 0 }, [], undefined),
      linesMentionText({ hasCode: false, codeLines: 0 }, undefined, undefined),
    ];
    expect(texts).toEqual([
      '2 lines mention l, r in Go.',
      '1 line mentions seen in Python.',
      'No line of this solution mentions it.',
      'Code cue in the room steps.',
      'Carries no code.',
    ]);
    for (const text of texts) expect(text).not.toMatch(/implement/i);
  });
});
