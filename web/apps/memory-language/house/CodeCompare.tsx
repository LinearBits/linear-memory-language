import { useMemoryRoomPayload } from '../rooms/house';
import { hasMemoryRoomSpecIdentity } from '@/content/memoryRoomSpecIdentities';
import { CodeSplit } from './CodeSplit';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { MemoryRoomsCaption } from './MemoryRoomsCaption';

/**
 * The house's code comparison: the shared code split (matching parts tinted
 * in both panes and joined across the gutter), captioned with each room's own
 * plaque so the turn you memorised sits above the code that carries it.
 *
 * The match is computed from the two visible solutions. The Code Echoes
 * corpus index ships empty to the browser (its snippets are paid), so it can
 * never answer "what do these two share" here.
 */

function RoomCodeCaption({ door }: Readonly<{ door: MemoryRoomDoor }>) {
  // A problem with no authored room has no cues to fetch; asking anyway left
  // the pane promising cues forever.
  const room = useMemoryRoomPayload(
    door.itemId,
    door.pluginId,
    hasMemoryRoomSpecIdentity(door.itemId, door.pluginId),
  );
  const turn = room.payload?.summary.turn ?? (room.loading ? 'Loading authored room cues…' : null);
  return (
    <MemoryRoomsCaption
      door={door}
      headingLevel={3}
      detail={turn ? <p className="mroom-page__turn">{turn}</p> : undefined}
    />
  );
}

const caption = (door: MemoryRoomDoor) => <RoomCodeCaption door={door} />;

export function CodeCompare({
  left,
  right,
  onSwap,
  onClear,
}: Readonly<{
  left: MemoryRoomDoor;
  right: MemoryRoomDoor | null;
  onSwap: () => void;
  onClear: () => void;
}>) {
  return (
    <CodeSplit
      // A new pair starts fresh, as in the dialog: both panes at the top,
      // nothing picked, measurements and linked scroll rebuilt together.
      key={`${left.itemId}:${right?.itemId ?? ''}`}
      left={left}
      right={right}
      onSwap={onSwap}
      onClose={onClear}
      labels={['This room', 'Compared']}
      caption={caption}
      emptyHint="Pick a second problem from Similar to compare the two solutions."
    />
  );
}
