import { useLayoutEffect, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { createAnimationFrameScheduler } from '@/lib/performance/animationFrameScheduler';
import type { MemoryRoomCharacterRole } from '@/surfaces/learning/learn/memory-room/decoder/types';

export type MemoryRoomPlateFooterPerson = Readonly<{
  id: string;
  name: string;
  role: string;
  roleId: Exclude<MemoryRoomCharacterRole, 'off-frame-light'>;
  avatar: Readonly<{ src: string; srcSet?: string; sizes?: string }> | null;
  /** Line under the name: a city title, or the technique when they have none. */
  title: string;
  bio: string;
  /** What they are doing in this painting. Empty when the credit names no action. */
  action: string;
  /** Beacon they perform. A witness performs none. */
  beacon: string | null;
  meaning: string | null;
  /** What they are known for. Hidden when the title already says it, and for a witness. */
  technique: string | null;
}>;

const MARGIN = 12;
const GAP = 10;

export function placeCastCard(
  anchor: Readonly<{ left: number; top: number; bottom: number; width: number }>,
  card: Readonly<{ height: number; width: number }>,
  viewport: Readonly<{ width: number; height: number }>,
): Readonly<{ left: number; top: number; placement: 'above' | 'below' | 'end' | 'start' }> {
  const spaceRight = viewport.width - (anchor.left + anchor.width) - GAP;
  const spaceLeft = anchor.left - GAP;
  const besideTop = Math.max(
    MARGIN,
    Math.min(anchor.bottom - card.height, Math.max(MARGIN, viewport.height - card.height - MARGIN)),
  );
  // The chip lives on the painting's lower edge. A card above it would cover
  // the person it describes, so sit beside the chip when the frame allows.
  if (spaceRight >= card.width) {
    return { left: anchor.left + anchor.width + GAP, top: besideTop, placement: 'end' };
  }
  if (spaceLeft >= card.width) {
    return { left: anchor.left - GAP - card.width, top: besideTop, placement: 'start' };
  }

  const left = Math.max(MARGIN, Math.min(anchor.left, viewport.width - card.width - MARGIN));
  const aboveTop = anchor.top - GAP - card.height;
  const placement = aboveTop >= MARGIN ? 'above' : 'below';
  const unclamped = placement === 'above' ? aboveTop : anchor.bottom + GAP;
  const maxTop = Math.max(MARGIN, viewport.height - card.height - MARGIN);
  const top = Math.max(MARGIN, Math.min(unclamped, maxTop));
  return { left, top, placement };
}

/**
 * The character card for a plate chip.
 *
 * Portaled onto the document: the painting clips overflow, and this card has
 * to clear the frame. Fixed dark ink, like the cue popover — it floats on the
 * photograph, which stays dark in every theme.
 */
export function MemoryRoomCastCard({
  person,
  pinned,
  cardId,
  anchor,
  cardRef,
  onPointerEnter,
  onPointerLeave,
}: Readonly<{
  person: MemoryRoomPlateFooterPerson;
  pinned: boolean;
  cardId: string;
  anchor: HTMLElement | null;
  cardRef: RefObject<HTMLDivElement | null>;
  onPointerEnter?: () => void;
  onPointerLeave?: () => void;
}>) {
  const [box, setBox] = useState<ReturnType<typeof placeCastCard> | null>(null);

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!anchor || !card) return;
    const measure = () => {
      const next = placeCastCard(anchor.getBoundingClientRect(), card.getBoundingClientRect(), {
        width: window.innerWidth,
        height: window.innerHeight,
      });
      setBox((current) =>
        current &&
        current.left === next.left &&
        current.top === next.top &&
        current.placement === next.placement
          ? current
          : next,
      );
    };
    measure();
    const frame = createAnimationFrameScheduler(measure);
    window.addEventListener('resize', frame.schedule, { passive: true });
    window.addEventListener('scroll', frame.schedule, { capture: true, passive: true });
    return () => {
      frame.cancel();
      window.removeEventListener('resize', frame.schedule);
      window.removeEventListener('scroll', frame.schedule, true);
    };
  }, [anchor, cardRef, person.id, pinned]);

  return createPortal(
    <div
      ref={cardRef}
      id={cardId}
      role="tooltip"
      className="mroom-cast-card"
      data-role={person.roleId}
      data-pinned={pinned ? 'true' : 'false'}
      data-placed={box ? 'true' : 'false'}
      data-placement={box?.placement ?? 'above'}
      style={box ? { left: box.left, top: box.top } : undefined}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <div className="mroom-cast-card__head">
        <span className="mroom-cast-card__portrait" aria-hidden="true">
          {person.avatar ? (
            <img
              src={person.avatar.src}
              srcSet={person.avatar.srcSet}
              sizes="96px"
              alt=""
              decoding="async"
            />
          ) : (
            <span>{person.name.slice(0, 1)}</span>
          )}
        </span>
        <span className="mroom-cast-card__identity">
          <p className="mroom-cast-card__name">{person.name}</p>
          <p className="mroom-cast-card__title">{person.title}</p>
          <p className="mroom-cast-card__role">
            <i aria-hidden="true" />
            {person.role}
          </p>
        </span>
      </div>
      {person.bio ? <p className="mroom-cast-card__bio">{person.bio}</p> : null}
      {person.action ? (
        <p className="mroom-cast-card__note">
          <span>In this room</span>
          {person.action}
        </p>
      ) : null}
      {person.meaning ? (
        <p className="mroom-cast-card__note">
          <span>{person.beacon ?? 'Means'}</span>
          {person.meaning}
        </p>
      ) : null}
      {person.technique ? (
        <p className="mroom-cast-card__technique">
          <span>Known for</span>
          {person.technique}
        </p>
      ) : null}
      <p className="mroom-cast-card__hint">
        {pinned ? 'Click again or press Esc to close' : 'Tap, click or press Enter to pin'}
      </p>
    </div>,
    document.body,
  );
}
