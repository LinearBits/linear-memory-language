import { useEffect, useRef, useState, type ReactNode } from 'react';
import { IconClose, IconCollapse, IconExpand } from './Icons';

interface ModalProps {
  title: string;
  subtitle?: string;
  wide?: boolean;
  /** Lets users toggle between normal and expanded modal width. */
  expandable?: boolean;
  /** Optional shortcut hint shown beside footer actions (e.g. "Esc to close"). */
  shortcutHint?: ReactNode;
  onClose: () => void;
  footer?: ReactNode;
  children: ReactNode;
}

export function Modal({
  title,
  subtitle,
  wide,
  expandable = true,
  shortcutHint,
  onClose,
  footer,
  children,
}: ModalProps) {
  const [expanded, setExpanded] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  // Callers pass inline handlers; reading the latest one here keeps a parent
  // re-render from re-running the effect and moving focus back to Close.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const stops = [
        ...panelRef.current.querySelectorAll<HTMLElement>(
          'button:not(:disabled), a[href], input, select, textarea, [tabindex="0"]',
        ),
      ];
      const first = stops[0];
      const last = stops[stops.length - 1];
      const active = document.activeElement;
      const outside = !panelRef.current.contains(active) || active === panelRef.current;
      if (event.shiftKey ? outside || active === first : !panelRef.current.contains(active) || active === last) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, []);

  // Another item in the same dialog starts at its top. The button that asked for it is
  // disabled at the end of the list, which would drop the focus out of the dialog.
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
    const active = document.activeElement;
    if (!panelRef.current?.contains(active) || active?.matches(':disabled')) {
      panelRef.current?.focus({ preventScroll: true });
    }
  }, [title]);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className={`modal-panel${wide || expanded ? ' modal-panel--wide' : ''}${expanded ? ' modal-panel--expanded' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <header className="modal-head">
          <div>
            {subtitle && <span className="pill pill-brass">{subtitle}</span>}
            <h2 className="modal-title" aria-live="polite">{title}</h2>
          </div>
          <div className="modal-head-actions">
            {expandable && (
              <button
                type="button"
                className="modal-close modal-expand"
                onClick={() => setExpanded((prev) => !prev)}
                aria-pressed={expanded}
                aria-label={expanded ? 'Compact dialog width' : 'Expand dialog width'}
                title={expanded ? 'Compact width' : 'Expand width'}
              >
                {expanded ? <IconCollapse /> : <IconExpand />}
              </button>
            )}
            <button
              ref={closeRef}
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close dialog"
            >
              <IconClose />
            </button>
          </div>
        </header>
        <div ref={bodyRef} className="modal-body">{children}</div>
        {(footer || shortcutHint) && (
          <footer className="modal-foot">
            {shortcutHint ? <span className="modal-shortcut">{shortcutHint}</span> : <span />}
            <div className="modal-foot-actions">{footer}</div>
          </footer>
        )}
      </div>
    </div>
  );
}
