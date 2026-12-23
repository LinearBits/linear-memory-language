import type { RefObject } from 'react';
import { BookOpenTextIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import type { CodeLink } from '@/lib/echoes/pairSimilarity';
import { toneStyle } from './CodeSplitPane';
import { lineLabel, linkState } from './codeSplitGeometry';
import { STRENGTH_LABEL } from './CodeSplitHeader';

export function CodeSplitDock({
  links,
  tones,
  hot,
  active,
  partsRef,
  onStep,
  onHover,
  onPick,
  onApproach,
}: Readonly<{
  links: readonly CodeLink[];
  tones: ReadonlyMap<string, number>;
  hot: string | null;
  active: string | null;
  partsRef: RefObject<HTMLOListElement | null>;
  onStep: (delta: number) => boolean;
  onHover: (id: string | null) => void;
  onPick: (id: string) => void;
  onApproach?: (() => void) | undefined;
}>) {
  const activeLink = links.find((link) => link.id === active);

  return (
    <div className="code-split__dock">
      {links.length > 1 ? (
        <div className="code-split__stepper" role="group" aria-label="Step matching parts">
          <button
            tabIndex={0}
            type="button"
            aria-label="Previous matching part"
            title="Previous part ([)"
            onClick={() => onStep(-1)}
          >
            <ChevronLeftIcon aria-hidden="true" />
          </button>
          <button
            tabIndex={0}
            type="button"
            aria-label="Next matching part"
            title="Next part (])"
            onClick={() => onStep(1)}
          >
            <ChevronRightIcon aria-hidden="true" />
          </button>
        </div>
      ) : null}
      <nav className="code-split__parts" aria-label="Matching parts">
        {links.length ? (
          <>
            <ol ref={partsRef} className="code-split__part-list">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    tabIndex={0}
                    type="button"
                    className="code-split__part"
                    data-link={link.id}
                    data-strength={link.strength}
                    data-state={linkState(link.id, hot, active)}
                    aria-pressed={active === link.id}
                    style={toneStyle(tones.get(link.id) ?? 0)}
                    onPointerEnter={() => onHover(link.id)}
                    onPointerLeave={() => onHover(null)}
                    onFocus={() => onHover(link.id)}
                    onBlur={() => onHover(null)}
                    onClick={() => onPick(link.id)}
                  >
                    <span className="code-split__part-n" aria-hidden="true">
                      {link.id.replace('link-', '')}
                    </span>
                    <span className="code-split__part-body">
                      <span className="code-split__part-label">{link.label}</span>
                      <span className="code-split__part-lines">
                        {lineLabel(link.left.start, link.left.end)}
                        <span aria-hidden="true"> ⇄ </span>
                        <span className="sr-only"> matches </span>
                        {lineLabel(link.right.start, link.right.end)}
                        <span className="code-split__part-kind">
                          {' '}
                          · {STRENGTH_LABEL[link.strength]}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="code-split__keys" aria-hidden="true">
              <kbd>[</kbd>
              <kbd>]</kbd> step
              {activeLink ? (
                <>
                  {' '}
                  · <kbd>Esc</kbd> clear
                </>
              ) : null}
            </p>
          </>
        ) : (
          <p className="code-split__none">
            These two are built from different pieces: no block, loop or named move lines up.
            {onApproach ? (
              <button tabIndex={0} type="button" onClick={onApproach}>
                <BookOpenTextIcon aria-hidden="true" /> Compare the approach instead
              </button>
            ) : null}
          </p>
        )}
      </nav>
    </div>
  );
}
