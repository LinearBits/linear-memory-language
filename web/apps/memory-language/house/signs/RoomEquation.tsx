import { PlayIcon } from 'lucide-react';
import { Fragment } from 'react';
import {
  focusFor,
  relatedHotspot,
  useMemoryRoomScene,
  useMemoryRoomStudyActivity,
} from '../../rooms/houseConsole';
import { SIGN_LANE_LABEL, type SignLane } from './lanes';
import type { RoomSign } from './roomSigns';

type Term = Readonly<{ lane: SignLane; signs: readonly RoomSign[]; op: string }>;

function TermRow({
  lane,
  signs,
  onPick,
}: Readonly<{
  lane: SignLane;
  signs: readonly RoomSign[];
  onPick?: ((sign: RoomSign) => void) | undefined;
}>) {
  return (
    <p className="mroom-equation__term" data-lane={lane}>
      <span className="mroom-equation__lane">{SIGN_LANE_LABEL[lane]}</span>
      <span className="mroom-equation__chips">
        {signs.map((sign) =>
          onPick ? (
            <button
              tabIndex={0}
              key={sign.factId}
              type="button"
              className="mroom-equation__chip"
              data-mroom-slot={sign.slot}
              title={sign.name}
              onClick={() => onPick(sign)}
            >
              {sign.dotNumber !== null ? (
                <span className="mroom-equation__num" aria-hidden="true">
                  {sign.dotNumber}
                </span>
              ) : null}
              {sign.name}
            </button>
          ) : (
            <span
              key={sign.factId}
              className="mroom-equation__chip"
              data-mroom-slot={sign.slot}
              title={sign.name}
            >
              {sign.name}
            </span>
          ),
        )}
      </span>
    </p>
  );
}

/**
 * The room at rest, read as one sentence of the language — DOOR → ACT × DATA
 * → TWIST — resolving into its turn, then the room's own codes and its trap.
 *
 * Static text in the console. Every chip is already a tile in the ribbon and
 * a dot on the plate; a third set of tab stops would only make the room longer
 * to walk with a keyboard. A comparison has no ribbon and no walk, so there
 * (`pickHint`) each chip is the way to a sign: it pins that sign's dot.
 */
export function RoomEquation({
  signs,
  onStart,
  pickHint,
}: Readonly<{
  signs: readonly RoomSign[];
  onStart?: () => void;
  /** Makes every chip pin its sign, and says so in place of the walk. */
  pickHint?: string;
}>) {
  const { spec, pinFocus } = useMemoryRoomScene();
  const pick = pickHint
    ? (sign: RoomSign) =>
        pinFocus(
          focusFor(spec ? relatedHotspot(spec, { factId: sign.factId }) : undefined, {
            factId: sign.factId,
          }),
        )
    : undefined;
  const { startWalk, dotsDrill } = useMemoryRoomStudyActivity();
  const of = (...slots: readonly RoomSign['slot'][]) =>
    signs.filter((sign) => slots.includes(sign.slot));
  const turn = spec?.turn ?? of('turn')[0]?.value;
  const present = (term: Term) => term.signs.length > 0;
  const sentence = (
    [
      { lane: 'door', signs: of('setting'), op: '' },
      { lane: 'act', signs: of('anchor', 'support', 'witness'), op: '→' },
      { lane: 'data', signs: of('data', 'modifier', 'prop'), op: '×' },
      { lane: 'twist', signs: of('oddity'), op: '→' },
    ] satisfies readonly Term[]
  ).filter(present);
  const codes = (
    [
      { lane: 'room', signs: of('tone', 'climb', 'rug'), op: '' },
      { lane: 'trap', signs: of('trap', 'null'), op: '' },
    ] satisfies readonly Term[]
  ).filter(present);

  return (
    <div className="mroom-equation">
      <div className="mroom-equation__formula">
        {sentence.map((term, index) => (
          <Fragment key={term.lane}>
            {index ? (
              <span className="mroom-equation__op" aria-hidden="true">
                {term.op}
              </span>
            ) : null}
            <TermRow lane={term.lane} signs={term.signs} onPick={pick} />
          </Fragment>
        ))}
        {turn ? (
          <>
            <span className="mroom-equation__op" aria-hidden="true">
              ⇒
            </span>
            <p className="mroom-equation__term mroom-equation__turn" data-mroom-slot="turn">
              <span className="mroom-equation__lane">The turn</span>
              <span className="mroom-equation__result">{turn}</span>
            </p>
          </>
        ) : null}
      </div>
      {codes.length ? (
        <div className="mroom-equation__formula" data-part="codes">
          {codes.map((term) => (
            <TermRow key={term.lane} lane={term.lane} signs={term.signs} onPick={pick} />
          ))}
        </div>
      ) : null}
      {pickHint ? (
        <p className="mroom-equation__hint">{pickHint}</p>
      ) : (
        <div className="mroom-equation__start">
          <button
            tabIndex={dotsDrill ? -1 : 0}
            type="button"
            className="mroom-equation__walk"
            // The drill owns the plate: a walk would pin its answers and take
            // the arrows its crosshair moves on — the toolbar's Walk guard.
            disabled={dotsDrill}
            title={dotsDrill ? 'Leave the dot drill to walk the room' : undefined}
            onClick={() => {
              onStart?.();
              startWalk(0);
            }}
          >
            <PlayIcon aria-hidden="true" /> Decode the room
          </button>
          <span className="mroom-equation__hint">or pick a sign under the painting</span>
        </div>
      )}
    </div>
  );
}
