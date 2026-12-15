import type { MemoryRoomGrammarSlot } from '../../rooms/houseConsole';

/**
 * The six lanes the console colours the memory language by.
 *
 * Sixteen grammar slots are too many hues to read at a glance, so they fold
 * into the order a room is read in: the door you walk through, the act at its
 * centre, the data it handles, the twist that makes it impossible, the room's
 * own codes (tone, climb, rug), and the trap. The route and the locus say
 * where the room sits in the house, not what it means, so they get no lane.
 */
export type SignLane = 'door' | 'act' | 'data' | 'twist' | 'room' | 'trap';

export const SIGN_LANES: readonly SignLane[] = ['door', 'act', 'data', 'twist', 'room', 'trap'];

export const SIGN_LANE_LABEL: Readonly<Record<SignLane, string>> = {
  door: 'Door',
  act: 'Act',
  data: 'Data',
  twist: 'Twist',
  room: 'Room codes',
  trap: 'Trap',
};

const SLOT_LANES: Readonly<Record<MemoryRoomGrammarSlot, SignLane | null>> = {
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

export function signLane(slot: MemoryRoomGrammarSlot): SignLane | null {
  return SLOT_LANES[slot];
}
