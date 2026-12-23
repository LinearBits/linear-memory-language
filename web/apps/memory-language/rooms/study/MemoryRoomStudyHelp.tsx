import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { KeyboardIcon, XIcon } from 'lucide-react';
import { useBodyScrollLock } from '@/lib/utils/useBodyScrollLock';
import { useFocusTrap } from '@/lib/utils/useFocusTrap';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import { memoryRoomDotsDrillReady } from './DotsDrill';
import {
  useMemoryRoomStudy,
  useMemoryRoomStudyActivity,
  type MemoryRoomStudyControl,
} from './MemoryRoomStudyContext';
import { useMemoryRoomStudySlots } from './MemoryRoomStudySlots';

/**
 * The keyboard cheat sheet, on `?`.
 *
 * Lists only the keys that are live for THIS host right now — a dialog that
 * offers no Recall must not advertise `r`. Deliberately NOT marked as a study
 * surface: while the sheet is up the provider's foreign-modal guard pauses
 * every study key, so the sheet owns its own Escape and `?`.
 */
export function MemoryRoomStudyHelp({
  container = null,
}: Readonly<{
  /**
   * Where to portal. The immersive layer passes itself: a body portal would
   * sit invisible outside a native-fullscreened element.
   */
  container?: Element | null;
}>) {
  const { controls, immersive, setHelpOpen, pageHref, focusesSolution } = useMemoryRoomStudy();
  const { walk } = useMemoryRoomStudyActivity();
  const { isVerified, spec } = useMemoryRoomScene();
  const slots = useMemoryRoomStudySlots();
  const layerRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const hasDots = Boolean(isVerified && spec?.hotspots.length);

  const close = () => setHelpOpen(false);

  useFocusTrap(true, layerRef, {
    onEscape: close,
    initialFocusSelector: '[data-memory-room-help-close]',
  });
  useBodyScrollLock(true);

  useEffect(() => {
    // Capture phase, and Escape handled here too: a backdrop click can rest
    // focus on <body>, and an Escape that slipped past this sheet would close
    // the HOST layer underneath it instead.
    const onKey = (event: KeyboardEvent) => {
      const isToggle = event.key === '?' && !event.altKey && !event.ctrlKey && !event.metaKey;
      if (!isToggle && event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      // Calls the setter directly, not `close` — it is stable and this
      // effect can then bind once on mount instead of on every render.
      setHelpOpen(false);
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [setHelpOpen]);

  const offers = (control: MemoryRoomStudyControl) => controls.includes(control);
  const rows: ReadonlyArray<readonly [string, string]> = [
    ...(offers('annotations') && hasDots ? [['A', 'Annotations on the plate'] as const] : []),
    // Not in the full plate: recall needs the rail, which the layer leaves
    // behind — the key is blocked there and the sheet must not advertise it.
    ...(offers('recall') && isVerified && !immersive
      ? [['R', 'Cover the plate and recall'] as const]
      : []),
    ...(offers('walk') && isVerified ? [['W', 'Walk the room sentence'] as const] : []),
    ...(offers('narrate') && isVerified
      ? [['N', 'Read the room aloud — the walk steps itself'] as const]
      : []),
    ...(offers('dots-drill') && spec && memoryRoomDotsDrillReady(spec)
      ? [['D', 'Hide the dots and place them yourself'] as const]
      : []),
    ...(offers('immersive') ? [['F', 'Full plate'] as const] : []),
    ...(offers('code') ? [['C', focusesSolution ? 'Show Code' : 'Solution code'] as const] : []),
    ...(hasDots ? [['1–9', 'Pin the dot with that number'] as const] : []),
    ...(walk
      ? [['← →', 'Step the walk'] as const]
      : pageHref === null
        ? [['← →', 'Previous / next door of the house'] as const]
        : []),
    ['Esc', 'Unpin the cue, stop the walk, leave a layer'],
    ['?', 'This sheet'],
  ];

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={layerRef}
      className="mroom-help"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="mroom-help__card">
        <header className="mroom-help__head">
          <p id={titleId}>
            <KeyboardIcon aria-hidden="true" /> Keyboard
          </p>
          <button
            tabIndex={0}
            type="button"
            data-memory-room-help-close
            aria-label="Close the keyboard sheet"
            onClick={close}
          >
            <XIcon aria-hidden="true" />
          </button>
        </header>
        <dl className="mroom-help__keys">
          {rows.map(([keys, what]) => (
            <div key={keys}>
              <dt>
                <kbd>{keys}</kbd>
              </dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
        {/* The page's own keys yield to any aria-modal, so the full plate
            leaves every one of them dead. */}
        {slots?.helpExtras?.length && !immersive ? (
          <>
            <h3 className="mroom-help__extras-title">This page</h3>
            <dl className="mroom-help__keys mroom-help__extras">
              {slots.helpExtras.map(({ keys, label }) => (
                <div key={keys}>
                  <dt>
                    <kbd>{keys}</kbd>
                  </dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : null}
        {slots?.helpFooter && !immersive ? (
          <div className="mroom-help__footer">{slots.helpFooter}</div>
        ) : null}
      </div>
    </div>,
    container ?? document.body,
  );
}
