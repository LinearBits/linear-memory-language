/**
 * The plate passport — the rows the rail's About tab and the scene explorer's
 * "About this painting" both print. One source, so the two panels cannot drift
 * into two accounts of the same plate.
 */
import { memoryRoomCharacter } from '@/surfaces/learning/learn/memory-room/decoder/characterRegistry';
import type {
  MemoryRoomGrammarSlot,
  MemoryRoomSceneSpec,
} from '@/surfaces/learning/learn/memory-room/decoder/types';

type PlatePassportRow = readonly [label: string, value: string];

export type PlatePassport = Readonly<{
  /** The room's own facts in read order, or the catalog card for an unverified plate. */
  facts: readonly PlatePassportRow[];
  cast: PlatePassportRow;
  /** Where the room sits in the house, from the spec. */
  route: PlatePassportRow;
  /** The authored address — the route and locus slots, when written. */
  address: readonly PlatePassportRow[];
  plate: PlatePassportRow;
  media: PlatePassportRow;
  grammar: PlatePassportRow;
}>;

/** The last path segment — how a plate is named where the full asset path is noise. */
export function plateFileName(path: string): string {
  return path.split('/').filter(Boolean).pop() ?? path;
}

export function platePassportRows(spec: MemoryRoomSceneSpec, isVerified: boolean): PlatePassport {
  const factBySlot = new Map(spec.facts.map((fact) => [fact.slot, fact]));
  const slot = (name: MemoryRoomGrammarSlot) => factBySlot.get(name)?.value;
  const plate =
    spec.variantLabel ??
    (spec.ordinal && spec.total
      ? `${spec.ordinal} of ${spec.total}`
      : plateFileName(spec.assetPath));
  return {
    facts: isVerified
      ? [
          ['Setting', slot('setting') ?? spec.roomName],
          ['Action', slot('anchor') ?? spec.encoding],
          ['Data', slot('data') ?? 'Not authored'],
          ['Oddity', slot('oddity') ?? 'Not authored'],
          ['Tone', slot('tone') ?? 'Not authored'],
          ['Difficulty rug', slot('rug') ?? spec.difficulty ?? 'Not authored'],
          ['Climb', slot('climb') ?? 'Not authored'],
        ]
      : [
          ['Room', spec.roomName],
          ['Kind', spec.kindLabel],
          ['Encoding', spec.encoding],
        ],
    cast: [
      'Cast',
      spec.characters.map((character) => memoryRoomCharacter(character.id).name).join(', ') ||
        'None',
    ],
    route: ['Route', spec.route ?? `Memory House / ${spec.kindLabel} / ${spec.roomName}`],
    address: [
      ['Route', slot('route') ?? spec.route ?? 'Not authored'],
      ['Locus', slot('locus') ?? 'Not authored'],
    ],
    plate: ['Plate', plate],
    media: ['Media', spec.hasMotion ? 'Still first · motion on request' : 'Still image'],
    grammar: ['Grammar', spec.grammar],
  };
}
