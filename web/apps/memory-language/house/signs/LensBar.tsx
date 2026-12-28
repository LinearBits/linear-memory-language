import { useContext, useEffect, useId, useRef, useState } from 'react';
import { ChevronDownIcon } from 'lucide-react';
import { useMemoryRoomStudy } from '../../rooms/house';
import {
  cueCodeBlock,
  humanizeSlot,
  MemoryRoomStudySlotsContext,
  useMemoryRoomScene,
} from '../../rooms/houseConsole';
import { useRoomConsole } from '../console/consoleContext';
import { useLetterKeysPref } from '../console/useConsoleKeys';
import { SIGN_LANE_LABEL } from './lanes';
import { linesMention, signForFocus, useRoomSigns } from './roomSigns';

/**
 * The always-visible one-line decode under the plaque: which sign the pointer
 * is on, what it stands for in code, and how many lines of the solution
 * mention it. The full four-step decode is a click away on the Spatial face.
 *
 * Not a live region — it follows the pointer, and the announcer speaks pins.
 */
export function LensBar() {
  const { activeFocus, mode, dotsSealed, isVerified } = useMemoryRoomScene();
  const { cueLines, focusSolution, revealLine, setCodeOpen } = useMemoryRoomStudy();
  const { setFace, pairsOpen, face } = useRoomConsole();
  const pairsActive = pairsOpen && face === 'similar';
  const signs = useRoomSigns();
  const [letterKeys] = useLetterKeysPref();
  const identityConcealed = useContext(MemoryRoomStudySlotsContext)?.concealIdentity ?? false;
  const [expanded, setExpanded] = useState(false);
  const detailId = useId();
  const barRef = useRef<HTMLDivElement>(null);
  const sign = mode === 'study' && !dotsSealed ? signForFocus(signs, activeFocus) : null;

  // Esc or another sign swaps the decode out from under the keyboard: focus
  // goes to the bar's own Decode, else to the strip's tab stop — never to
  // <body>. Only when it WAS in the bar.
  const held = useRef(false);
  useEffect(() => {
    const bar = barRef.current;
    if (!held.current || bar?.contains(document.activeElement)) return;
    held.current = false;
    if (document.activeElement !== document.body) return;
    (
      bar?.querySelector<HTMLElement>('.mroom-lensbar__decode') ??
      (bar?.closest('.mroom-console') ?? document).querySelector<HTMLElement>(
        '.mroom-sigrib [role="option"][tabindex="0"]',
      )
    )?.focus();
  }, [sign?.factId]);

  if (mode !== 'study') {
    return (
      <div ref={barRef} className="mroom-lensbar" data-state="recall">
        <p className="mroom-lensbar__hint">Recall in progress — the plate is covered</p>
      </div>
    );
  }
  if (pairsActive) {
    return (
      <div ref={barRef} className="mroom-lensbar" data-state="pairs">
        <p className="mroom-lensbar__hint">Drilling pairs — the plate is covered</p>
      </div>
    );
  }
  if (dotsSealed) {
    return (
      <div ref={barRef} className="mroom-lensbar" data-state="sealed">
        <p className="mroom-lensbar__hint">Placing the dots — signs return after the drill</p>
      </div>
    );
  }

  // No signs to decode: the ribbon below already says why, so the decode
  // line does not repeat it — it points at the reading that does work here.
  if (!isVerified || !signs.length) {
    return (
      <div ref={barRef} className="mroom-lensbar" data-state="empty">
        <p className="mroom-lensbar__hint">
          {identityConcealed ? (
            // Depth waits for the guess too; point at what does work here.
            'Name the problem from the painting first'
          ) : (
            <>
              Read this room in Depth
              {letterKeys ? (
                <>
                  {' '}
                  <kbd>E</kbd>
                </>
              ) : null}{' '}
              — from the painting down to its code
            </>
          )}
        </p>
      </div>
    );
  }

  if (!sign) {
    return (
      <div ref={barRef} className="mroom-lensbar" data-state="idle">
        <p className="mroom-lensbar__hint">
          Point at a sign to decode it · <kbd>W</kbd> walks the room
        </p>
      </div>
    );
  }

  const fragment = cueCodeBlock(sign.code).fragments[0];
  const match = cueLines.get(sign.factId);
  const first = match?.lines[0];
  const names = match?.matched.slice(0, 3) ?? [];

  return (
    <div
      ref={barRef}
      className="mroom-lensbar"
      data-state="focused"
      data-lane={sign.lane}
      data-mroom-slot={sign.slot}
      data-expanded={expanded ? 'true' : 'false'}
      onFocus={() => {
        held.current = true;
      }}
      // A removed button blurs nothing; any other blur is focus moving on.
      onBlur={(event) => {
        if (event.target.isConnected) held.current = false;
      }}
    >
      <span className="mroom-lensbar__chip">
        {sign.dotNumber !== null ? (
          <span className="mroom-lensbar__num">{sign.dotNumber}</span>
        ) : null}
        {SIGN_LANE_LABEL[sign.lane]}
        {sign.lane === 'act' || sign.lane === 'twist' ? ` · ${humanizeSlot(sign.slot)}` : ''}
      </span>
      <strong className="mroom-lensbar__name">{sign.name}</strong>
      <span className="mroom-lensbar__detail" id={detailId}>
        <span className="mroom-lensbar__arrow" aria-hidden="true">
          →
        </span>
        {fragment ? (
          <code className="mroom-lensbar__code">{fragment}</code>
        ) : (
          <span className="mroom-lensbar__meaning">
            {sign.meaning ?? (sign.hasCode ? sign.code : 'carries no code')}
          </span>
        )}
        {sign.codeLines > 0 ? (
          <span className="mroom-lensbar__lines">
            · {linesMention(sign.codeLines)}{' '}
            {names.map((name, index) => (
              <span key={name}>
                {index ? ', ' : ''}
                <code>{name}</code>
              </span>
            ))}
          </span>
        ) : null}
      </span>
      <button
        tabIndex={0}
        type="button"
        className="mroom-lensbar__more"
        aria-expanded={expanded}
        aria-controls={detailId}
        aria-label={expanded ? 'Hide the decode' : 'Show the decode'}
        onClick={() => setExpanded((open) => !open)}
      >
        <ChevronDownIcon aria-hidden="true" />
      </button>
      <button
        tabIndex={0}
        type="button"
        className="mroom-lensbar__decode"
        onClick={() => setFace('spatial', { reveal: true })}
      >
        Decode <span aria-hidden="true">›</span>
      </button>
      {first !== undefined ? (
        <button
          tabIndex={0}
          type="button"
          className="mroom-lensbar__show"
          onClick={() => {
            focusSolution();
            setCodeOpen(true);
            revealLine(first);
          }}
        >
          Show in code <span aria-hidden="true">↓</span>
        </button>
      ) : null}
    </div>
  );
}
