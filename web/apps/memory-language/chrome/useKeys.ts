import { useEffect, useRef } from 'react';

/** Typing in a field, or working inside a dialog: page keys stay out of the way. */
function busyTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.closest('input,textarea,select,[role="dialog"],[role="alertdialog"]') !== null
  );
}

/**
 * Page keys (`ArrowLeft`, `/`) while `enabled`: none with a modifier, none
 * while typing or behind a modal, and none the event's target already handled.
 */
export function useKeys(
  bindings: Readonly<Record<string, (() => void) | undefined>>,
  enabled = true,
): void {
  const latest = useRef(bindings);
  latest.current = bindings;
  useEffect(() => {
    if (!enabled) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (busyTarget(event.target) || document.querySelector('[aria-modal="true"]')) return;
      const run = latest.current[event.key];
      if (!run) return;
      event.preventDefault();
      run();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [enabled]);
}
