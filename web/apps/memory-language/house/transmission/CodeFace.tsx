import { useEffect, useMemo, useRef, type MouseEvent, type PointerEvent } from 'react';
import { useMemoryRoomStudy } from '../../rooms/house';
import {
  MemoryRoomStudyCode,
  focusFor,
  relatedHotspot,
  useMemoryRoomScene,
} from '../../rooms/houseConsole';
import { consoleTabId } from '../console/consoleContext';
import { SIGN_LANES, SIGN_LANE_LABEL, signLane } from '../signs/lanes';
import { cuedLines } from './cuedLines';
import { SignalRuler } from './SignalRuler';
import './transmission.css';

function cueFactOf(node: EventTarget | null): string | null {
  if (!(node instanceof Element)) return null;
  return node.closest<HTMLElement>('[data-mroom-cue-fact]')?.dataset.mroomCueFact ?? null;
}

/**
 * The console's Code face: the solution, read as a transmission from the
 * painting.
 *
 * The shared code pane does the reading (cue marks, click-a-line-to-pin, the
 * recall cover); this face adds the lane gutter, the signal ruler beside it,
 * and the reverse pointer: resting on a line a sign mentions lights that
 * sign's dot on the plate. The counts stay lexical ("lines mention"), because
 * that is all the match is.
 *
 * `active` is the console's to give; the face stays mounted either way so the
 * pane keeps its scroll and its type-along run.
 */
export function CodeFace({
  active,
  onCompareSimilar,
}: Readonly<{ active: boolean; onCompareSimilar: () => void }>) {
  const { scene, cueLines, variant, insight } = useMemoryRoomStudy();
  const { mode, dotsSealed, activeFocus, previewFocus } = useMemoryRoomScene();
  const studying = mode === 'study';
  const cued = useMemo(() => cuedLines(scene, cueLines), [cueLines, scene]);
  const lanes = useMemo(() => {
    const present = new Set([...cued.values()].map((cue) => signLane(cue.slot)));
    return SIGN_LANES.filter((lane) => present.has(lane));
  }, [cued]);

  // The sign this face is previewing, so moving between tokens of one line,
  // or between two lines of the same sign, is not a flicker of null focus.
  const previewing = useRef<string | null>(null);
  // Esc can clear the preview under a resting pointer; the next move along
  // that same line should light it again.
  useEffect(() => {
    if (!activeFocus) previewing.current = null;
  }, [activeFocus]);

  // Anything the pointer enters in the face settles the preview: a sign's
  // line previews that sign, anything else (a plain line, the gutter between
  // lines, the recall cover) lets the preview go. A sealed plate refuses the
  // preview, so it is not remembered as shown.
  const onPointerOver = (event: PointerEvent<HTMLElement>) => {
    const factId = studying && !dotsSealed ? cueFactOf(event.target) : null;
    if (factId === previewing.current) return;
    previewing.current = factId;
    previewFocus(factId ? focusFor(relatedHotspot(scene, { factId }), { factId }) : null);
  };

  const onPointerOut = (event: PointerEvent<HTMLElement>) => {
    const next = event.relatedTarget;
    if (!previewing.current || (next instanceof Node && event.currentTarget.contains(next))) return;
    previewing.current = null;
    previewFocus(null);
  };

  // The button goes inert with this face; its focus moves to the Similar tab
  // rather than falling to `<body>`.
  const compareSimilar = (event: MouseEvent<HTMLButtonElement>) => {
    const focused = event.currentTarget === document.activeElement;
    onCompareSimilar();
    if (focused) document.getElementById(consoleTabId('similar'))?.focus();
  };

  const count = cued.size;
  const hasDepthSteps =
    /Depth(?: Preview)?$/.test(scene.variantLabel ?? '') &&
    scene.facts.some((fact) => fact.code?.trim());

  return (
    <section
      className="mroom-codeface"
      data-active={active ? 'true' : 'false'}
      data-focus-slot={studying ? insight.fact?.slot : undefined}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    >
      <div className="mroom-codeface__head">
        {studying && variant ? (
          <p className="mroom-codeface__count">
            {count ? (
              <>
                <strong>{count}</strong> {count === 1 ? 'line mentions' : 'lines mention'} a room
                sign
              </>
            ) : hasDepthSteps ? (
              'The room signs map to the implementation steps below'
            ) : (
              'No line mentions a room sign'
            )}
          </p>
        ) : null}
        {studying && lanes.length ? (
          <ul className="mroom-codeface__legend" aria-label="Sign lanes in this solution">
            {lanes.map((lane) => (
              <li key={lane} data-lane={lane}>
                <span className="mroom-codeface__pip" aria-hidden="true" />
                {SIGN_LANE_LABEL[lane]}
              </li>
            ))}
          </ul>
        ) : null}
        <button
          tabIndex={0}
          type="button"
          className="mroom-codeface__similar"
          onClick={compareSimilar}
        >
          Compare with a similar solution →
        </button>
      </div>
      <div className="mroom-codeface__body">
        <MemoryRoomStudyCode className="mroom-console__code" followFocus="pane" />
        <SignalRuler />
      </div>
    </section>
  );
}
