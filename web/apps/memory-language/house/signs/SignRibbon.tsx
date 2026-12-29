import { useEffect, useMemo, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import {
  BrainCircuitIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XIcon,
} from 'lucide-react';
import { rovingKeyDown } from '@/lib/utils/rovingFocus';
import { readReducedMotion } from '@/lib/utils/useReducedMotion';
import { useMemoryRoomStudy } from '../../rooms/house';
import {
  focusFor,
  focusMatches,
  humanizeSlot,
  relatedHotspot,
  useMemoryRoomScene,
  useMemoryRoomStudyActivity,
  type MemoryRoomSceneFocus,
} from '../../rooms/houseConsole';
import { TOUR_ANCHORS, tourAnchor } from '@/shell/memoryLanguageAccessSeam';
import { useRoomConsole, useRoomConsoleLaneFocus } from '../console/consoleContext';
import { CipherSign } from './CipherSign';
import { SIGN_LANE_LABEL, SIGN_LANES } from './lanes';
import { linesMention, type RoomSign, useRoomSigns } from './roomSigns';
import { useSignMastery } from './signMastery';
import './signs.css';

/** What a screen reader hears for a tile: the whole decode in one breath. */
function tileName(sign: RoomSign, trained: boolean): string {
  const slot = humanizeSlot(sign.slot);
  const named =
    sign.name === sign.value || sign.name.toLowerCase() === slot.toLowerCase()
      ? ''
      : ` ${sign.name}${sign.family ? `, beacon of ${sign.family}` : ''}.`;
  const lines = !sign.hasCode
    ? 'Carries no code.'
    : sign.codeLines
      ? `${linesMention(sign.codeLines)} it.`
      : 'Code cue in the room steps.';
  const honesty =
    sign.placement === 'derived'
      ? ' Position approximate.'
      : sign.standIn
        ? ' Not in this painting.'
        : '';
  const number = sign.dotNumber ?? sign.order + 1;
  return `${number}. ${SIGN_LANE_LABEL[sign.lane]} · ${slot}: ${sign.value}.${named} ${lines}${honesty}${trained ? ' Trained.' : ''}`;
}

/**
 * The room's signs as a filmstrip under the plate: every cue grouped by lane,
 * in read order within its lane, each one the cipher picture it stands for.
 *
 * A listbox with one tab stop. Pointing at a tile lights its dot exactly as
 * the dot itself would (preview); choosing one pins it, and mid-walk choosing
 * one moves the walk there. It reaches every cue, including the ones the 1–9
 * keys cannot. In recall it is replaced outright — the tiles are the answers.
 */
export function SignRibbon() {
  const {
    spec,
    mode,
    setMode,
    isVerified,
    dotsSealed,
    activeFocus,
    pinnedFocus,
    previewFocus,
    pinFocus,
  } = useMemoryRoomScene();
  const { controls, immersive } = useMemoryRoomStudy();
  const { walk, walkDone, startWalk, stepWalk, stopWalk } = useMemoryRoomStudyActivity();
  const { face, pairsOpen } = useRoomConsole();
  const { laneFocus, setLaneFocus } = useRoomConsoleLaneFocus();
  const signs = useRoomSigns();
  const { mastered } = useSignMastery();
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [lastFocused, setLastFocused] = useState(0);
  // Read order interleaves the lanes (the twist comes before the supporting
  // act); the strip groups them so each lane is one run under one label.
  const tiles = useMemo(
    () => SIGN_LANES.flatMap((lane) => signs.filter((sign) => sign.lane === lane)),
    [signs],
  );

  const studying = mode === 'study';
  const pairsActive = pairsOpen && face === 'similar';
  const showSigns = studying && !pairsActive && isVerified && tiles.length > 0;
  const focusOf = (sign: RoomSign): MemoryRoomSceneFocus =>
    focusFor(spec ? relatedHotspot(spec, { factId: sign.factId }) : undefined, {
      factId: sign.factId,
    });
  const pinnedIndex = tiles.findIndex((sign) => focusMatches(pinnedFocus, focusOf(sign)));
  const walkedIndex = walk ? tiles.findIndex((sign) => sign.order === walk.index) : -1;
  const tabStop =
    walkedIndex >= 0
      ? walkedIndex
      : pinnedIndex >= 0
        ? pinnedIndex
        : Math.min(lastFocused, Math.max(0, tiles.length - 1));
  const centred = walk ? walkedIndex : pinnedIndex;

  // Keep the walked or pinned tile in view by scrolling the strip itself —
  // never scrollIntoView, which would drag the page and the console with it.
  useEffect(() => {
    const list = listRef.current;
    if (!list || centred < 0) return;
    const tile = list.querySelectorAll<HTMLElement>('[role="option"]')[centred];
    if (!tile) return;
    const listRect = list.getBoundingClientRect();
    const tileRect = tile.getBoundingClientRect();
    if (tileRect.left >= listRect.left && tileRect.right <= listRect.right) return;
    const left =
      list.scrollLeft + (tileRect.left - listRect.left) - (listRect.width - tileRect.width) / 2;
    if (typeof list.scrollTo === 'function') {
      list.scrollTo({ left, behavior: readReducedMotion() ? 'auto' : 'smooth' });
    } else {
      list.scrollLeft = left;
    }
  }, [centred]);

  // Finishing, stopping or dismissing the walk unmounts the transport button
  // under the pointer or the keyboard; focus lands on what replaces it (the
  // done beat, else the strip's tab stop), never on <body>. Only when focus
  // WAS in the transport: a walk run from the keys elsewhere keeps its focus.
  const transport = walk ? 'walk' : walkDone ? 'done' : null;
  const transportFocused = useRef(false);
  const nextCueRef = useRef<HTMLButtonElement | null>(null);
  const holdFocus = () => {
    transportFocused.current = true;
  };
  // A null relatedTarget is the button being removed (or the window losing
  // focus), not focus moving on.
  const releaseFocus = (event: FocusEvent) => {
    if (event.relatedTarget) transportFocused.current = false;
  };
  useEffect(() => {
    if (!transportFocused.current) return;
    transportFocused.current = false;
    if (document.activeElement !== document.body) return;
    rootRef.current
      ?.querySelector<HTMLElement>('.mroom-sigrib__done button, [role="option"][tabindex="0"]')
      ?.focus();
  }, [transport]);

  const walkable = controls.includes('walk');
  // Recall needs the rail, which the full plate leaves behind.
  const recallOffered = controls.includes('recall') && !immersive;
  const lanes = SIGN_LANES.filter((lane) => tiles.some((sign) => sign.lane === lane));

  const choose = (sign: RoomSign) => {
    if (walk && walk.index !== sign.order) startWalk(sign.order);
    else pinFocus(focusOf(sign));
  };

  const onTileKeyDown = (event: KeyboardEvent<HTMLLIElement>, sign: RoomSign) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    choose(sign);
  };

  return (
    <div
      ref={rootRef}
      className="mroom-sigrib"
      data-walking={walk ? 'true' : 'false'}
      {...tourAnchor(TOUR_ANCHORS.roomsKey)}
    >
      {showSigns && (!dotsSealed || walk || walkDone) ? (
        <div className="mroom-sigrib__head">
          {!dotsSealed ? (
            <div className="mroom-sigrib__legend" role="group" aria-label="Lane spotlight">
              {lanes.map((lane) => (
                <button
                  tabIndex={0}
                  key={lane}
                  type="button"
                  className="mroom-sigrib__lane-key"
                  data-lane={lane}
                  aria-pressed={laneFocus === lane}
                  aria-label={`Spotlight the ${SIGN_LANE_LABEL[lane]} lane`}
                  onClick={() => setLaneFocus(laneFocus === lane ? null : lane)}
                >
                  <span className="mroom-sigrib__lane-mark" aria-hidden="true" />
                  <span className="mroom-sigrib__lane-name" aria-hidden="true">
                    {SIGN_LANE_LABEL[lane]}
                  </span>
                  <span className="mroom-sigrib__lane-initial" aria-hidden="true">
                    {SIGN_LANE_LABEL[lane][0]}
                  </span>
                </button>
              ))}
            </div>
          ) : null}
          {walkable && walk ? (
            <span className="mroom-sigrib__walk" onFocus={holdFocus} onBlur={releaseFocus}>
              <span className="mroom-sigrib__count">
                {walk.index + 1} / {walk.length}
              </span>
              <button
                tabIndex={0}
                type="button"
                className="mroom-sigrib__step"
                aria-label="Previous cue"
                disabled={walk.index === 0}
                onClick={() => {
                  // Stepping onto the first cue disables this button, which would
                  // drop keyboard focus to <body>; hand it to Next instead.
                  if (walk.index === 1) nextCueRef.current?.focus();
                  stepWalk(-1);
                }}
              >
                <ChevronLeftIcon aria-hidden="true" />
              </button>
              <button
                tabIndex={0}
                ref={nextCueRef}
                type="button"
                className="mroom-sigrib__step"
                aria-label={walk.index + 1 === walk.length ? 'Finish the walk' : 'Next cue'}
                onClick={() => stepWalk(1)}
              >
                <ChevronRightIcon aria-hidden="true" />
              </button>
              <button
                tabIndex={0}
                type="button"
                className="mroom-sigrib__step"
                aria-label="Stop the walk"
                onClick={stopWalk}
              >
                <XIcon aria-hidden="true" />
              </button>
            </span>
          ) : walkable && walkDone ? (
            <span className="mroom-sigrib__done" onFocus={holdFocus} onBlur={releaseFocus}>
              <CheckIcon aria-hidden="true" />
              <span>Sentence walked</span>
              {recallOffered ? (
                <button
                  tabIndex={0}
                  type="button"
                  className="mroom-sigrib__recall"
                  onClick={() => setMode('recall')}
                >
                  <BrainCircuitIcon aria-hidden="true" /> Recall it
                  <kbd aria-hidden="true">R</kbd>
                </button>
              ) : null}
              <button
                tabIndex={0}
                type="button"
                className="mroom-sigrib__step"
                aria-label="Dismiss"
                onClick={stopWalk}
              >
                <XIcon aria-hidden="true" />
              </button>
            </span>
          ) : null}
        </div>
      ) : null}

      {!studying ? (
        <p className="mroom-sigrib__note">Signs are hidden while you recall.</p>
      ) : pairsActive ? (
        <p className="mroom-sigrib__note">Signs are hidden while drilling pairs.</p>
      ) : !showSigns ? (
        // The one place the page says so: the decode line steps aside rather
        // than repeating it. Written-but-unreviewed rooms say that, not "none".
        <p className="mroom-sigrib__note">
          {spec?.verification === 'authored' && !isVerified
            ? 'This plate’s signs are written and still in review.'
            : 'Signs not authored for this plate yet.'}
        </p>
      ) : dotsSealed ? (
        // The drill asks where the dots go; a strip of live tiles would read
        // as answers it then refuses to show.
        <p className="mroom-sigrib__note">Signs return after you place the dots.</p>
      ) : (
        <ol
          ref={listRef}
          className="mroom-sigrib__list"
          role="listbox"
          aria-label="Room signs"
          aria-orientation="horizontal"
          data-mroom-scroller
          // Cleared as the pointer leaves the strip, not each tile: the gaps
          // between tiles would flash the whole decode off and back on.
          onPointerLeave={() => previewFocus(null)}
          onKeyDown={(event) =>
            rovingKeyDown(event, '[role="option"]', {
              orientation: 'horizontal',
              activate: false,
            })
          }
        >
          {tiles.map((sign, index) => {
            const focus = focusOf(sign);
            const trained = Boolean(sign.questionId && mastered.has(sign.questionId));
            const laneStart = index === 0 || tiles[index - 1]!.lane !== sign.lane;
            return (
              <li
                key={sign.factId}
                className="mroom-sigrib__tile"
                role="option"
                tabIndex={index === tabStop ? 0 : -1}
                aria-selected={index === pinnedIndex}
                aria-label={tileName(sign, trained)}
                data-lane={sign.lane}
                data-mroom-slot={sign.slot}
                data-placement={sign.placement ?? undefined}
                data-standin={sign.standIn ? 'true' : undefined}
                data-lane-start={laneStart ? 'true' : undefined}
                data-active={focusMatches(activeFocus, focus) ? 'true' : 'false'}
                data-current={walk?.index === sign.order ? 'true' : 'false'}
                data-code={sign.hasCode ? undefined : 'none'}
                onPointerEnter={() => previewFocus(focus)}
                onFocus={() => {
                  setLastFocused(index);
                  previewFocus(focus);
                }}
                onBlur={() => previewFocus(null)}
                onClick={() => choose(sign)}
                onKeyDown={(event) => onTileKeyDown(event, sign)}
              >
                {laneStart ? (
                  <span className="mroom-sigrib__lane" aria-hidden="true">
                    {SIGN_LANE_LABEL[sign.lane]}
                  </span>
                ) : null}
                <span className="mroom-sigrib__art" aria-hidden="true">
                  <CipherSign sign={sign} size="tile" decorative />
                  {sign.dotNumber !== null ? (
                    <span className="mroom-sigrib__dot">{sign.dotNumber}</span>
                  ) : null}
                  {sign.codeLines > 0 ? (
                    <span className="mroom-sigrib__lines">
                      {sign.codeLines} {sign.codeLines === 1 ? 'line' : 'lines'}
                    </span>
                  ) : null}
                  {trained ? <span className="mroom-sigrib__pip" /> : null}
                </span>
                <span className="mroom-sigrib__name" aria-hidden="true">
                  {sign.name}
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
