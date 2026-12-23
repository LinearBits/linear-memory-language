import type { CSSProperties } from 'react';
import { Code2Icon } from 'lucide-react';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import { cueCodeDisplay } from '@/surfaces/learning/learn/memory-room/study/inferredCode';
import { useMemoryRoomStudy } from './MemoryRoomStudyContext';
import { bigONotationFromClimbCode } from '@/lib/memory/bigONotationArt';
import { BigONotationArtwork } from './BigONotationArtwork';

/**
 * What a dot means, and the code it means it in.
 *
 * One popover for the whole plate, placed at the active dot and flipped away
 * from the nearest edges. It lives in the stage's overlay slot — above the
 * hotspot layer and outside its clipping box — because the dot's own tooltip
 * is clipped at the plate edge, and a code block needs room.
 *
 * The read order is deliberate: the cue's name, then what it says about the
 * room, then the code it infers, then — only when the open solution actually
 * mentions those identifiers — a way to jump there. A cue whose inference is
 * prose (a climb bucket, a trap) shows no code block rather than a fake one.
 */
export function MemoryRoomCuePopover() {
  const { spec, activeFocus, pinnedFocus, mode, dotsSealed, domId } = useMemoryRoomScene();
  const { insight, revealLine, setCodeOpen, focusSolution, variant } = useMemoryRoomStudy();
  const { hotspot, fact, code, match } = insight;

  // The seal outranks every other rule here, exactly as it does in
  // `visibleHotspots`. This card is a dot-position renderer as much as a text
  // card — it anchors itself to `hotspot.x/y` below — so leaving it up during
  // the place-the-dots drill draws the answer over the question.
  if (dotsSealed) return null;
  if (!spec || !activeFocus || !hotspot || mode !== 'study') return null;

  const index = spec.hotspots.indexOf(hotspot);
  const pinned = Boolean(pinnedFocus);
  const block = cueCodeDisplay(code, spec.cueCodeLanguage, variant, match);
  const style = {
    '--mroom-cue-x': `${hotspot.x}%`,
    '--mroom-cue-y': `${hotspot.y}%`,
  } as CSSProperties;
  const firstLine = match.lines[0];
  const notation = fact?.slot === 'climb' ? bigONotationFromClimbCode(fact.code) : null;
  const repeatsTitle = fact?.value.trim() === hotspot.label.trim();
  const detail = fact?.detail && fact.detail !== fact.code ? fact.detail : null;

  return (
    // Named by id from the pinned dot's aria-controls — NOT a live region:
    // announcing the full card on every dot the pointer or Tab crosses is
    // noise, and the dot's own accessible name already carries the cue.
    <div
      className="mroom-cue"
      id={domId('panel', 'cue')}
      style={style}
      data-edge={hotspot.x > 62 ? 'end' : hotspot.x < 38 ? 'start' : 'center'}
      data-vertical={hotspot.y > 55 ? 'above' : 'below'}
      data-pinned={pinned ? 'true' : 'false'}
      data-mroom-slot={fact?.slot}
    >
      <header className="mroom-cue__head">
        <span className="mroom-cue__index" aria-hidden="true">
          {index + 1}
        </span>
        <div>
          <strong>{hotspot.label}</strong>
          {fact ? <small>{fact.slot.replace(/[-_]+/g, ' ')}</small> : null}
        </div>
      </header>

      {fact && (!repeatsTitle || detail) ? (
        <p className="mroom-cue__value">
          {repeatsTitle ? null : fact.value}
          {detail ? (
            <span className="mroom-cue__detail">
              {repeatsTitle ? '' : ' — '}
              {detail}
            </span>
          ) : null}
        </p>
      ) : !fact ? (
        <p className="mroom-cue__value">{hotspot.detail}</p>
      ) : null}

      {pinned && notation ? <BigONotationArtwork notation={notation} /> : null}

      {block ? (
        <section className="mroom-cue__code" aria-label="Code related to this cue">
          <p className="mroom-cue__eyebrow">
            <Code2Icon aria-hidden="true" /> {block.label}
          </p>
          {block.fragments.length ? (
            <pre>
              <code>{block.fragments.join('\n')}</code>
            </pre>
          ) : null}
          {block.prose && (block.fragments.length === 0 || block.prose.length < 160) ? (
            <p className="mroom-cue__prose">{block.prose}</p>
          ) : null}
          {match.lines.length && firstLine !== undefined ? (
            <button
              type="button"
              className="mroom-cue__jump"
              // Reachable by Tab only once pinned: while the popover follows
              // hover/focus, tabbing off the dot would unmount it mid-move and
              // drop focus to <body>. Enter on the dot pins; then Tab.
              tabIndex={pinned ? 0 : -1}
              onClick={() => {
                focusSolution();
                setCodeOpen(true);
                revealLine(firstLine);
              }}
            >
              {match.lines.length} {match.lines.length === 1 ? 'line mentions' : 'lines mention'}{' '}
              {match.matched.slice(0, 3).join(', ')}
              {variant?.lang ? ` in ${variant.lang}` : ''}
            </button>
          ) : null}
        </section>
      ) : null}

      {!pinned ? <p className="mroom-cue__hint">Tap, click or press Enter to pin</p> : null}
    </div>
  );
}
