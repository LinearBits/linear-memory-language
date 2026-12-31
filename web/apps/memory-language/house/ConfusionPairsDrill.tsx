import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { DoorOpenIcon, ImageOffIcon, RotateCcwIcon } from 'lucide-react';
import { useSimilarProblems } from '@/shell/memoryLanguageContentSeam';
import { MemoryRoomPhotoStage, MemoryRoomSceneProvider, recordDrillScore } from '../rooms/house';
import { memoryRoomPlateSrcAttrs } from '@/lib/memory/memoryRoomPlate';
import {
  buildConfusionRound,
  confusionKin,
  randomPick,
  type ConfusionRound,
  type ConfusionSide,
} from './confusionPairs';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';
import { useMemoryRoomView, type MemoryRoomView } from './useMemoryRoomView';
import type { MemoryRoomDoor } from '@/shell/memoryLanguageRoomSeam';
import { usePersonalizationAccess } from '@/shell/memoryLanguageHostSeam';
import { SaveToAccountHint } from '@/shell/SaveToAccountHint';

/**
 * Two plates, one name, no titles: which room is it?
 *
 * The rest of the page can tell you that two rooms are kin. Only this can tell
 * you whether YOU can tell them apart — which is a different question, and the
 * only one a memory palace actually fails at. The titles come off because a
 * title does the remembering for you: with them on, the drill measures reading.
 *
 * The pool is the catalog's solved-alike graph, narrowed to rooms this viewer
 * may open. That is a claim about technique rather than about recall, and the
 * copy says so — the authored collision cues stay private to each room, so the
 * page has no list of "rooms you will mix up" to draw from. It has the nearest
 * neighbours, and your answer.
 */

/** How many neighbours to consider — the same window the Similar panel uses. */
const KIN_WINDOW = 8;

const SIDES: readonly ConfusionSide[] = ['left', 'right'];

const SIDE_LABEL: Readonly<Record<ConfusionSide, string>> = {
  left: 'Room A',
  right: 'Room B',
};

type Tally = Readonly<{ asked: number; right: number }>;

const NO_ROUNDS: Tally = { asked: 0, right: 0 };

function ConfusionPane({
  view,
  label,
  revealed,
}: Readonly<{
  view: MemoryRoomView;
  label: string;
  /** After grading, the pane may say whose room it was. */
  revealed: boolean;
}>) {
  const { door, room } = view;
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => setImageFailed(false), [room?.imageUrl]);

  return (
    <figure className="mroom-pairs__pane" aria-label={label}>
      {/*
        A provider per pane, as the room comparison does: one shared scene would
        light both plates from one gesture, which teaches that the two rooms are
        the same picture — the exact opposite of the point. `compact` also keeps
        the numbered dots off, so the round is decided by the painting rather
        than by counting annotations.
      */}
      <MemoryRoomSceneProvider spec={view.scene}>
        <MemoryRoomPhotoStage
          presentation="compact"
          label={label}
          imageWidth={room?.imageWidth ?? null}
          imageHeight={room?.imageHeight ?? null}
        >
          {room && !imageFailed ? (
            // The plate carries no alt text of its own: the stage around it is
            // already named "Room A", and the only description that would fit
            // here is the room's name, which is the answer.
            <img
              key={room.imageUrl}
              src={room.imageUrl}
              alt=""
              decoding="async"
              loading="eager"
              {...(memoryRoomPlateSrcAttrs(room.imageUrl, '280px') ?? {})}
              onError={() => setImageFailed(true)}
            />
          ) : view.payloadLoading ? (
            // Neutral and IDENTICAL in both panes. The open room's payload is
            // already cached and its decoy's usually is not, so a pane that
            // said "no painting has been published" while the other showed a
            // picture handed the round to the learner for the second or two
            // the fetch took — and the answer is exactly which pane is which.
            <p role="img" aria-label={`${label} is still loading`}>
              <span>Loading…</span>
            </p>
          ) : (
            <p role="img" aria-label={`${label} has no painting to show`}>
              <ImageOffIcon aria-hidden="true" />
              <span>
                {room
                  ? 'This plate could not be loaded.'
                  : 'No painting has been published for this room.'}
              </span>
            </p>
          )}
        </MemoryRoomPhotoStage>
      </MemoryRoomSceneProvider>
      <figcaption>
        {revealed ? (
          <>
            <strong>{door.title}</strong>
            <span>
              {door.courseTitle} · door {door.ordinal}
            </span>
          </>
        ) : (
          label
        )}
      </figcaption>
    </figure>
  );
}

export function ConfusionPairsDrill({
  door,
  walk,
  decoy,
  onOpen,
}: Readonly<{
  door: MemoryRoomDoor;
  walk: EntitledMemoryRoomWalk;
  /** The room the learner asked to pair this one with: the first round is that pair. */
  decoy?: MemoryRoomDoor | undefined;
  onOpen: (itemId: string) => void;
}>) {
  const promptId = useId();
  const { canSave: savePersonalization } = usePersonalizationAccess();
  const groupName = `${promptId}-side`;
  const firstChoice = useRef<HTMLInputElement | null>(null);

  const neighbours = useSimilarProblems(
    { id: door.itemId, ...(door.pluginId ? { pluginId: door.pluginId } : {}) },
    KIN_WINDOW,
  );
  const requested = decoy && decoy.itemId !== door.itemId ? decoy : undefined;
  const kin = useMemo(() => {
    const pool = confusionKin(
      door,
      neighbours
        .filter((neighbour) => neighbour.relation !== 'curriculum')
        .map((neighbour) => neighbour.itemId),
      (id) => walk.door(id),
    );
    // A requested pair joins the pool even when the kin window or the entitled
    // walk left it out: the Similar face only offers rooms this viewer opens.
    if (!requested || pool.some((candidate) => candidate.itemId === requested.itemId)) return pool;
    return [requested, ...pool];
  }, [door, neighbours, requested, walk]);
  // The first round of a drill opened for a pair deals that pair; later rounds
  // (Again) draw from the whole pool.
  const firstRound = useCallback(
    () => buildConfusionRound(door, requested ? [requested] : kin, randomPick),
    [door, kin, requested],
  );

  const [round, setRound] = useState<ConfusionRound | null>(firstRound);
  const [choice, setChoice] = useState<ConfusionSide | null>(null);
  const [tally, setTally] = useState<Tally>(NO_ROUNDS);

  const drilling = door.itemId;
  const requestedId = requested?.itemId ?? null;
  const openedFor = useRef({ itemId: drilling, requestedId });
  useEffect(() => {
    // The lazy initial state already dealt the first round. Re-running on mount
    // would reroll it before the learner had looked at it, and a catalog swap
    // (which gives `kin` a new identity for the same door) would yank a round
    // out from under an answer in progress. Only a new door or a newly
    // requested pair redeals — except an empty pool: the kinship map and the
    // entitled walk both arrive after mount, and a drill dealt nothing then
    // must deal once they land.
    if (openedFor.current.itemId === drilling) {
      if (openedFor.current.requestedId !== requestedId) {
        openedFor.current = { itemId: drilling, requestedId };
        if (requestedId !== null) {
          setRound(firstRound());
          setChoice(null);
        }
        return;
      }
      if (!round && kin.length) {
        setRound(firstRound());
        return;
      }
      if (round && choice === null) {
        const decoyId = round.left.itemId === door.itemId ? round.right.itemId : round.left.itemId;
        if (!kin.some((candidate) => candidate.itemId === decoyId)) {
          setRound(firstRound());
          setChoice(null);
        }
      }
      return;
    }
    openedFor.current = { itemId: drilling, requestedId };
    setRound(firstRound());
    setChoice(null);
    setTally(NO_ROUNDS);
  }, [choice, door, drilling, firstRound, kin, requestedId, round]);

  /**
   * Exactly two views, always, whatever the round holds. `useMemoryRoomView` is
   * a hook, so the number of calls is fixed and only the door passed in moves;
   * mapping it over the candidates would change the hook count between renders
   * the moment the pool did. With no round to show, both fall back to the open
   * door and nothing below renders them.
   */
  const leftDoor = round?.left ?? door;
  const rightDoor = round?.right ?? door;
  const sameDoor = leftDoor.itemId === rightDoor.itemId;
  const leftView = useMemoryRoomView(leftDoor);
  const rightFetched = useMemoryRoomView(rightDoor, undefined, !sameDoor);
  const rightView = sameDoor ? leftView : rightFetched;

  const answered = choice !== null;
  const correct = Boolean(round && choice === round.answer);

  const grade = useCallback(
    (side: ConfusionSide) => {
      // A graded round is read-only: re-answering it would let one look at the
      // revealed titles buy a second, free point.
      if (!round || choice !== null) return;
      setChoice(side);
      const right = side === round.answer;
      setTally((current) => ({
        asked: current.asked + 1,
        right: current.right + (right ? 1 : 0),
      }));
      // Filed against the room that was NAMED, not the room the page is open
      // on — that is the recall this round actually probed.
      recordDrillScore(
        round.prompt.itemId,
        {
          at: Date.now(),
          kind: 'pairs',
          score: right ? 1 : 0,
          rounds: 1,
        },
        savePersonalization,
      );
    },
    [choice, round, savePersonalization],
  );

  const again = useCallback(() => {
    setRound(buildConfusionRound(door, kin, randomPick));
    setChoice(null);
    // The actions unmount with the verdict, so without this the keyboard lands
    // on nothing at the moment the next round appears.
    firstChoice.current?.focus();
  }, [door, kin]);

  if (!round) {
    return (
      <div className="mroom-pairs">
        <p className="mroom-pairs__empty">
          Nothing else in the house is solved like this room, so there is no second plate to mistake
          it for.
          {walk.withheld
            ? ' Rooms you have not unlocked are left out of the pairing: a plate you cannot open cannot be put on screen.'
            : ''}
        </p>
      </div>
    );
  }

  const verdict = !answered
    ? ''
    : correct
      ? `Right — ${SIDE_LABEL[round.answer]} is ${round.prompt.title}.`
      : `Not this one. ${round.prompt.title} is ${SIDE_LABEL[round.answer]}.` +
        ' Two rooms you cannot tell apart is a collision, not a gap in effort — open it and compare the pictures.';

  return (
    <div className="mroom-pairs">
      <div className="mroom-pairs__prompt">
        <p id={promptId}>
          Which plate is the room for <strong>{round.prompt.title}</strong>?
        </p>
        <p>Two rooms the catalog calls kin. Their titles stay off until you answer.</p>
      </div>

      <div className="mroom-pairs__panes">
        <ConfusionPane view={leftView} label={SIDE_LABEL.left} revealed={answered} />
        <ConfusionPane view={rightView} label={SIDE_LABEL.right} revealed={answered} />
      </div>

      {/*
        A real radiogroup: arrow keys move between the two rooms for free, and
        the page's document-level arrow walk stands down inside it rather than
        stepping to the next door mid-answer. Once graded the inputs stay
        focusable and stay put — `aria-readonly` says why, where `disabled`
        would drop the keyboard on the floor at the moment of the reveal.
      */}
      <div
        className="mroom-pairs__choice"
        role="radiogroup"
        aria-labelledby={promptId}
        aria-readonly={answered || undefined}
      >
        {SIDES.map((side) => (
          <label key={side}>
            <input
              ref={side === 'left' ? firstChoice : undefined}
              type="radio"
              name={groupName}
              value={side}
              checked={choice === side}
              onChange={() => grade(side)}
              onKeyDown={(event) => {
                if (
                  event.key !== 'ArrowLeft' &&
                  event.key !== 'ArrowRight' &&
                  event.key !== 'ArrowUp' &&
                  event.key !== 'ArrowDown'
                ) {
                  return;
                }
                event.preventDefault();
                const otherSide: ConfusionSide = side === 'left' ? 'right' : 'left';
                const otherInput = event.currentTarget
                  .closest('[role="radiogroup"]')
                  ?.querySelector<HTMLInputElement>(`input[value="${otherSide}"]`);
                otherInput?.focus();
              }}
            />
            {SIDE_LABEL[side]}
          </label>
        ))}
      </div>

      <p
        className="mroom-pairs__verdict"
        role="status"
        data-verdict={answered ? (correct ? 'right' : 'wrong') : 'idle'}
      >
        {verdict}
      </p>

      {answered ? (
        <div className="mroom-pairs__actions">
          <button tabIndex={0} type="button" onClick={() => onOpen(round.prompt.itemId)}>
            <DoorOpenIcon aria-hidden="true" />
            Open {round.prompt.title}
          </button>
          <button tabIndex={0} type="button" onClick={again}>
            <RotateCcwIcon aria-hidden="true" />
            Again
          </button>
        </div>
      ) : null}

      <p className="mroom-pairs__tally">
        {/* Worded per ROOM because that is what it counts: the tally is reset
            whenever the open door changes, so "this session" claimed a history
            it had just thrown away. */}
        {tally.asked
          ? `${tally.right} of ${tally.asked} right on this room.`
          : 'No pairs answered for this room yet.'}
      </p>
      {tally.asked > 0 ? (
        <SaveToAccountHint
          source="memory-room-pairs"
          what="drill scores"
          className="mroom-pairs__save"
        />
      ) : null}
    </div>
  );
}
