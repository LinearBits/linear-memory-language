import { FOCUSABLE_SELECTOR } from '@linearbits/sdk/ui';

/** Marks an element that is no control of its own while it holds focus, so it can draw a ring. */
export const LANDING = 'data-landing';

/** Focus fell to the page body, or stayed on a node that left the page. */
export function focusLost(): boolean {
  const active = document.activeElement;
  return active === null || active === document.body || !active.isConnected;
}

/**
 * Focuses `element`. One that is no control of its own (a `tabIndex={-1}`
 * heading) carries `data-landing` until focus moves on, so it shows a ring
 * even under `outline-none`.
 */
export function focusLanding(element: HTMLElement, options?: FocusOptions): void {
  element.focus(options);
  if (document.activeElement !== element || element.matches(FOCUSABLE_SELECTOR)) return;
  element.setAttribute(LANDING, '');
  const settle = () => {
    queueMicrotask(() => {
      if (document.activeElement === element && element.isConnected) {
        element.addEventListener('blur', settle, { once: true });
      } else {
        element.removeAttribute(LANDING);
      }
    });
  };
  element.addEventListener('blur', settle, { once: true });
}

/** The ring a landing element draws while it holds focus. */
export const landingRing =
  'outline-none data-[landing]:outline-2 data-[landing]:outline-offset-2 data-[landing]:outline-[var(--eh,currentColor)]';
