import { useCallback, useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { isEditableTarget } from '@/lib/utils/keyboard';
import { useBodyScrollLock } from '@/lib/utils/useBodyScrollLock';
import { useFocusTrap } from '@/lib/utils/useFocusTrap';

const ARROW_WIDGETS =
  '[role="slider"], [role="tablist"], [role="radiogroup"], [role="listbox"], [role="menu"], [role="spinbutton"]';

interface ReaderWindowOptions {
  panelRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
  minimized: boolean;
  setMinimized: (minimized: boolean) => void;
  step: (delta: number) => void;
  initialFocusSelector: string;
  expandedFocusSelector?: string;
  extraArrowOwners?: string;
}

export function useReaderWindow({
  panelRef,
  onClose,
  minimized,
  setMinimized,
  step,
  initialFocusSelector,
  expandedFocusSelector,
  extraArrowOwners,
}: ReaderWindowOptions) {
  const scrimRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLButtonElement>(null);
  const restoreContentFocus = useRef(false);
  const minimize = useCallback(() => setMinimized(true), [setMinimized]);
  const expand = useCallback(() => {
    restoreContentFocus.current = true;
    setMinimized(false);
  }, [setMinimized]);

  useFocusTrap(!minimized, panelRef, { onEscape: onClose, initialFocusSelector });
  useBodyScrollLock(!minimized);

  useLayoutEffect(() => {
    scrimRef.current?.toggleAttribute('inert', minimized);
  }, [minimized]);

  // The trap returns focus to the opener first. Move it to the dock or the restored spread afterward.
  useEffect(() => {
    if (minimized) {
      dockRef.current?.focus({ preventScroll: true });
      return;
    }
    if (!restoreContentFocus.current) return;
    restoreContentFocus.current = false;
    if (expandedFocusSelector) {
      panelRef.current
        ?.querySelector<HTMLElement>(expandedFocusSelector)
        ?.focus({ preventScroll: true });
    }
  }, [expandedFocusSelector, minimized, panelRef]);

  useEffect(() => {
    if (minimized) return;
    const widgets = extraArrowOwners ? ARROW_WIDGETS + ', ' + extraArrowOwners : ARROW_WIDGETS;
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (isEditableTarget(event.target) || event.isComposing) return;
      if (event.target instanceof Element && event.target.closest(widgets)) return;
      const focusedModal = document.activeElement?.closest('[aria-modal="true"]');
      if (focusedModal && focusedModal !== panelRef.current) return;
      event.preventDefault();
      if (!event.repeat) step(event.key === 'ArrowRight' ? 1 : -1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [extraArrowOwners, minimized, panelRef, step]);

  return { scrimRef, dockRef, minimize, expand };
}
