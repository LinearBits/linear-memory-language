import { useLayoutEffect, useRef, type RefObject } from 'react';
import { Code2Icon, Columns2Icon, SparklesIcon } from 'lucide-react';
import type { MemoryRoomSceneFact, MemoryRoomStudySlots } from '../rooms/houseConsole';
import { FACE_KEY, PAGE_KEY_ROWS } from './console/consoleControls';
import { HoloDecode } from './console/HoloDecode';
import { LetterKeysToggle } from './console/LetterKeysToggle';
import { HouseMinimap } from './HouseMinimap';
import { HouseRecord } from './HouseRecord';
import { HOUSE_DRAWER_PANELS, type HouseDrawerPanel } from './MemoryRoomsHouseDrawer';
import { SessionPlanner } from './SessionPlanner';
import { SignGlyph } from './signs/CipherSign';

const stripLead = (fact: MemoryRoomSceneFact) => <SignGlyph fact={fact} />;

/** The single room's extras on the shared study layers: the console's full plate and cheat sheet. */
export const ROOM_SLOTS: MemoryRoomStudySlots = {
  immersiveVariant: 'console',
  immersiveSlot: <HoloDecode />,
  helpExtras: PAGE_KEY_ROWS,
  helpFooter: <LetterKeysToggle />,
  stripLead,
};

export const CONCEALED_ROOM_SLOTS: MemoryRoomStudySlots = {
  ...ROOM_SLOTS,
  immersiveSlot: undefined,
  concealIdentity: true,
};

/**
 * A comparison has no console, so its face letters are dead and the sheet
 * must not offer them; the search key still works.
 */
export const COMPARE_SLOTS: MemoryRoomStudySlots = {
  helpExtras: PAGE_KEY_ROWS.filter((row) => !Object.values(FACE_KEY).includes(row.keys)),
};

export function isHouseDrawerPanel(value: string | null): value is HouseDrawerPanel {
  return (HOUSE_DRAWER_PANELS as readonly (string | null)[]).includes(value);
}

/** `?quiz=signs` trains the room's next unstamped sign; `signs:{artKey}` that one sign. */
export function signQuizRequestFrom(
  param: string | null,
): Readonly<{ artKey: string | null }> | null {
  if (param === 'signs') return { artKey: null };
  if (param?.startsWith('signs:') && param.length > 'signs:'.length) {
    return { artKey: param.slice('signs:'.length) };
  }
  return null;
}

export function useFocusOnCompareEnter(
  comparing: boolean,
  viewsRef: RefObject<HTMLDivElement | null>,
) {
  const wasComparing = useRef(comparing);
  // Starting a comparison unmounts the console and the button that asked for
  // it; the view switch is what stays, so a keyboard lands on what is shown.
  // Only on the way in: a pasted comparison link keeps the page's own focus.
  useLayoutEffect(() => {
    const entered = comparing && !wasComparing.current;
    wasComparing.current = comparing;
    if (!entered) return;
    const active = document.activeElement;
    if (active && active !== document.body) return;
    const views = viewsRef.current;
    (
      views?.querySelector<HTMLElement>('button[aria-pressed="true"]:not(:disabled)') ??
      views?.querySelector<HTMLElement>('button:not(:disabled)')
    )?.focus();
  }, [comparing, viewsRef]);
}

export function WorkspaceHousePanelContent({
  panel,
  door,
  walk,
  house,
  scope,
  dueIds,
  onOpenDoor,
  onScope,
  onPlanChange,
}: Readonly<{
  panel: HouseDrawerPanel;
  door: Parameters<typeof HouseMinimap>[0]['door'];
  walk: Parameters<typeof HouseMinimap>[0]['walk'];
  house: Parameters<typeof HouseMinimap>[0]['house'];
  scope: Parameters<typeof HouseMinimap>[0]['scope'];
  dueIds: Parameters<typeof SessionPlanner>[0]['dueIds'];
  onOpenDoor: (itemId: string) => void;
  onScope: Parameters<typeof HouseMinimap>[0]['onScope'];
  onPlanChange: Parameters<typeof SessionPlanner>[0]['onPlanChange'];
}>) {
  switch (panel) {
    case 'map':
      return (
        <HouseMinimap
          door={door}
          walk={walk}
          house={house}
          scope={scope}
          onGo={onOpenDoor}
          onScope={onScope}
        />
      );
    case 'plan':
      return (
        <SessionPlanner
          door={door}
          walk={walk}
          dueIds={dueIds}
          onGo={onOpenDoor}
          onPlanChange={onPlanChange}
        />
      );
    case 'record':
      return <HouseRecord walk={walk} />;
  }
}

export function WorkspaceViewSwitch({
  viewsRef,
  view,
  hasCompareDoor,
  comparingRooms,
  comparingCode,
  onRoom,
  onCompareRooms,
  onCompareCode,
}: Readonly<{
  viewsRef: RefObject<HTMLDivElement | null>;
  view: 'room' | 'code';
  hasCompareDoor: boolean;
  comparingRooms: boolean;
  comparingCode: boolean;
  onRoom: () => void;
  onCompareRooms: () => void;
  onCompareCode: () => void;
}>) {
  return (
    <div ref={viewsRef} className="mroom-page__views" role="group" aria-label="What to show">
      <button
        tabIndex={0}
        type="button"
        aria-pressed={view === 'room' && !hasCompareDoor}
        aria-label="Room"
        title="Back to this room alone"
        onClick={onRoom}
      >
        <SparklesIcon aria-hidden="true" />
        <span>Room</span>
      </button>
      <button
        tabIndex={!hasCompareDoor ? -1 : 0}
        type="button"
        aria-pressed={comparingRooms}
        aria-label="Compare rooms"
        disabled={!hasCompareDoor}
        title={hasCompareDoor ? 'Compare rooms' : 'Pick a second room from Similar'}
        onClick={onCompareRooms}
      >
        <Columns2Icon aria-hidden="true" />
        <span>Rooms</span>
      </button>
      <button
        tabIndex={!hasCompareDoor ? -1 : 0}
        type="button"
        aria-pressed={comparingCode}
        aria-label="Compare code"
        disabled={!hasCompareDoor}
        title={hasCompareDoor ? 'Compare code' : 'Pick a second room from Similar'}
        onClick={onCompareCode}
      >
        <Code2Icon aria-hidden="true" />
        <span>Code</span>
      </button>
    </div>
  );
}
