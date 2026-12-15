import { describe, expect, it } from 'vitest';
import type { MemoryRoomGrammarSlot } from '../../rooms/houseConsole';
import { SIGN_LANES, SIGN_LANE_LABEL, signLane, type SignLane } from './lanes';

const EXPECTED: Readonly<Record<MemoryRoomGrammarSlot, SignLane | null>> = {
  setting: 'door',
  anchor: 'act',
  support: 'act',
  witness: 'act',
  data: 'data',
  modifier: 'data',
  prop: 'data',
  oddity: 'twist',
  turn: 'twist',
  tone: 'room',
  climb: 'room',
  rug: 'room',
  trap: 'trap',
  null: 'trap',
  route: null,
  locus: null,
};

describe('sign lanes', () => {
  it('folds every grammar slot into its lane, leaving route and locus out', () => {
    for (const [slot, lane] of Object.entries(EXPECTED)) {
      expect(signLane(slot as MemoryRoomGrammarSlot), slot).toBe(lane);
    }
  });

  it('lists the six lanes in read order, each with a label and at least one slot', () => {
    expect(SIGN_LANES).toEqual(['door', 'act', 'data', 'twist', 'room', 'trap']);
    expect(Object.keys(SIGN_LANE_LABEL).sort()).toEqual([...SIGN_LANES].sort());
    expect(SIGN_LANE_LABEL.room).toBe('Room codes');
    const used = new Set(Object.values(EXPECTED));
    for (const lane of SIGN_LANES) expect(used.has(lane), lane).toBe(true);
  });
});
