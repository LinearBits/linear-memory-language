import { useMemo, type PointerEvent } from 'react';
import { useMemoryRoomStudy } from '../../rooms/house';
import {
  focusFor,
  focusMatches,
  relatedHotspot,
  useMemoryRoomScene,
} from '../../rooms/houseConsole';
import { cuedLines } from './cuedLines';

/**
 * The whole solution at a glance: one tick per line a room sign mentions, at
 * that line's height in the file and in its sign's lane colour, beside the
 * code pane's scroller.
 *
 * Decoration with one shortcut, so it is hidden from assistive tech: pressing
 * anywhere on the ruler pins the sign of the nearest tick. The lines
 * themselves are the accessible road (clicking one pins the same sign).
 * Nothing shows in recall or while the dots are sealed: the ticks are a map
 * of where each sign sits in the code.
 */
export function SignalRuler() {
  const { scene, cueLines, variant, insight } = useMemoryRoomStudy();
  const { mode, dotsSealed, pinnedFocus, pinFocus } = useMemoryRoomScene();
  const ticks = useMemo(
    () => [...cuedLines(scene, cueLines)].sort(([left], [right]) => left - right),
    [cueLines, scene],
  );
  const text = variant?.text;
  const span = useMemo(() => Math.max(1, (text ?? '').split('\n').length - 1), [text]);

  if (mode !== 'study' || dotsSealed || text === undefined || !ticks.length) return null;

  const lit = new Set(insight.match.lines);

  const pinNearest = (event: PointerEvent<HTMLDivElement>) => {
    // A press on a 0.5rem strip is a pick, not the start of a text selection.
    event.preventDefault();
    let nearest = -1;
    let distance = Infinity;
    event.currentTarget
      .querySelectorAll<HTMLElement>('.mroom-ruler__tick')
      .forEach((tick, index) => {
        const rect = tick.getBoundingClientRect();
        const away = Math.abs(rect.top + rect.height / 2 - event.clientY);
        if (away < distance) {
          nearest = index;
          distance = away;
        }
      });
    const cue = ticks[nearest]?.[1];
    if (!cue) return;
    const focus = focusFor(relatedHotspot(scene, { factId: cue.factId }), { factId: cue.factId });
    // pinFocus toggles on a repeated focus; pressing a tick of the pinned sign keeps the pin.
    if (!focusMatches(pinnedFocus, focus)) pinFocus(focus);
  };

  return (
    <div className="mroom-ruler" aria-hidden="true" onPointerDown={pinNearest}>
      {ticks.map(([line, cue]) => (
        <span
          key={line}
          className="mroom-ruler__tick"
          style={{ top: `${(line / span) * 100}%` }}
          data-mroom-slot={cue.slot}
          data-hit={lit.has(line) ? 'true' : undefined}
          data-pinned={pinnedFocus && lit.has(line) ? 'true' : undefined}
        />
      ))}
    </div>
  );
}
