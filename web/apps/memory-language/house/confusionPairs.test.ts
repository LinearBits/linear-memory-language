import { describe, expect, it } from 'vitest';
import { buildConfusionRound, confusionKin } from './confusionPairs';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

function doorAt(itemId: string, ordinal: number): MemoryRoomDoor {
  return {
    itemId,
    pluginId: `plugin-${itemId}`,
    title: itemId,
    difficulty: 'Medium',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'searching',
    topicTitle: 'Searching',
    ordinal,
    roomKey: itemId,
  };
}

const HERE = doorAt('two-sum-sorted', 1);
const KIN_A = doorAt('three-sum-core', 2);
const KIN_B = doorAt('container-water', 3);

/** Hands back the given draws in order, then repeats the last one. */
function picks(...draws: readonly number[]): (max: number) => number {
  let index = 0;
  return () => draws[Math.min(index++, draws.length - 1)] ?? 0;
}

describe('confusionKin', () => {
  const house = new Map([KIN_A, KIN_B, HERE].map((door) => [door.itemId, door]));
  const open = (id: string) => house.get(id);

  it('keeps entitled neighbours in the order they were suggested', () => {
    expect(confusionKin(HERE, ['container-water', 'three-sum-core'], open)).toEqual([KIN_B, KIN_A]);
  });

  it('drops the room being drilled, so a round always has two different plates', () => {
    expect(confusionKin(HERE, ['two-sum-sorted', 'three-sum-core'], open)).toEqual([KIN_A]);
  });

  it('collapses two names for the same door', () => {
    // The walk answers to item id, plugin id and spec key alike; the same
    // painting on both sides would be a round with no wrong answer.
    const byEitherName = (id: string) => (id === 'ts-2' ? KIN_A : house.get(id));
    expect(confusionKin(HERE, ['three-sum-core', 'ts-2'], byEitherName)).toEqual([KIN_A]);
  });

  it('drops a neighbour the entitled walk withholds', () => {
    // A plate this viewer may not open cannot be shown, so it cannot be a decoy.
    expect(confusionKin(HERE, ['locked-room'], open)).toEqual([]);
  });
});

describe('buildConfusionRound', () => {
  it('returns null when nothing is remembered like this room', () => {
    expect(buildConfusionRound(HERE, [], picks(0))).toBeNull();
    expect(buildConfusionRound(HERE, [HERE], picks(0))).toBeNull();
  });

  it('puts the open door on the left and asks for it', () => {
    const round = buildConfusionRound(HERE, [KIN_A, KIN_B], picks(1, 0, 0));

    expect(round).toEqual({ left: HERE, right: KIN_B, answer: 'left', prompt: HERE });
  });

  it('asks for the decoy on half the rounds, and grades its side', () => {
    // The second draw puts the open door on the right, so the decoy — the
    // room being named — is the left pane.
    const round = buildConfusionRound(HERE, [KIN_A], picks(0, 1, 1));

    expect(round).toEqual({ left: KIN_A, right: HERE, answer: 'left', prompt: KIN_A });
  });

  it('always marks the side the named room is actually on', () => {
    for (const decoy of [0, 1]) {
      for (const side of [0, 1]) {
        for (const asked of [0, 1]) {
          const round = buildConfusionRound(HERE, [KIN_A, KIN_B], picks(decoy, side, asked))!;
          const shown = round.answer === 'left' ? round.left : round.right;

          expect(shown).toBe(round.prompt);
          expect(round.left.itemId).not.toBe(round.right.itemId);
        }
      }
    }
  });

  it('clamps a pick that answers out of range', () => {
    // An out-of-range draw used to index past the pair and hand the drill an
    // undefined door, which renders as a blank pane with nothing to say why.
    const round = buildConfusionRound(HERE, [KIN_A, KIN_B], picks(9, -3, Number.NaN))!;

    expect(round.right).toBe(KIN_B);
    expect(round.left).toBe(HERE);
    expect(round.prompt).toBe(HERE);
  });
});
