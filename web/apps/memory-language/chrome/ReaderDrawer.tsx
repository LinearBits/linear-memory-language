import { useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { XIcon } from 'lucide-react';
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
  suspended?: boolean;
  initialFocusSelector?: string | undefined;
  onClose: () => void;
  children: ReactNode;
}>) {
  const panelRef = useRef<HTMLDivElement>(null);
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
        className={wide ? 'mlbible-drawer mlbible-drawer--wide' : 'mlbible-drawer'}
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
      </div>
    </div>,
    document.body,
  );
}
