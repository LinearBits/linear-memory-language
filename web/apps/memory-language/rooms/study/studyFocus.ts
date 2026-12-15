/**
 * The shared focus grammar: how a fact or character becomes a focus, how a
 * focus matches another, and the read order of the room sentence.
 *
 * Lifted out of the rail because three surfaces now speak it — the clue list,
 * the sentence strip under the plate, and the guided walk — and each must
 * resolve "this cue" to the same dot the others do.
 */
import type { MemoryRoomSceneFocus } from '../decoder/MemoryRoomSceneProvider';
import type {
  MemoryRoomHotspot,
  MemoryRoomSceneFact,
  MemoryRoomSceneSpec,
} from '@/surfaces/learning/learn/memory-room/decoder/types';

/**
 * A slot name as the learner reads it. Shared with the sentence strip so the
 * chip and the spoken line say the same words — two spellings of one cue is
 * two cues as far as memory is concerned.
 */
export function humanizeSlot(value: string): string {
  return value.replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

/**
 * Grammar §2 read order — door → anchor → data → oddity, then the rest.
 *
 * `route` and `locus` are absent on purpose: they are the room's address, not
 * part of its sentence, so they show in the plate passport instead.
 */
export const GRAMMAR_ORDER = [
  'setting',
  'anchor',
  'data',
  'oddity',
  'turn',
  'support',
  'witness',
  'modifier',
  'prop',
  'tone',
  'climb',
  'rug',
  'trap',
  'null',
] as const;

/** The room's facts in read order — the walkable sentence. */
export function orderedFacts(spec: MemoryRoomSceneSpec): readonly MemoryRoomSceneFact[] {
  return [...spec.facts]
    .filter((fact) => GRAMMAR_ORDER.includes(fact.slot as (typeof GRAMMAR_ORDER)[number]))
    .sort(
      (left, right) =>
        GRAMMAR_ORDER.indexOf(left.slot as (typeof GRAMMAR_ORDER)[number]) -
        GRAMMAR_ORDER.indexOf(right.slot as (typeof GRAMMAR_ORDER)[number]),
    );
}

export function focusMatches(
  active: MemoryRoomSceneFocus | null,
  focus: MemoryRoomSceneFocus,
): boolean {
  if (!active) return false;
  return Boolean(
    (focus.hotspotId && focus.hotspotId === active.hotspotId) ||
    (focus.characterId && focus.characterId === active.characterId) ||
    (focus.factId && focus.factId === active.factId),
  );
}

export function relatedHotspot(
  spec: MemoryRoomSceneSpec,
  match: Readonly<{ characterId?: string; factId?: string }>,
): MemoryRoomHotspot | undefined {
  return spec.hotspots.find(
    (hotspot) =>
      (match.characterId && hotspot.characterId === match.characterId) ||
      (match.factId && hotspot.factId === match.factId),
  );
}

export function focusFor(
  hotspot: MemoryRoomHotspot | undefined,
  related: Readonly<{ characterId?: string; factId?: string }>,
): MemoryRoomSceneFocus {
  return {
    ...(hotspot ? { hotspotId: hotspot.id } : {}),
    ...(related.characterId ? { characterId: related.characterId } : {}),
    ...(related.factId ? { factId: related.factId } : {}),
  };
}
