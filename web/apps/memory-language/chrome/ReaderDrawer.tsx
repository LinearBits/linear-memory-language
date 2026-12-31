import { useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2Icon, Minimize2Icon, XIcon } from 'lucide-react';
import { useFocusTrap } from '@/lib/utils/useFocusTrap';
import './drawer.css';

/**
 * A reading sheet docked to the right edge. It mounts on the page body: inside a
 * page panel the app header paints over the sheet's own title and close button.
 */
export function ReaderDrawer({
  label,
  eyebrow,
  title,
  closeLabel,
  wide = false,
  expandable = true,
  footer,
  suspended = false,
  initialFocusSelector = '.mlbible-drawer__close',
  onClose,
  children,
}: Readonly<{
  label: string;
  eyebrow: ReactNode;
  title: ReactNode;
  closeLabel: string;
  wide?: boolean;
  expandable?: boolean;
  footer?: ReactNode;
  suspended?: boolean;
  initialFocusSelector?: string | undefined;
  onClose: () => void;
  children: ReactNode;
}>) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  useFocusTrap(!suspended, panelRef, {
    onEscape: onClose,
    initialFocusSelector,
  });

  return createPortal(
    <div
      className="mlbible-drawer-backdrop"
      style={suspended ? { display: 'none' } : undefined}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className={`mlbible-drawer${wide ? ' mlbible-drawer--wide' : ''}${expanded ? ' mlbible-drawer--expanded' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
      >
        <header className="mlbible-drawer__head">
          <div className="mlbible-drawer__title-group">
            <p className="mlbible-drawer__eyebrow">{eyebrow}</p>
            <h2 className="mlbible-drawer__title">{title}</h2>
          </div>
          <div className="mlbible-drawer__actions">
            {expandable ? (
              <button
                tabIndex={0}
                type="button"
                className="mlbible-drawer__expand"
                aria-pressed={expanded}
                aria-label={expanded ? 'Restore drawer width' : 'Expand drawer width'}
                title={expanded ? 'Restore width' : 'Expand width'}
                onClick={() => setExpanded((prev) => !prev)}
              >
                {expanded ? (
                  <Minimize2Icon aria-hidden="true" className="size-3.5" />
                ) : (
                  <Maximize2Icon aria-hidden="true" className="size-3.5" />
                )}
              </button>
            ) : null}
            <button
              tabIndex={0}
              type="button"
              className="mlbible-drawer__close"
              aria-label={closeLabel}
              onClick={onClose}
            >
              <XIcon aria-hidden="true" className="size-4" />
            </button>
          </div>
        </header>
        <div className="mlbible-drawer__body">{children}</div>
        {footer ? <footer className="mlbible-drawer__foot">{footer}</footer> : null}
      </div>
    </div>,
    document.body,
  );
}
