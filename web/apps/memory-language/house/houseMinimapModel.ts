/**
 * The house seen from above: wings, floors, doors.
 *
 * The pager walks one door at a time and that is the right way to LEARN the
 * house (grammar §5b) — but a walker with no map cannot tell whether they are
 * four doors into a wing or forty, and cannot get back to the floor they
 * remember. This module is the map's arithmetic, kept out of the component so
 * the grouping is testable without a DOM.
 *
 * The map shows the WHOLE house, including the rooms this viewer may not open,
 * because a map that silently omits three hundred doors is a lie about the
 * building. What it must never do is give a withheld door a number: an ordinal
 * is an address on THIS viewer's walk (see `buildMemoryRoomWalk`), and a room
 * outside that walk has none.
 */
import { canonicalItemId } from '@/lib/content/itemAliases';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

export type MinimapDoorState = 'current' | 'walked' | 'fresh' | 'locked';

export type MinimapDoor = Readonly<{
  /**
   * The walk's own door object when this viewer may open it — so `ordinal` is
   * their address for it — and the house's otherwise.
   */
  door: MemoryRoomDoor;
  /** In this viewer's walk. A closed door is in the house and nowhere else. */
  open: boolean;
}>;

type MinimapFloor = Readonly<{
  topicId: string;
  topicTitle: string;
  doors: readonly MinimapDoor[];
  /** Doors on this floor this viewer may open. */
  open: number;
}>;

type MinimapWing = Readonly<{
  courseId: string;
  courseTitle: string;
  floors: readonly MinimapFloor[];
  doors: number;
  open: number;
}>;

export type HouseMinimapModel = Readonly<{
  wings: readonly MinimapWing[];
  doors: number;
  open: number;
  /** The first door this viewer may open, for the roving tabIndex to land on. */
  firstOpenId: string | undefined;
}>;

/**
 * Any per-room learning log, read only for "is there a row here at all".
 * Deliberately not the store's own row type: the map does not grade anything,
 * it only asks whether the room has been touched.
 */
export type MemoryRoomActivityLog = Readonly<Record<string, readonly unknown[]>>;

const EMPTY_MODEL: HouseMinimapModel = { wings: [], doors: 0, open: 0, firstOpenId: undefined };

type FloorDraft = {
  topicId: string;
  topicTitle: string;
  doors: MinimapDoor[];
  open: number;
};

type WingDraft = {
  courseId: string;
  courseTitle: string;
  floors: FloorDraft[];
  byTopic: Map<string, FloorDraft>;
  doors: number;
  open: number;
};

/**
 * Group a walk into wings (course) and floors (topic), in house order.
 *
 * Pass `house` to draw the rooms this viewer cannot open as well; without it
 * the map is exactly the walk. Rooms are matched by `roomKey` rather than
 * item id, because that is the one name both walks agree on — a curated
 * problem and its imported twin are one room under two item ids.
 *
 * Wings and floors are keyed rather than run-length grouped. The catalog does
 * hold a course's doors contiguously today, but a course that ever appeared
 * twice would otherwise produce two wings with the same id — duplicate React
 * keys, and a map that claims the building has two Arrays wings.
 */
export function groupHouse(
  doors: readonly MemoryRoomDoor[],
  house?: readonly MemoryRoomDoor[],
): HouseMinimapModel {
  const open = new Map<string, MemoryRoomDoor>();
  for (const door of doors) open.set(door.roomKey, door);

  const source = house?.length ? house : doors;
  if (!source.length) return EMPTY_MODEL;

  const wings: WingDraft[] = [];
  const byCourse = new Map<string, WingDraft>();
  let openCount = 0;
  let firstOpenId: string | undefined;

  for (const entry of source) {
    const walked = open.get(entry.roomKey);
    const isOpen = walked !== undefined;
    const door = walked ?? entry;
    if (isOpen) {
      openCount += 1;
      firstOpenId ??= door.itemId;
    }

    let wing = byCourse.get(door.courseId);
    if (!wing) {
      wing = {
        courseId: door.courseId,
        courseTitle: door.courseTitle,
        floors: [],
        byTopic: new Map(),
        doors: 0,
        open: 0,
      };
      byCourse.set(wing.courseId, wing);
      wings.push(wing);
    }

    let floor = wing.byTopic.get(door.topicId);
    if (!floor) {
      floor = { topicId: door.topicId, topicTitle: door.topicTitle, doors: [], open: 0 };
      wing.byTopic.set(floor.topicId, floor);
      wing.floors.push(floor);
    }

    floor.doors.push({ door, open: isOpen });
    floor.open += isOpen ? 1 : 0;
    wing.doors += 1;
    wing.open += isOpen ? 1 : 0;
  }

  return {
    wings: wings.map((wing) => ({
      courseId: wing.courseId,
      courseTitle: wing.courseTitle,
      floors: wing.floors.map((floor) => ({
        topicId: floor.topicId,
        topicTitle: floor.topicTitle,
        doors: floor.doors,
        open: floor.open,
      })),
      doors: wing.doors,
      open: wing.open,
    })),
    doors: source.length,
    open: openCount,
    firstOpenId,
  };
}

/**
 * Rooms with any evidence of a visit — one recall attempt or one drill score.
 *
 * "Walked" is history, not entitlement, so the drill log's reserved house id is
 * left in: it matches no door, and stripping it would only cost a comparison.
 */
export function walkedRoomIds(...logs: readonly MemoryRoomActivityLog[]): ReadonlySet<string> {
  const ids = new Set<string>();
  for (const log of logs) {
    for (const [itemId, rows] of Object.entries(log)) {
      if (rows.length) ids.add(itemId);
    }
  }
  return ids;
}

export function minimapDoorState(
  entry: MinimapDoor,
  currentItemId: string | null | undefined,
  walked: ReadonlySet<string>,
): MinimapDoorState {
  if (!entry.open) return 'locked';
  if (entry.door.itemId === currentItemId) return 'current';
  // The logs are keyed by canonical id; a door may still carry an alias.
  return walked.has(canonicalItemId(entry.door.itemId)) ? 'walked' : 'fresh';
}

/** Doors on the map this viewer has ever worked, open or since withheld. */
export function countWalkedDoors(model: HouseMinimapModel, walked: ReadonlySet<string>): number {
  let count = 0;
  for (const wing of model.wings) {
    for (const floor of wing.floors) {
      for (const entry of floor.doors) {
        if (walked.has(canonicalItemId(entry.door.itemId))) count += 1;
      }
    }
  }
  return count;
}

/** "12 doors", or "3 of 12 doors" when the rest are withheld from this viewer. */
export function doorCountLabel(open: number, total: number): string {
  const noun = total === 1 ? 'door' : 'doors';
  return open === total ? `${total} ${noun}` : `${open} of ${total} ${noun}`;
}

/**
 * The map's one sentence about progress. It counts rows in the learning logs
 * and says so — it does not claim the rooms are remembered, only walked.
 */
export function houseWalkedLabel(walked: number, total: number, locked: number): string {
  const noun = total === 1 ? 'door' : 'doors';
  const base = `${walked} of ${total} ${noun} walked`;
  return locked > 0 ? `${base} · ${locked} locked` : base;
}
