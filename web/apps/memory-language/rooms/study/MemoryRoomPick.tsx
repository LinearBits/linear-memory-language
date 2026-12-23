import { CheckIcon, PinIcon, RotateCcwIcon } from 'lucide-react';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import {
  chooseMemoryRoom,
  resetMemoryRoomChoice,
  useMemoryRoomChoice,
} from '@/store/persistence/memoryRoomChoices';
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';
import { PRO_LOCK_SR_SUFFIX, ProLockGlyph } from '@linearbits/design/components/ProLockBadge';
import { MemoryRoomPlatformDefaultControl } from './MemoryRoomPlatformDefaultControl';

/**
 * Whose painting this is, and the one control that changes it.
 *
 * Stepping between paintings is only looking. The room a learner comes back to
 * is the one they set here; with no pick it is the platform default.
 */
export function MemoryRoomPick({
  itemId,
  title,
  room,
  rooms,
}: Readonly<{
  itemId: string;
  title: string;
  room: ProblemMemoryRoom | null;
  rooms: readonly ProblemMemoryRoom[];
}>) {
  const { canMark, needsSignIn, planUnresolved, requireAccount } = usePersonalizationAccess();
  // Until the plan answers, a subscriber is not shown the sign-in/Pro wording.
  const locked = !canMark && !planUnresolved;
  const storedChoice = useMemoryRoomChoice(itemId);
  const chosen = canMark ? storedChoice : undefined;
  if (!room || rooms.length < 2) return null;

  // A pick naming a room that has since been unpublished is not a pick.
  const picked = chosen ? rooms.find((option) => option.id === chosen) : undefined;
  const mine = picked ?? rooms.find((option) => option.isDefault) ?? rooms[0]!;

  if (room.id !== mine.id) {
    return (
      <div className="mroom-plate__pick">
        <button
          tabIndex={0}
          type="button"
          className="mroom-plate__pick-action"
          aria-label={`Set ${room.name} as my memory room for ${title}${locked ? PRO_LOCK_SR_SUFFIX : ''}`}
          onClick={() => {
            if (requireAccount()) chooseMemoryRoom(itemId, room.id);
          }}
        >
          <ProLockGlyph locked={locked}>
            <PinIcon aria-hidden="true" />
          </ProLockGlyph>
          {!locked
            ? 'Set as my room'
            : needsSignIn
              ? 'Sign in to set my room'
              : 'Get Pro to set my room'}
        </button>
        <MemoryRoomPlatformDefaultControl itemId={itemId} title={title} room={room} />
      </div>
    );
  }

  return (
    <div className="mroom-plate__pick">
      <span className="mroom-plate__pick-badge" data-pick={picked ? 'mine' : 'default'}>
        {picked ? <CheckIcon aria-hidden="true" /> : null}
        {picked ? 'Your room' : 'Site default'}
      </span>
      {picked ? (
        <button
          tabIndex={0}
          type="button"
          className="mroom-plate__pick-action"
          aria-label={`Use the site default memory room for ${title}`}
          title="Use the site default"
          onClick={() => resetMemoryRoomChoice(itemId)}
        >
          <RotateCcwIcon aria-hidden="true" />
          <span className="mroom-plate__pick-reset">Use site default</span>
        </button>
      ) : null}
      <MemoryRoomPlatformDefaultControl
        itemId={itemId}
        title={title}
        room={room}
        showBadge={Boolean(picked)}
      />
    </div>
  );
}
