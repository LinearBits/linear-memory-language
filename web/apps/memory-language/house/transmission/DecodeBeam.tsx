import { useEffect, useId, useRef, useState } from 'react';
import { useMemoryRoomStudy } from '../../rooms/house';
import { useMemoryRoomScene } from '../../rooms/houseConsole';
import { beamPath, isBeside, type BeamRect } from './beamGeometry';
import './transmission.css';

const SOURCE = '.mroom-code-pane__source';
const HIT = '[data-mroom-hit]';
const LENS_ANCHOR = '[data-decode-anchor]';
/** Room around the dot the beam leaves bare, so the reticle and its number stay readable. */
const DOT_CLEARANCE = 3;

type BeamGeometry = Readonly<{
  key: string;
  d: string;
  startX: number;
  startY: number;
  startR: number;
  endX: number;
  endY: number;
  /** Half the landing line's height: the bracket the beam locks onto. */
  reach: number;
  clipped: 'above' | 'below' | null;
  /** Lines the sign mentions past the clipped edge. */
  more: number;
  slot: string | null;
  derived: boolean;
  /** Where the frame sits inside this svg, should the svg not cover it exactly. */
  offsetX: number;
  offsetY: number;
}>;

function escapeId(value: string): string {
  return typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
    ? CSS.escape(value)
    : value.replace(/[^\w-]/g, (char) => `\\${char}`);
}

/** Faces the console has put away are inert; a zero box is not on screen at all. */
function shown(element: Element): boolean {
  if (element.closest('[inert], [aria-hidden="true"]')) return false;
  const rect = element.getBoundingClientRect();
  return rect.width > 0 || rect.height > 0;
}

function sameGeometry(left: BeamGeometry | null, right: BeamGeometry | null): boolean {
  if (!left || !right) return left === right;
  return (Object.keys(left) as (keyof BeamGeometry)[]).every((key) => left[key] === right[key]);
}

type Landing = Readonly<{
  element: Element;
  container: BeamRect;
  clip: BeamRect | undefined;
  more: (clipped: 'above' | 'below') => number;
}>;

/**
 * The first mentioned line in view, else the nearest one, which the beam then
 * points toward. A line is in view when its middle is, the point the beam
 * lands on, so a sliver under the pane's edge counts as scrolled out.
 */
function codeLanding(frame: Element): Landing | null {
  for (const source of frame.querySelectorAll(SOURCE)) {
    if (!shown(source)) continue;
    const hits = [...source.querySelectorAll(HIT)];
    if (!hits.length) continue;
    const box = source.getBoundingClientRect();
    const middles = hits.map((hit) => {
      const rect = hit.getBoundingClientRect();
      return rect.top + rect.height / 2;
    });
    const awayFrom = (middle: number) =>
      middle < box.top ? box.top - middle : middle > box.bottom ? middle - box.bottom : 0;
    let nearest = 0;
    middles.forEach((middle, index) => {
      if (awayFrom(middle) < awayFrom(middles[nearest]!)) nearest = index;
    });
    return {
      element: hits[nearest]!,
      container: box,
      clip: box,
      more: (clipped) =>
        middles.filter((middle) => (clipped === 'above' ? middle < box.top : middle > box.bottom))
          .length,
    };
  }
  return null;
}

function lensLanding(frame: Element): Landing | null {
  const anchor = [...frame.querySelectorAll(LENS_ANCHOR)].find(shown);
  return anchor
    ? { element: anchor, container: anchor.getBoundingClientRect(), clip: undefined, more: () => 0 }
    : null;
}

/**
 * The decode beam: a line of light from the dot being pointed at, across the
 * console, to the solution line (or the decode lens cell) that names it.
 *
 * It is drawn only when every part of the claim is on screen and true: study
 * mode, dots not sealed, the dot drawn in this frame, a target to land on, a
 * mentioned line for `code`, and (unless told otherwise) the target standing
 * clear to the right of the plate, which is what turns it off in stacked
 * layouts. Derived dots get a dashed beam, as they get a dashed ring.
 *
 * Measuring is live only while something is focused: one rAF-throttled pass
 * per resize or scroll anywhere in the frame, re-querying by attribute each
 * time because the highlighter swaps line nodes under it. It never listens to
 * keys. aria-hidden: the lens text and the pane's "lines mention" head say
 * the same thing in words.
 */
export function DecodeBeam({
  frame,
  target,
  requireBeside = true,
}: Readonly<{ frame: string; target: 'code' | 'lens'; requireBeside?: boolean }>) {
  const { mode, dotsSealed, activeFocus, domId } = useMemoryRoomScene();
  const { insight } = useMemoryRoomStudy();
  const svgRef = useRef<SVGSVGElement>(null);
  // useId's colons are not safe inside a `url(#…)` reference.
  const maskId = `mroom-beam-mask-${useId().replace(/[^\w-]/g, '')}`;
  const [geometry, setGeometry] = useState<BeamGeometry | null>(null);

  const hotspotId = insight.hotspot?.id ?? activeFocus?.hotspotId ?? null;
  const hitKey = insight.match.lines.join(',');
  const live =
    mode === 'study' &&
    !dotsSealed &&
    activeFocus !== null &&
    hotspotId !== null &&
    (target === 'lens' || insight.match.lines.length > 0);
  const focusKey = live ? `${hotspotId}|${target}|${insight.fact?.id ?? ''}` : '';

  useEffect(() => {
    const svg = svgRef.current;
    const frameElement = svg?.closest(frame);
    if (!live || !svg || !frameElement || hotspotId === null) {
      setGeometry(null);
      return;
    }
    const hotspotSelector = `#${escapeId(domId('hotspot', hotspotId))}`;

    const read = (): BeamGeometry | null => {
      const hotspot = frameElement.querySelector<HTMLElement>(hotspotSelector);
      if (!hotspot) return null;
      const landing = target === 'code' ? codeLanding(frameElement) : lensLanding(frameElement);
      if (!landing) return null;
      const dot = hotspot.getBoundingClientRect();
      const plate = (hotspot.closest('.mroom-plate') ?? hotspot).getBoundingClientRect();
      if (requireBeside && !isBeside(plate, landing.container)) return null;
      const frameRect = frameElement.getBoundingClientRect();
      const svgRect = svg.getBoundingClientRect();
      const centreX = dot.left + dot.width / 2;
      const centreY = dot.top + dot.height / 2;
      // A dot the stage has scrolled away has no business sending a beam.
      if (
        centreY < frameRect.top ||
        centreY > frameRect.bottom ||
        centreX < frameRect.left ||
        centreX > frameRect.right
      ) {
        return null;
      }
      const to = landing.element.getBoundingClientRect();
      const path = beamPath(dot, to, frameRect, landing.clip);
      return {
        key: focusKey,
        d: path.d,
        startX: Math.round((centreX - frameRect.left) * 10) / 10,
        startY: Math.round((centreY - frameRect.top) * 10) / 10,
        startR: Math.round(Math.min(dot.width, dot.height) / 2 + DOT_CLEARANCE),
        endX: path.endX,
        endY: path.endY,
        reach: Math.min(12, Math.max(5, Math.round(to.height / 2))),
        clipped: path.clipped,
        more: path.clipped ? landing.more(path.clipped) : 0,
        slot: hotspot.dataset.mroomSlot ?? null,
        derived: hotspot.dataset.placement === 'derived',
        offsetX: Math.round(frameRect.left - svgRect.left),
        offsetY: Math.round(frameRect.top - svgRect.top),
      };
    };

    let frameRequest = 0;
    const measure = () => {
      frameRequest = 0;
      const next = read();
      setGeometry((current) => (sameGeometry(current, next) ? current : next));
    };
    const schedule = () => {
      if (!frameRequest) frameRequest = requestAnimationFrame(measure);
    };
    schedule();

    // The frame keeps its size while the plate's image lands or a face's pane
    // fills, so the two ends are watched as well.
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
    for (const element of [
      frameElement,
      ...frameElement.querySelectorAll(`.mroom-plate, ${SOURCE}, ${LENS_ANCHOR}`),
    ]) {
      resize?.observe(element);
    }
    // The highlighter swaps line nodes after a render and the pane re-marks
    // them; follow the marks rather than every DOM change in the frame.
    const remarked = new MutationObserver(schedule);
    remarked.observe(frameElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-mroom-hit', 'data-decode-anchor'],
    });
    frameElement.addEventListener('scroll', schedule, { capture: true, passive: true });
    window.addEventListener('scroll', schedule, { passive: true });

    return () => {
      if (frameRequest) cancelAnimationFrame(frameRequest);
      resize?.disconnect();
      remarked.disconnect();
      frameElement.removeEventListener('scroll', schedule, { capture: true });
      window.removeEventListener('scroll', schedule);
    };
    // `focusKey` and `hitKey` stand for the focus and its lines; `domId` is stable per provider.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusKey, hitKey, frame, target, requireBeside, live]);

  if (!live) return null;

  // Mounted bare until the first measure: the svg is how the beam finds its frame.
  const beam = geometry?.key === focusKey ? geometry : null;
  if (!beam) {
    return <svg ref={svgRef} className="mroom-beam" aria-hidden="true" focusable="false" />;
  }

  const left = Math.min(beam.startX, beam.endX) - 64;
  const top = Math.min(beam.startY, beam.endY) - 64;
  const width = Math.abs(beam.endX - beam.startX) + 128;
  const height = Math.abs(beam.endY - beam.startY) + 128;
  const lane = {
    'data-mroom-slot': beam.slot ?? undefined,
    'data-derived': beam.derived ? 'true' : 'false',
  };
  const more = beam.clipped && beam.more ? `+${beam.more} ${beam.clipped}` : '';
  const chipWidth = Math.round((more.length * 0.62 + 1.2) * 100) / 100;
  const chevron =
    beam.clipped === 'above'
      ? `M ${beam.endX - 5} ${beam.endY + 5} L ${beam.endX} ${beam.endY} L ${beam.endX + 5} ${beam.endY + 5}`
      : `M ${beam.endX - 5} ${beam.endY - 5} L ${beam.endX} ${beam.endY} L ${beam.endX + 5} ${beam.endY - 5}`;

  return (
    <svg ref={svgRef} className="mroom-beam" aria-hidden="true" focusable="false" data-state="on">
      {/* Keyed by focus, so each new sign replays the draw-in; scroll re-measures keep it. */}
      <g
        key={beam.key}
        className="mroom-beam__trace"
        transform={`translate(${beam.offsetX} ${beam.offsetY})`}
        data-clipped={beam.clipped ?? undefined}
        {...lane}
      >
        <defs>
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x={left}
            y={top}
            width={width}
            height={height}
          >
            <rect x={left} y={top} width={width} height={height} fill="white" />
            <circle cx={beam.startX} cy={beam.startY} r={beam.startR} fill="black" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`}>
          <path
            className="mroom-beam__halo"
            d={beam.d}
            pathLength={beam.derived ? undefined : 1}
            {...lane}
          />
          <path
            className="mroom-beam__lane"
            d={beam.d}
            pathLength={beam.derived ? undefined : 1}
            {...lane}
          />
          <path className="mroom-beam__packet" d={beam.d} pathLength={1} {...lane} />
        </g>
        {beam.clipped ? (
          <>
            <path className="mroom-beam__chevron" d={chevron} />
            {more ? (
              // Sized in em off the chip's own (mono) font, so it fits the
              // label without a measuring pass; it hangs inside the pane edge.
              <g
                className="mroom-beam__chip"
                transform={`translate(${beam.endX + 10} ${beam.endY + (beam.clipped === 'above' ? 4 : -4)})`}
              >
                <rect
                  className="mroom-beam__chip-box"
                  y={beam.clipped === 'above' ? 0 : '-1.6em'}
                  width={`${chipWidth}em`}
                  height="1.6em"
                  rx="0.8em"
                />
                <text
                  className="mroom-beam__more"
                  x={`${chipWidth / 2}em`}
                  y={beam.clipped === 'above' ? '1.12em' : '-0.48em'}
                  textAnchor="middle"
                >
                  {more}
                </text>
              </g>
            ) : null}
          </>
        ) : (
          <>
            <path
              className="mroom-beam__bracket"
              d={`M ${beam.endX} ${beam.endY - beam.reach} V ${beam.endY + beam.reach}`}
            />
            <circle className="mroom-beam__cap" cx={beam.endX} cy={beam.endY} r={3} />
          </>
        )}
      </g>
    </svg>
  );
}
