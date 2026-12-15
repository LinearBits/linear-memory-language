/**
 * What a panel is allowed to claim about a room's dots, in one place.
 *
 * Three separate facts get conflated here if they are computed inline, and the
 * badge starts lying: whether the room SENTENCE is authored, whether the
 * painting on screen is the one it was written for, and whether the dots were
 * read off this render. The explorer header and the rail's plate passport both
 * print this, so they both ask here.
 *
 * Deliberately free of the placement table: this module is reachable from the
 * page's own chunk, and pulling the per-plate coordinates in behind it would
 * put every plate's dots in the closure of a badge.
 */
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';

export type MemoryRoomPlateClaim = Readonly<{
  /** True only when the room is authored AND this exact plate was signed off. */
  verified: boolean;
  label: string;
  /** Long-form explanation, when there is something worth explaining. */
  title?: string;
}>;

/**
 * Every dot on this plate was read off the plate itself.
 *
 * Both halves matter. At least one dot must SAY it was measured — a hotspot
 * that simply omits `placement` is a hand-written decode, and on a legacy plate
 * that is exactly the case these badges exist to be honest about — and none may
 * still be sitting on a grammar zone, because a learner cannot tell which dot
 * is which, so the weaker claim has to cover the whole plate.
 */
export function memoryRoomDotsMeasured(spec: MemoryRoomSceneSpec): boolean {
  return (
    spec.hotspots.some((hotspot) => hotspot.placement === 'measured') &&
    spec.hotspots.every((hotspot) => hotspot.placement !== 'derived')
  );
}

export type MemoryRoomPlateAlignment = Readonly<{
  key: NonNullable<MemoryRoomSceneSpec['plateAlignment']> | 'measured';
  label: string;
  detail: string;
  /** Some dot still sits where the grammar guessed, not where this render put it. */
  derived: boolean;
}>;

const ALIGNMENT_COPY = {
  aligned: {
    label: 'Dots placed on this plate',
    detail: 'Someone marked these positions against this exact painting.',
  },
  /**
   * Not the same claim as `aligned`. The coordinates were read off THIS render,
   * so every dot points at the thing it names — but nobody has signed off that
   * the painting stages the sentence the panel is reading out. Those are two
   * different verdicts and the badge says which one it has.
   */
  measured: {
    label: 'Mapped to this painting',
    detail:
      'Each numbered dot points to the clue it names in this painting. Use the room sentence beside it to walk the scene in order.',
  },
  legacy: {
    label: 'Dots approximate',
    detail:
      'This painting was rendered before the room was written up, so the dots sit where the grammar says each cue belongs rather than where this render put it. The explanation is right about the room; the positions are a best guess.',
  },
  unknown: {
    label: 'Plate awaiting review',
    detail: 'The room is written, but the painting and clue positions still need visual review.',
  },
} as const;

/**
 * The honesty badge under a plate: which claim its dots can make, with the
 * copy for it. A plate whose every dot was read off it is no longer
 * "approximate", even though the plate itself is still the older render the
 * sentence was written against.
 */
export function memoryRoomPlateAlignment(spec: MemoryRoomSceneSpec): MemoryRoomPlateAlignment {
  const key =
    spec.plateAlignment === 'legacy' && memoryRoomDotsMeasured(spec)
      ? 'measured'
      : (spec.plateAlignment ?? 'unknown');
  return {
    key,
    ...ALIGNMENT_COPY[key],
    derived: spec.hotspots.some((hotspot) => hotspot.placement === 'derived'),
  };
}

export function memoryRoomPlateClaim(
  spec: MemoryRoomSceneSpec,
  isAuthored: boolean,
): MemoryRoomPlateClaim {
  if (isAuthored && spec.publicationState === 'test') {
    return {
      verified: false,
      label: 'Authored · unreviewed',
      title:
        'This room’s spec is still in test: nobody has yet signed off that the painting shows every clue the sentence names.',
    };
  }
  if (!isAuthored || spec.status !== 'verified')
    return { verified: false, label: 'Needs photo review' };
  if (spec.plateAlignment === 'aligned') {
    return { verified: true, label: 'Authored · photo verified' };
  }
  if (memoryRoomDotsMeasured(spec)) {
    return {
      verified: false,
      label: 'Authored · dots on plate',
      title:
        'The room is authored and every dot was measured against this exact render. Nobody has yet signed off that the painting stages the whole sentence.',
    };
  }
  return {
    verified: false,
    label: 'Authored · dots approximate',
    title:
      'The room is authored. This painting predates it, so the dot positions are placed from the grammar rather than read off this render.',
  };
}
