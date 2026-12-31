import { useEffect, useRef, useState, type ReactNode } from 'react';
import { KeyboardIcon, MoreHorizontalIcon } from 'lucide-react';

export interface RoomToolsMenuProps {
  readonly onOpenShortcuts: () => void;
  readonly operatorInfo: ReactNode;
  readonly launches: ReactNode;
  readonly discussion: ReactNode;
  readonly reactions: ReactNode;
  readonly scratch?: ReactNode;
}

/**
 * Compact `More` menu in the Room Console plaque bundling secondary launches,
 * operator metadata, Quick Scratch, reactions, and keyboard shortcuts so the
 * top workspace stays uncluttered.
 */
export function RoomToolsMenu({
  onOpenShortcuts,
  operatorInfo,
  launches,
  discussion,
  reactions,
  scratch,
}: RoomToolsMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="mroom-console__more">
      <button
        ref={triggerRef}
        tabIndex={0}
        type="button"
        className="mroom-console__more-trigger"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="More room tools"
        onClick={() => setOpen((was) => !was)}
      >
        <MoreHorizontalIcon aria-hidden="true" className="size-4" />
        <span>More</span>
      </button>

      {open ? (
        <div className="mroom-console__more-popover" role="menu" aria-label="Room actions">
          {launches ? <div className="mroom-console__more-group">{launches}</div> : null}
          {scratch ? <div className="mroom-console__more-group">{scratch}</div> : null}
          {operatorInfo ? <div className="mroom-console__more-group">{operatorInfo}</div> : null}
          {discussion || reactions ? (
            <div className="mroom-console__more-group">
              {discussion}
              {reactions}
            </div>
          ) : null}
          <button
            tabIndex={0}
            type="button"
            className="mroom-console__more-item"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onOpenShortcuts();
            }}
          >
            <KeyboardIcon aria-hidden="true" className="size-4" />
            <span>Keyboard shortcuts</span>
            <kbd aria-hidden="true">?</kbd>
          </button>
        </div>
      ) : null}
    </div>
  );
}
