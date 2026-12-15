import { useEffect, useRef, useState } from 'react';
import { useMemoryRoomStudy } from '../../rooms/house';
import {
  humanizeSlot,
  useMemoryRoomScene,
  useMemoryRoomStudyActivity,
} from '../../rooms/houseConsole';
import { linesMentionText, type RoomSign, signForFocus, useRoomSigns } from './roomSigns';

/**
 * The console's one live region: what was just pinned, or where the walk
 * stepped. Never what the pointer crosses — announcing every preview is noise,
 * and each dot and tile already carries its own name. Silent while the room is
 * being read aloud, which says the same thing in a voice of its own.
 */
export function SignAnnouncer() {
  const { pinnedFocus, mode } = useMemoryRoomScene();
  const { cueLines, variant } = useMemoryRoomStudy();
  const { walk, walkDone, narrating } = useMemoryRoomStudyActivity();
  const signs = useRoomSigns();
  const [message, setMessage] = useState('');
  const said = useRef('');

  const pinned = mode === 'study' ? signForFocus(signs, pinnedFocus) : null;
  const next = walkDone
    ? 'Sentence walked.'
    : pinned
      ? announcement(
          pinned,
          signs.length,
          walk !== null,
          cueLines.get(pinned.factId)?.matched,
          variant?.lang,
        )
      : '';

  useEffect(() => {
    if (narrating) return;
    if (next === said.current) return;
    said.current = next;
    // Clearing without a message: an unpin or a stopped walk says nothing.
    setMessage(next);
  }, [narrating, next]);

  return (
    <p className="sr-only" aria-live="polite">
      {message}
    </p>
  );
}

function announcement(
  sign: RoomSign,
  total: number,
  walking: boolean,
  matched: readonly string[] | undefined,
  lang: string | undefined,
): string {
  const where = `${walking ? 'Step' : 'Pinned'} ${sign.order + 1} of ${total}`;
  const what = `${sign.name}, ${humanizeSlot(sign.slot).toLowerCase()}`;
  return `${where}: ${what}. ${linesMentionText(sign, matched, lang)}`;
}
