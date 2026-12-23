import { useEffect, useId, useRef } from 'react';
import { ArrowLeftIcon, ExternalLinkIcon, GraduationCapIcon } from 'lucide-react';
import { buildAppUrl } from '@/lib/navigation/appRoute';
import { CastTab, memoryRoomPlateClaim, useMemoryRoomScene } from '../../rooms/houseConsole';
import { useRoomConsole } from '../console/consoleContext';
import { DecodeLens } from './DecodeLens';
import { RoomEquation } from './RoomEquation';
import { signForFocus, signKeysOf, useRoomSigns } from './roomSigns';
import { useSignMastery } from './signMastery';
import { signsMetSummary, useSignsMetLog } from './signsMet';
import './signs.css';

function plural(count: number, one: string, many: string): string {
  return `${count} ${count === 1 ? one : many}`;
}

/** How much of this room the learner already reads: trained, and met elsewhere. */
function SpatialStatus() {
  const { door } = useRoomConsole();
  const signs = useRoomSigns();
  const { mastered } = useSignMastery();
  const log = useSignsMetLog();

  const questions = [...new Set(signs.flatMap((sign) => sign.questionId ?? []))];
  const trained = questions.filter((id) => mastered.has(id)).length;
  const keys = signKeysOf(signs);
  const { total, met, fresh } = signsMetSummary(log, door.itemId, keys);

  return (
    <>
      {questions.length ? (
        <p className="mroom-spatial__stat">
          Trained in your City Decoder passport:{' '}
          <strong className="mroom-spatial__num">{trained}</strong> of{' '}
          {plural(questions.length, 'sign', 'signs')}
        </p>
      ) : null}
      {total ? (
        <p className="mroom-spatial__stat">
          {met ? (
            <>
              <strong className="mroom-spatial__num">{met}</strong> of{' '}
              {plural(total, 'sign', 'signs')} already met in other rooms · this room costs{' '}
              {plural(fresh, 'new sign', 'new signs')}
            </>
          ) : (
            // Met in a room, not trained in the decoder: the line above may
            // already count some of these signs as trained.
            'You have not met these signs in another room yet — the next rooms reuse them.'
          )}
        </p>
      ) : null}
    </>
  );
}

/**
 * The Spatial face: the room read as the memory language. A header saying how
 * much of it the learner already speaks, then either the decode of the sign
 * being pointed at or — at rest — the whole room as one equation, then who
 * carries the signs, and the way into training them.
 *
 * In recall all of it gives way to one line: every sign here is an answer.
 *
 * Beside a comparison (`compare`) there is no ribbon and no walk: the
 * equation's chips are the way to a sign, and the lens has no solution pane
 * to send "Show in code" to.
 */
export function SpatialFace({
  active,
  variant = 'console',
  plateOnScreen = true,
}: Readonly<{
  active: boolean;
  variant?: 'console' | 'compare';
  /** The decoded room's painting is on screen (a code comparison shows none). */
  plateOnScreen?: boolean;
}>) {
  const { spec, mode, dotsSealed, activeFocus, pinnedFocus, clearFocus, isVerified } =
    useMemoryRoomScene();
  const { trainSign } = useRoomConsole();
  const signs = useRoomSigns();
  const castId = useId();
  const rootRef = useRef<HTMLElement>(null);
  const sign = mode === 'study' ? signForFocus(signs, activeFocus) : null;
  const focused = Boolean(sign);
  // What fills the decode: one sign's lens (keyed by that sign), or the equation.
  const decode = active && mode === 'study' ? (sign?.factId ?? 'equation') : null;

  // Esc, a number key, a walk step or the walk's first pin swaps the decode
  // and unmounts the control under the keyboard: focus lands on what replaces
  // it, never on <body> — and only when it WAS in the decode. "Decode the
  // room" hands it to the walk's transport instead, because the lens sits in
  // the face's scroller, which keeps the arrows the walk steps on.
  const decodeHeld = useRef(false);
  const decodeStarted = useRef(false);
  useEffect(() => {
    const held = decodeHeld.current;
    const started = decodeStarted.current;
    decodeHeld.current = false;
    decodeStarted.current = false;
    if (!held || decode === null || document.activeElement !== document.body) return;
    const root = rootRef.current;
    const transport = started
      ? (root?.closest('.mroom-console') ?? document).querySelector<HTMLElement>(
          '.mroom-sigrib__walk button:not(:disabled)',
        )
      : null;
    (
      transport ??
      root?.querySelector<HTMLElement>(
        '.mroom-lens, .mroom-equation__walk, button.mroom-equation__chip',
      )
    )?.focus({
      preventScroll: true,
    });
  }, [decode]);

  if (mode !== 'study') {
    return (
      <section className="mroom-spatial" aria-label="The room, decoded">
        <p className="mroom-spatial__note">Signs are hidden while you recall.</p>
      </section>
    );
  }
  if (!spec || !isVerified || !signs.length) {
    return (
      <section className="mroom-spatial" aria-label="The room, decoded">
        <p className="mroom-spatial__note">Signs not authored for this plate yet.</p>
      </section>
    );
  }

  const claim = memoryRoomPlateClaim(spec, isVerified);

  return (
    <section
      ref={rootRef}
      className="mroom-spatial"
      aria-label="The room, decoded"
      onFocus={(event) => {
        decodeHeld.current =
          event.target.closest('.mroom-lens, .mroom-equation, .mroom-spatial__back') !== null;
      }}
      // A removed control blurs nothing; any other blur is focus moving on —
      // to another control, to nothing, or out of the window.
      onBlur={(event) => {
        if (event.target.isConnected) decodeHeld.current = false;
      }}
    >
      <header className="mroom-spatial__head">
        <p className="mroom-spatial__kicker">Spatial · the memory language</p>
        <span
          className="mroom-spatial__claim"
          data-verified={claim.verified ? 'true' : 'false'}
          title={claim.title}
        >
          {claim.label}
        </span>
        <SpatialStatus />
      </header>

      {dotsSealed ? (
        <p className="mroom-spatial__note" data-tone="sealed">
          Placing the dots — the plate close-up returns after the drill.
        </p>
      ) : null}

      {/* The decode follows the pointer; a hidden face need not chase it. */}
      {active ? (
        focused ? (
          <>
            {/* A pinned sign stays until let go; a hovered one leaves by itself. */}
            {pinnedFocus ? (
              <button
                tabIndex={0}
                type="button"
                className="mroom-spatial__back"
                onClick={clearFocus}
              >
                <ArrowLeftIcon aria-hidden="true" /> The whole room
              </button>
            ) : null}
            <DecodeLens variant="full" codeLink={variant === 'console'} />
          </>
        ) : (
          <RoomEquation
            signs={signs}
            onStart={() => {
              decodeStarted.current = true;
            }}
            {...(variant === 'compare'
              ? {
                  pickHint: plateOnScreen
                    ? 'Pick a sign to light its dot on the first painting.'
                    : 'Pick a sign to decode it.',
                }
              : {})}
          />
        )
      ) : null}

      <section className="mroom-spatial__cast" aria-labelledby={castId}>
        <h3 className="mroom-spatial__title" id={castId}>
          Who carries the signs
        </h3>
        <CastTab spec={spec} />
      </section>

      {/* Both controls lead into the memory language, which `trainSign` being
          null says is switched off. */}
      {trainSign ? (
        <footer className="mroom-spatial__foot">
          <button
            tabIndex={0}
            type="button"
            className="mroom-spatial__train"
            onClick={() => trainSign(null)}
          >
            <GraduationCapIcon aria-hidden="true" /> Train these signs
          </button>
          <a
            className="mroom-spatial__cipher"
            href={buildAppUrl('learn-memory')}
            target="_blank"
            rel="noreferrer"
          >
            Open the full cipher <ExternalLinkIcon aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </footer>
      ) : null}
    </section>
  );
}
