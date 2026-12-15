import {
  orderedFacts,
  type CueLineMatch,
  type MemoryRoomGrammarSlot,
  type MemoryRoomSceneSpec,
} from '../../rooms/houseConsole';

export type CuedLine = Readonly<{ factId: string; slot: MemoryRoomGrammarSlot }>;

/**
 * Every solution line a room sign mentions, with the sign that claims it.
 *
 * The same rule the code pane marks its lines by: where several signs mention
 * one line, the first in read order wins. The ruler and the face's count read
 * this, so a tick, a gutter stripe and the number above them never disagree.
 */
export function cuedLines(
  scene: MemoryRoomSceneSpec,
  cueLines: ReadonlyMap<string, CueLineMatch>,
): ReadonlyMap<number, CuedLine> {
  const lines = new Map<number, CuedLine>();
  for (const fact of orderedFacts(scene)) {
    for (const line of cueLines.get(fact.id)?.lines ?? []) {
      if (!lines.has(line)) lines.set(line, { factId: fact.id, slot: fact.slot });
    }
  }
  return lines;
}
