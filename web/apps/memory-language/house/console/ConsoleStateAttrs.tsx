import { useLayoutEffect, type RefObject } from 'react';
import { useMemoryRoomScene } from '../../rooms/houseConsole';
import { useRoomSigns } from '../signs/roomSigns';
import { useRoomConsoleLaneFocus } from './consoleContext';

/**
 * Mirrors the scene's mode, the drill's seal and the lane spotlight onto the
 * console root as data-attributes, for the CSS that dims and hides by them.
 *
 * A leaf on purpose: scene state changes on every hover, and reading it here
 * keeps the console shell (plate, faces, dock) from re-rendering with it. The
 * spotlight is written only while it means something — in study, on a plate
 * the drill has not sealed, in a room with a sign in that lane — so a lane
 * picked before recall cannot keep dimming a covered room, and one picked in
 * another room cannot dim every sign of this one with no pressed key in the
 * legend to turn it off.
 */
export function ConsoleStateAttrs({ target }: Readonly<{ target: RefObject<HTMLElement | null> }>) {
  const { mode, dotsSealed, isVerified } = useMemoryRoomScene();
  const { laneFocus } = useRoomConsoleLaneFocus();
  const signs = useRoomSigns();
  const spotlight =
    mode === 'study' && !dotsSealed && isVerified && signs.some((sign) => sign.lane === laneFocus)
      ? laneFocus
      : null;

  useLayoutEffect(() => {
    const root = target.current;
    if (!root) return;
    root.dataset.mode = mode;
    root.dataset.sealed = dotsSealed ? 'true' : 'false';
    if (spotlight) root.dataset.laneFocus = spotlight;
    else delete root.dataset.laneFocus;
  }, [dotsSealed, mode, spotlight, target]);

  return null;
}
