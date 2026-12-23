import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MonitorUpIcon, XIcon } from 'lucide-react';
import {
  enterFullscreen,
  exitFullscreen,
  fullscreenAvailable,
  fullscreenElement,
} from '@linearbits/shared/browser/fullscreen';
import { useBodyScrollLock } from '@/lib/utils/useBodyScrollLock';
import { useFocusTrap } from '@/lib/utils/useFocusTrap';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import { MemoryRoomSentenceStrip } from './MemoryRoomSentenceStrip';
import { MemoryRoomStudyCode } from './MemoryRoomStudyCode';
import { MemoryRoomStudyHelp } from './MemoryRoomStudyHelp';
import { MemoryRoomStudyPlate } from './MemoryRoomStudyPlate';
import { useMemoryRoomStudySlots } from './MemoryRoomStudySlots';
import { useMemoryRoomStudy, type MemoryRoomStudyControl } from './MemoryRoomStudyContext';
import { MemoryRoomStudyToolbar } from './MemoryRoomStudyToolbar';

/** What the full plate offers — no Recall; its prompts live in the rail. */
const IMMERSIVE_CONTROLS: readonly MemoryRoomStudyControl[] = [
  'annotations',
  'walk',
  'narrate',
  'dots-drill',
  'code',
];

/**
 * The full plate.
 *
 * A fixed layer over everything, dark in every theme, with the painting
 * fitted to whatever is left after one thin strip of controls. Dots and the
 * cue popover stay; the solution is a drawer that slides in from the right
 * on request (C), so the room can be read with the code beside it or without.
 *
 * A modal dialog in the accessibility sense, and a nested one when opened
 * from the problem dialog: `useFocusTrap` already hands Escape and Tab to
 * whichever modal holds focus, so the two do not fight. Escape leaves the
 * layer first; a second Escape is the host's to handle.
 */
export function MemoryRoomImmersive() {
  const { subject, scene, setImmersive, codeOpen, setCodeOpen, helpOpen, controls } =
    useMemoryRoomStudy();
  const slots = useMemoryRoomStudySlots();
  /**
   * What the full plate offers, INTERSECTED with what the host offers.
   *
   * The layer has its own shorter list (no Recall — the prompts live in the
   * rail it leaves behind), but taking that list literally grew buttons the
   * host had switched off, advertising keys the provider refuses. The host's
   * `controls` gate the keys, so they have to gate the buttons too.
   */
  const immersiveControls = useMemo(
    () =>
      IMMERSIVE_CONTROLS.filter(
        (control) => controls.includes(control) && !(slots?.concealIdentity && control === 'code'),
      ),
    [controls, slots?.concealIdentity],
  );
  const { mode } = useMemoryRoomScene();
  const layerRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [nativeFullscreen, setNativeFullscreen] = useState(false);
  // Whole-screen mode is a document-wide capability, not a per-render one: an
  // embedded plate (an iframe with no allow="fullscreen") can never have it, and
  // asking anyway logs a permissions-policy violation. Hide the control instead
  // of shipping a button whose only effect is a console warning.
  const canNativeFullscreen = useMemo(() => fullscreenAvailable(layerRef.current), []);

  const leave = useCallback(() => {
    if (fullscreenElement() === layerRef.current) {
      void exitFullscreen()?.catch(() => undefined);
    }
    setImmersive(false);
  }, [setImmersive]);

  // Hide the app behind the layer from assistive tech, unless a dialog already
  // did — then its bookkeeping stands and this layer adds nothing to undo.
  //
  // Declared BEFORE the focus trap on purpose: cleanups run in declaration
  // order, and the trap's cleanup restores focus to the toggle inside #root —
  // a focus() that is refused while #root is still inert. (The same ordering
  // rule the dialog shell follows.)
  useEffect(() => {
    const layer = layerRef.current;
    // Everything else at the top level: the app root, and any dialog panel
    // portaled beside it (the problem dialog this may have opened from).
    const siblings = [...document.body.children].filter(
      (node): node is HTMLElement =>
        node instanceof HTMLElement && node !== layer && !node.hasAttribute('inert'),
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

  useFocusTrap(true, layerRef, {
    onEscape: leave,
    initialFocusSelector: '[data-memory-room-leave]',
    // Leaving lands on the control that opened the layer, wherever the host
    // keeps it; the element focused before (often `<main>`) is a poor return.
    restoreFocusSelector: '[data-memory-room-immersive-toggle]',
  });

  useBodyScrollLock(true);

  useEffect(() => {
    const onChange = () => setNativeFullscreen(fullscreenElement() === layerRef.current);
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('webkitfullscreenchange', onChange);
    };
  }, []);

  const toggleNativeFullscreen = useCallback(() => {
    const layer = layerRef.current;
    if (!layer || !fullscreenAvailable(layer)) return;
    if (fullscreenElement() === layer) {
      void exitFullscreen()?.catch(() => undefined);
      return;
    }
    void enterFullscreen(layer)?.catch(() => undefined);
  }, []);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={layerRef}
      className="mroom-immersive"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-memory-room-study
      data-code-open={codeOpen ? 'true' : 'false'}
      data-mode={mode}
      data-native-fullscreen={nativeFullscreen ? 'true' : 'false'}
      {...(slots?.immersiveVariant ? { 'data-variant': slots.immersiveVariant } : {})}
    >
      <header className="mroom-immersive__strip">
        {/* Walking the house with the arrow keys swaps the room under the
            layer; the title is the announcement of where it landed. */}
        <div className="mroom-immersive__where" aria-live="polite">
          <p className="mroom-immersive__crumb">
            {slots?.concealIdentity
              ? 'Memory room › Guess the domain'
              : [subject.courseTitle, subject.topicTitle].filter(Boolean).join(' › ') ||
                'Memory room'}
          </p>
          <h2 id={titleId}>
            {slots?.concealIdentity ? 'Which familiar task does this room solve?' : subject.title}
          </h2>
          <p className="mroom-immersive__turn">{scene.turn ?? subject.turn ?? scene.encoding}</p>
        </div>
        {/* No Recall here: the prompts to answer live in the rail, which the
            full plate deliberately leaves behind. */}
        <MemoryRoomStudyToolbar controls={immersiveControls} dense />
        <div className="mroom-immersive__actions">
          {canNativeFullscreen ? (
            <button
              tabIndex={0}
              type="button"
              className="mroom-immersive__control"
              aria-pressed={nativeFullscreen}
              aria-label={nativeFullscreen ? 'Exit computer fullscreen' : 'Use computer fullscreen'}
              title="Let the plate use the whole computer screen"
              onClick={toggleNativeFullscreen}
            >
              <MonitorUpIcon aria-hidden="true" />
            </button>
          ) : null}
          <button
            tabIndex={0}
            type="button"
            className="mroom-immersive__control"
            data-memory-room-leave
            aria-label="Leave the full plate"
            onClick={leave}
          >
            <XIcon aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="mroom-immersive__body">
        <div className="mroom-immersive__stage">
          <MemoryRoomStudyPlate
            caption="none"
            host="immersive"
            // The full plate has a fixed height budget and no scroll: the
            // family card stays with the host it was opened from.
            asides="none"
            className="mroom-immersive__plate"
            concealIdentity={slots?.concealIdentity ?? false}
          />
          <MemoryRoomSentenceStrip className="mroom-immersive__strip-row" />
        </div>
        {slots?.immersiveSlot ? (
          <div className="mroom-immersive__slot">{slots.immersiveSlot}</div>
        ) : null}
        {helpOpen ? <MemoryRoomStudyHelp container={layerRef.current} /> : null}
        {codeOpen && !slots?.concealIdentity ? (
          <aside className="mroom-immersive__drawer" aria-label="Solution">
            <MemoryRoomStudyCode compact className="mroom-immersive__code" />
            <button
              tabIndex={0}
              type="button"
              className="mroom-immersive__drawer-close"
              onClick={() => setCodeOpen(false)}
            >
              Hide code
            </button>
          </aside>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
