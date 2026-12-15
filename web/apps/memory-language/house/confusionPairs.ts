/**
 * One round of the confusion drill: two rooms, one name, which is which.
 *
 * A locus collision — two rooms remembered alike — is the memory palace's own
 * characteristic failure, and it is invisible from inside a single room. You
 * only find it when the room you meant to walk into and the room you actually
 * walked into are in front of you at the same time, stripped of the titles
 * that would otherwise do the remembering for you.
 *
 * Everything here is pure, and randomness arrives as an argument. A drill that
 * reached for `Math.random` inside itself could not be tested for the two
 * things that matter: that the answer really is on the side it claims, and
 * that the named room really is one of the two on screen.
 */
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

export type ConfusionSide = 'left' | 'right';

export type ConfusionRound = Readonly<{
  left: MemoryRoomDoor;
  right: MemoryRoomDoor;
  /** The pane holding `prompt`'s room. */
  answer: ConfusionSide;
  /** The room the learner is asked to find. Always one of the two panes. */
  prompt: MemoryRoomDoor;
}>;

/** Returns an integer in `[0, max)`. Injected so rounds are reproducible. */
export type ConfusionPick = (max: number) => number;

export function randomPick(max: number): number {
  return Math.floor(Math.random() * max);
}

/**
 * An injected pick is not trusted to answer in range: a caller's off-by-one
 * would otherwise index past the pair and hand the component `undefined` as a
 * door, which renders as a blank pane with no way to tell it went wrong.
 */
function inRange(pick: ConfusionPick, max: number): number {
  const raw = pick(max);
  if (!Number.isFinite(raw)) return 0;
  return Math.min(Math.max(Math.floor(raw), 0), max - 1);
}

/**
 * The candidate decoys, resolved to doors.
 *
 * The caller supplies the ids — today the catalog's solved-alike neighbours,
 * which is a claim about technique, not about recall. Whether two rooms are
 * genuinely remembered alike is what the drill is for; asserting it up front
 * would be the panel answering its own question.
 *
 * `open` is the ENTITLED walk's lookup, not the whole house. Unlike the
 * Similar panel — which keeps a withheld neighbour as a locked row so the
 * click can raise the access dialog — a withheld room cannot be a decoy here
 * at all: the drill's whole evidence is the painting, and a plate this viewer
 * may not see is not a plate we can put on screen. Dropping it is the honest
 * move; the empty state then says the pool was narrowed.
 */
export function confusionKin(
  door: MemoryRoomDoor,
  neighbourIds: readonly string[],
  open: (id: string) => MemoryRoomDoor | undefined,
): readonly MemoryRoomDoor[] {
  const kin: MemoryRoomDoor[] = [];
  // A room answers to several names (item id, plugin id, spec key), so two
  // neighbour entries can resolve to the same door — and the same painting
  // twice is a round with no wrong answer.
  const seen = new Set<string>([door.itemId]);
  for (const id of neighbourIds) {
    const target = open(id);
    if (!target || seen.has(target.itemId)) continue;
    seen.add(target.itemId);
    kin.push(target);
  }
  return kin;
}

/**
 * Build a round, or null when there is nothing to confuse this room with.
 *
 * Three draws, in this order: the decoy, the side the open door sits on, and
 * which of the two the learner is asked to name. That last draw is what makes
 * this a drill rather than a spot-the-odd-one-out: half the rounds ask for the
 * neighbour, so the evidence is filed against both rooms and the learner
 * cannot pass by learning "mine is the one on the left".
 */
export function buildConfusionRound(
  door: MemoryRoomDoor,
  kin: readonly MemoryRoomDoor[],
  pick: ConfusionPick,
): ConfusionRound | null {
  const usable = kin.filter((candidate) => candidate.itemId !== door.itemId);
  if (!usable.length) return null;

  const decoy = usable[inRange(pick, usable.length)]!;
  const doorOnLeft = inRange(pick, 2) === 0;
  const askForDoor = inRange(pick, 2) === 0;
  const promptOnLeft = askForDoor ? doorOnLeft : !doorOnLeft;

  return {
    left: doorOnLeft ? door : decoy,
    right: doorOnLeft ? decoy : door,
    answer: promptOnLeft ? 'left' : 'right',
    prompt: askForDoor ? door : decoy,
  };
}
