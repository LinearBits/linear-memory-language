import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import { HiddenCluesGlyph } from '../MemoryRoomArt';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import { useMemoryRoomStudy, useMemoryRoomStudyActivity } from './MemoryRoomStudyContext';

/** More ripples than this read as noise rather than "look here". */
const MAX_RIPPLES = 12;

/**
 * The painting opens clean; this says the marks are there.
 *
 * While the annotations are off on a plate that has them, two things play:
 * a soft sonar ripple at each mark's spot — twice, then gone, so the eye is
 * drawn to the picture rather than to labels — and a chip that names how many
 * marks are waiting and turns them on. The ripple replays on each new
 * painting (it is keyed by the scene), never on a re-render.
 *
 * Nothing shows while recall covers the plate, while the dot drill is asking
 * where the marks go, or on a host that does not offer the annotations
 * control at all.
 */
export function MemoryRoomAnnotationHint() {
  const { annotations, setAnnotations, controls } = useMemoryRoomStudy();
  const { dotsDrill } = useMemoryRoomStudyActivity();
  const { spec, mode, isVerified } = useMemoryRoomScene();
  const hotspots = spec?.hotspots ?? [];
  // The chip leaves with the click that pressed it. Focus must not fall to
  // <body> inside a modal: a keyboard press lands on the first mark it
  // revealed, a pointer press on the toggle that hides them again.
  const handoff = useRef<{ scope: Element; keyboard: boolean } | null>(null);
  useEffect(() => {
    const pending = handoff.current;
    if (!annotations || !pending) return;
    handoff.current = null;
    const target = pending.keyboard
      ? pending.scope.querySelector<HTMLElement>('.memory-room-photo-stage__hotspot')
      : (
          pending.scope.closest('[data-memory-room-study], .mroom-immersive') ?? document
        ).querySelector<HTMLElement>('button[aria-label="Annotations"]');
    target?.focus();
  }, [annotations]);
  const reveal = (event: MouseEvent<HTMLButtonElement>) => {
    const scope = event.currentTarget.closest('.mroom-plate');
    // `detail` is 0 for a click synthesised from Enter or Space.
    if (scope) handoff.current = { scope, keyboard: event.detail === 0 };
    setAnnotations(true);
  };
  if (
    annotations ||
    dotsDrill ||
    mode !== 'study' ||
    !isVerified ||
    !hotspots.length ||
    !controls.includes('annotations')
  ) {
    return null;
  }
  const count = hotspots.length;
  const noun = count === 1 ? 'annotation' : 'annotations';

  return (
    <div className="mroom-hint" key={spec?.key}>
      <div className="mroom-hint__ripples" aria-hidden="true">
        {hotspots.slice(0, MAX_RIPPLES).map((hotspot, index) => (
          <span
            key={hotspot.id}
            className="mroom-hint__ripple"
            style={
              {
                '--mroom-hint-x': `${hotspot.x}%`,
                '--mroom-hint-y': `${hotspot.y}%`,
                '--mroom-hint-i': index,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <button
        tabIndex={0}
        type="button"
        className="mroom-hint__chip"
        aria-label={`Show the ${count} ${noun} in this painting`}
        title="Show annotations (A)"
        onClick={reveal}
      >
        <span className="mroom-hint__icon" aria-hidden="true">
          <HiddenCluesGlyph />
        </span>
        <span className="mroom-hint__label" aria-hidden="true">
          <strong>{count}</strong> {noun} hidden
        </span>
        <kbd aria-hidden="true">A</kbd>
      </button>
    </div>
  );
}
