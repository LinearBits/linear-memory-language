import { useEffect, useMemo, useRef } from 'react';
import {
  BrainCircuitIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FootprintsIcon,
  XIcon,
} from 'lucide-react';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import { useMemoryRoomStudy, useMemoryRoomStudyActivity } from './MemoryRoomStudyContext';
import { useMemoryRoomStudySlots } from './MemoryRoomStudySlots';
import { focusFor, focusMatches, humanizeSlot, orderedFacts, relatedHotspot } from './studyFocus';

/**
 * The room sentence as one glanceable row under the plate: a chip per cue in
 * grammar read order — door → anchor → data → oddity, then the rest.
 *
 * Pointing at a chip lights its dot, clicking pins it; the Walk button steps
 * the sentence one cue at a time (W, then ← →). During a walk the current
 * chip is the scrubber — clicking any chip jumps the walk there.
 *
 * Hidden in recall on purpose: the chips ARE the answers.
 */
export function MemoryRoomSentenceStrip({
  className = '',
  offerWalk = true,
}: Readonly<{
  className?: string;
  /**
   * The page already offers Walk in the mode row. Dialog / immersive hosts
   * keep the idle Walk chip here.
   */
  offerWalk?: boolean;
}>) {
  const { spec, mode, setMode, isVerified, activeFocus, pinnedFocus, previewFocus, pinFocus } =
    useMemoryRoomScene();
  const { controls, immersive } = useMemoryRoomStudy();
  const { walk, walkDone, startWalk, stepWalk, stopWalk } = useMemoryRoomStudyActivity();
  const stripLead = useMemoryRoomStudySlots()?.stripLead;
  const facts = useMemo(() => (spec ? orderedFacts(spec) : []), [spec]);
  const rootRef = useRef<HTMLDivElement>(null);

  // Finishing or stopping the walk unmounts the stepping cluster — the
  // control under the pointer or the keyboard. Focus falls back to whatever
  // replaces it (the done beat's first button, or Walk), never to <body>.
  const wasWalking = useRef(false);
  useEffect(() => {
    if (!walk && wasWalking.current && document.activeElement === document.body) {
      rootRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
    }
    wasWalking.current = Boolean(walk);
  }, [walk]);

  if (!spec || !isVerified || !facts.length || mode !== 'study') return null;
  const walkable = controls.includes('walk');
  // Not in the full plate: recall needs the rail, which the layer leaves
  // behind — mirrors the keyboard 'r' shortcut's own immersive guard.
  const recallOffered = controls.includes('recall') && !immersive;

  return (
    <div
      ref={rootRef}
      className={`mroom-strip ${className}`.trim()}
      data-walking={walk ? 'true' : 'false'}
    >
      {walkable ? (
        walk ? (
          <span className="mroom-strip__walking">
            <span className="mroom-strip__count" aria-live="polite">
              {walk.index + 1} / {walk.length}
            </span>
            <button
              tabIndex={0}
              type="button"
              className="mroom-strip__step"
              aria-label="Previous cue"
              disabled={walk.index === 0}
              onClick={() => stepWalk(-1)}
            >
              <ChevronLeftIcon aria-hidden="true" />
            </button>
            <button
              tabIndex={0}
              type="button"
              className="mroom-strip__step"
              aria-label={walk.index + 1 === walk.length ? 'Finish the walk' : 'Next cue'}
              onClick={() => stepWalk(1)}
            >
              <ChevronRightIcon aria-hidden="true" />
            </button>
            <button
              tabIndex={0}
              type="button"
              className="mroom-strip__step"
              aria-label="Stop the walk"
              onClick={stopWalk}
            >
              <XIcon aria-hidden="true" />
            </button>
          </span>
        ) : walkDone ? (
          // The beat after the last cue: the sentence is read, and the whole
          // point of reading it is to try to give it back. Announced politely
          // — completion and abort must not be indistinguishable.
          <span className="mroom-strip__done" role="status">
            <CheckIcon aria-hidden="true" />
            <span>Sentence walked</span>
            {recallOffered ? (
              <button tabIndex={0} type="button" onClick={() => setMode('recall')}>
                <BrainCircuitIcon aria-hidden="true" /> Recall it
                <kbd aria-hidden="true">R</kbd>
              </button>
            ) : null}
            <button
              tabIndex={0}
              type="button"
              className="mroom-strip__step"
              aria-label="Dismiss"
              onClick={stopWalk}
            >
              <XIcon aria-hidden="true" />
            </button>
          </span>
        ) : offerWalk ? (
          <button
            tabIndex={0}
            type="button"
            className="mroom-strip__walk"
            title="Read the room one cue at a time (W)"
            onClick={() => startWalk()}
          >
            <FootprintsIcon aria-hidden="true" />
            <span>Walk</span>
            <kbd aria-hidden="true">W</kbd>
          </button>
        ) : null
      ) : null}

      <ol className="mroom-strip__chips" aria-label="Room sentence">
        {facts.map((fact, index) => {
          const hotspot = relatedHotspot(spec, { factId: fact.id });
          const focus = focusFor(hotspot, { factId: fact.id });
          const active = focusMatches(activeFocus, focus);
          const pinned = focusMatches(pinnedFocus, focus);
          const dotNumber = hotspot ? spec.hotspots.indexOf(hotspot) + 1 : null;
          const current = walk?.index === index;
          return (
            <li key={fact.id}>
              <button
                tabIndex={0}
                type="button"
                data-mroom-slot={fact.slot}
                data-active={active ? 'true' : 'false'}
                data-pinned={pinned ? 'true' : 'false'}
                data-current={current ? 'true' : 'false'}
                aria-pressed={pinned}
                aria-label={`${humanizeSlot(fact.slot)}: ${fact.value}`}
                title={fact.value}
                onPointerEnter={() => previewFocus(focus)}
                onPointerLeave={() => previewFocus(null)}
                onFocus={() => previewFocus(focus)}
                onBlur={() => previewFocus(null)}
                onClick={() => {
                  // Mid-walk a chip is the scrubber. Otherwise this is a
                  // plain pin toggle, matching the Rail's chips.
                  if (walk && walk.index !== index) startWalk(index);
                  else pinFocus(focus);
                }}
              >
                {stripLead ? (
                  <span className="mroom-strip__lead" aria-hidden="true">
                    {stripLead(fact)}
                  </span>
                ) : null}
                {dotNumber !== null ? <span aria-hidden="true">{dotNumber}</span> : null}
                {humanizeSlot(fact.slot)}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
