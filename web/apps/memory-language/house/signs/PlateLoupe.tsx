import type { CSSProperties } from 'react';
import { memoryRoomPlateSrcAttrs, useMemoryRoomStudy } from '../../rooms/house';
import { useMemoryRoomScene } from '../../rooms/houseConsole';
import type { RoomSign } from './roomSigns';

/**
 * The painting under the sign, magnified: the plate's own image scaled three
 * times and centred on the dot. It asks for the same srcset candidate the
 * plate already decoded, so it costs no second download.
 *
 * It draws a position, so it obeys the seal and the recall cover exactly as
 * the dots do — a drill asking where a cue sits must not get a close-up.
 */
export function PlateLoupe({ sign }: Readonly<{ sign: RoomSign }>) {
  const { spec, mode, dotsSealed } = useMemoryRoomScene();
  const { room } = useMemoryRoomStudy();
  if (dotsSealed || mode !== 'study' || !room || !sign.hotspotId) return null;
  const hotspot = spec?.hotspots.find((candidate) => candidate.id === sign.hotspotId);
  if (!hotspot) return null;

  const derived = sign.placement === 'derived';
  const style = {
    '--mroom-loupe-x': `${hotspot.x}%`,
    '--mroom-loupe-y': `${hotspot.y}%`,
  } as CSSProperties;

  return (
    <span
      className="mroom-loupe"
      data-placement={sign.placement ?? undefined}
      data-standin={sign.standIn ? 'true' : undefined}
      data-lane={sign.lane}
      style={style}
      aria-hidden="true"
    >
      <img
        className="mroom-loupe__img"
        alt=""
        src={room.imageUrl}
        {...(memoryRoomPlateSrcAttrs(room.imageUrl, '480px') ?? {})}
        decoding="async"
      />
      <span className="mroom-loupe__reticle" />
      {derived ? (
        <span className="mroom-loupe__note">≈ approximate</span>
      ) : sign.standIn ? (
        <span className="mroom-loupe__note">stand-in object</span>
      ) : null}
    </span>
  );
}
