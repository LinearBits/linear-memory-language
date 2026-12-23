import {
  useEffect,
  useId,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { useFocusTrap } from '@/lib/utils/useFocusTrap';
import type { SweepState } from './blitzSweepEngine';

export function BlitzSweepShell({
  children,
  labelledBy,
  onEscape,
  onKeyDown,
  phase,
}: Readonly<{
  children: ReactNode;
  labelledBy: string;
  onEscape: () => void;
  /**
   * The drill's keyboard surface. It hangs on the dialog itself rather than on
   * a wrapper inside it, so the panel's children stay direct children and a
   * host laying them out does not have to reach through a div it never styled.
   */
  onKeyDown?: ((event: ReactKeyboardEvent<HTMLDivElement>) => void) | undefined;
  phase: SweepState['phase'] | 'empty';
}>) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Hide the page behind the scrim from assistive tech, unless something
  // already did — then its bookkeeping stands and this adds nothing to undo.
  //
  // Declared BEFORE the focus trap: cleanups run in declaration order, and the
  // trap's cleanup restores focus to the control that opened the sweep, which
  // is a focus() that would be refused while its subtree is still inert.
  useEffect(() => {
    const panel = panelRef.current?.parentElement ?? null;
    const siblings = [...document.body.children].filter(
      (node): node is HTMLElement =>
        node instanceof HTMLElement && node !== panel && !node.hasAttribute('inert'),
    );
    const previous = siblings.map((node) => [node, node.getAttribute('aria-hidden')] as const);
    for (const node of siblings) {
      node.setAttribute('aria-hidden', 'true');
      node.setAttribute('inert', '');
    }
    return () => {
      for (const [node, ariaHidden] of previous) {
        if (ariaHidden === null) node.removeAttribute('aria-hidden');
        else node.setAttribute('aria-hidden', ariaHidden);
        node.removeAttribute('inert');
      }
    };
  }, []);

  useFocusTrap(true, panelRef, {
    onEscape,
    initialFocusSelector: '[data-blitz-primary]',
    restoreFocusSelector: '[data-blitz-toggle]',
  });

  return createPortal(
    <div className="mroom-blitz">
      <div
        ref={panelRef}
        className="mroom-blitz__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        data-phase={phase}
        onKeyDown={onKeyDown}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}

export function BlitzSweepEmpty({ onClose }: Readonly<{ onClose: () => void }>) {
  const titleId = useId();
  return (
    <BlitzSweepShell labelledBy={titleId} onEscape={onClose} phase="empty">
      <header className="mroom-blitz__head">
        <h2 id={titleId}>Blitz sweep</h2>
      </header>
      <p className="mroom-blitz__summary" role="status">
        There are no rooms on this walk to sweep. Open a wing with rooms in it, or widen the walk,
        and start the sweep from there.
      </p>
      <div className="mroom-blitz__grade">
        <button tabIndex={0} type="button" data-blitz-primary onClick={onClose}>
          Close
        </button>
      </div>
    </BlitzSweepShell>
  );
}
