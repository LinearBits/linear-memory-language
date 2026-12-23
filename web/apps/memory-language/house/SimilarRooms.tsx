import { useMemo, type ReactNode } from 'react';
import {
  BracesIcon,
  Code2Icon,
  Columns2Icon,
  DoorOpenIcon,
  GitForkIcon,
  RouteIcon,
  ShapesIcon,
  WrenchIcon,
  type LucideIcon,
} from 'lucide-react';
import { useCatalog } from '@/content/catalogLive';
import { useSimilarProblems, type SimilarRelation } from '@/content/similarProblems';
import {
  catalogLockPresentation,
  ContentLockChip,
  useLockHold,
} from '@/surfaces/commerce/billing/cards/ContentLockChip';
import { useCatalogItemVerdict } from '@/surfaces/learning/learn/premium/CatalogItemGate';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';
import {
  useMemoryRoomWalk,
  type MemoryRoomDoor,
  type MemoryRoomWalk,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

/**
 * The two kinds of "similar" a memory system cares about, kept apart on purpose.
 *
 * SOLVED ALIKE is the catalog's own kinship — same pattern, same technique, the
 * same code shape (an `echo`). It answers "what else does this teach me".
 *
 * REMEMBERED ALIKE is locus collision: rooms sharing an anchor, a scene kit or a
 * setting, which a learner walking the house can genuinely mistake for each
 * other. That is a defect to repair, not a recommendation — the grammar's fix
 * for a mis-recalled room is re-authoring the confusable one (§15), and you
 * cannot see the confusion without putting the two plates side by side.
 *
 * Merging the two lists would hide exactly the thing worth noticing: a pair
 * that is remembered alike but NOT solved alike.
 */

export type SimilarRoomEntry = Readonly<{
  door: MemoryRoomDoor;
  label: string;
  relation: SimilarRelation;
  lock: ReturnType<typeof catalogLockPresentation>;
}>;

/**
 * One neutral glyph per kind of kinship. Relations get no lane colour on
 * purpose: the lanes are the memory language's grammar, and a second meaning
 * for the same hues would make both unreadable.
 */
const RELATION_ICON: Readonly<Record<SimilarRelation, LucideIcon>> = {
  pattern: ShapesIcon,
  technique: WrenchIcon,
  family: GitForkIcon,
  echo: BracesIcon,
  curriculum: RouteIcon,
};

const UNLOCKED: SimilarRoomEntry['lock'] = { locked: false, unlock: undefined, ariaSuffix: '' };

/** The solved-alike rows for `door`, in the order the panel lists them. */
export function useSimilarRoomEntries(
  door: MemoryRoomDoor,
  walk: MemoryRoomWalk,
): readonly SimilarRoomEntry[] {
  return useSimilarGroups(door, walk).solvedAlike;
}

function useSimilarGroups(door: MemoryRoomDoor, walk: MemoryRoomWalk) {
  const house = useMemoryRoomWalk();
  const verdictFor = useCatalogItemVerdict();
  const lockHold = useLockHold();
  const { catalog } = useCatalog();
  const neighbours = useSimilarProblems(
    { id: door.itemId, ...(door.pluginId ? { pluginId: door.pluginId } : {}) },
    8,
  );
  return useMemo(() => {
    const solvedAlike: SimilarRoomEntry[] = [];
    // A room answers to several names, and the API catalog carries curated and
    // imported twins of one room: two neighbours can resolve to the same door,
    // which listed it twice under one React key.
    const listed = new Set<string>();
    for (const neighbour of neighbours) {
      if (neighbour.relation === 'curriculum') continue;
      const open = walk.door(neighbour.itemId);
      // A neighbour with no room anywhere is not a room to walk to — the
      // catalog's graph is wider than the house. But a neighbour the ENTITLED
      // walk withholds is still a real kinship: keep its row, marked locked,
      // so the click raises the standard access dialog instead of the room
      // silently never having existed for this viewer.
      const target = open ?? house.door(neighbour.itemId);
      if (!target || target.itemId === door.itemId || listed.has(target.itemId)) continue;
      listed.add(target.itemId);
      solvedAlike.push({
        door: target,
        label: neighbour.relationLabel,
        relation: neighbour.relation,
        lock: open
          ? UNLOCKED
          : catalogLockPresentation(
              catalog.getItem(target.itemId),
              verdictFor(target.itemId),
              lockHold,
            ),
      });
    }
    return { solvedAlike };
  }, [catalog, door, house, lockHold, neighbours, verdictFor, walk]);
}

function doorCount(n: number): string {
  return n === 1 ? '1 door' : `${n} doors`;
}

function RoomRow({
  entry,
  confusable,
  extras,
  onOpen,
  onCompareRoom,
  onCompareCode,
}: Readonly<{
  entry: SimilarRoomEntry;
  confusable: boolean;
  extras: ReactNode;
  onOpen: (itemId: string) => void;
  onCompareRoom: (itemId: string) => void;
  onCompareCode: (itemId: string) => void;
}>) {
  const RelationIcon = RELATION_ICON[entry.relation];
  const where = [
    entry.door.courseTitle,
    entry.lock.locked ? null : `door ${entry.door.ordinal}`,
    confusable ? 'also solved alike' : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <li
      className="mroom-similar__row"
      data-item-id={entry.door.itemId}
      data-locked={entry.lock.locked ? 'true' : undefined}
    >
      <button
        tabIndex={0}
        type="button"
        className="mroom-similar__open"
        onClick={() => onOpen(entry.door.itemId)}
      >
        <span className="mroom-similar__title">
          {entry.door.title}
          {entry.lock.ariaSuffix ? <span className="sr-only">{entry.lock.ariaSuffix}</span> : null}
        </span>
        <span className="mroom-similar__chips">
          {entry.lock.locked ? (
            <ContentLockChip unlock={entry.lock.unlock} itemKind="problem" />
          ) : null}
          <small data-relation={entry.label}>
            <RelationIcon aria-hidden="true" size="1em" />
            {entry.label}
          </small>
        </span>
        <span className="mroom-similar__where">{where}</span>
      </button>
      <span className="mroom-similar__actions">
        <button
          tabIndex={0}
          type="button"
          aria-label={`Compare this room with ${entry.door.title}`}
          title="Compare the two rooms"
          onClick={() => onCompareRoom(entry.door.itemId)}
        >
          <Columns2Icon aria-hidden="true" />
        </button>
        <button
          tabIndex={0}
          type="button"
          aria-label={`Compare this solution with ${entry.door.title}`}
          title="Compare the two solutions"
          onClick={() => onCompareCode(entry.door.itemId)}
        >
          <Code2Icon aria-hidden="true" />
        </button>
      </span>
      {extras}
    </li>
  );
}

export function SimilarRooms({
  door,
  walk,
  onOpen,
  onCompareRoom,
  onCompareCode,
  renderRowExtras,
  rememberedAlike,
}: Readonly<{
  door: MemoryRoomDoor;
  walk: EntitledMemoryRoomWalk;
  onOpen: (itemId: string) => void;
  onCompareRoom: (itemId: string) => void;
  onCompareCode: (itemId: string) => void;
  /** Rendered inside each row, after its actions. */
  renderRowExtras?: (entry: SimilarRoomEntry) => ReactNode;
  /** Replaces the Remembered alike note's static body; the heading stays. */
  rememberedAlike?: ReactNode;
}>) {
  const { solvedAlike } = useSimilarGroups(door, walk);

  return (
    <div className="mroom-similar">
      <section className="mroom-similar__sheet" aria-labelledby="mroom-similar-solved">
        <header className="mroom-similar__sheet-head">
          <div>
            <h3 id="mroom-similar-solved">Solved alike</h3>
            <p>Same pattern, technique or code shape.</p>
          </div>
          <small>{solvedAlike.length ? doorCount(solvedAlike.length) : 'None'}</small>
        </header>
        {solvedAlike.length ? (
          <ul className="mroom-similar__list">
            {solvedAlike.map((entry) => (
              <RoomRow
                key={entry.door.itemId}
                entry={entry}
                confusable={false}
                extras={renderRowExtras ? renderRowExtras(entry) : null}
                onOpen={onOpen}
                onCompareRoom={onCompareRoom}
                onCompareCode={onCompareCode}
              />
            ))}
          </ul>
        ) : (
          <p className="mroom-similar__empty">
            {/* Withheld neighbours render as locked rows now, so an empty list
                genuinely means no roomed kin — for every viewer. */}
            Nothing in the house is solved the same way. That is unusual, and worth trusting.
          </p>
        )}
      </section>

      <section
        className="mroom-similar__sheet mroom-similar__sheet--note"
        aria-labelledby="mroom-similar-remembered"
      >
        <header className="mroom-similar__sheet-head">
          <div>
            <h3 id="mroom-similar-remembered">
              <DoorOpenIcon aria-hidden="true" /> Remembered alike
            </h3>
            <p>Rooms that share this one’s picture — the ones you could walk into by mistake.</p>
          </div>
        </header>
        {rememberedAlike ?? (
          <p className="mroom-similar__empty">
            Authored collision cues stay private to each room. Open a solved-alike door and compare
            the two rooms to check their anchors, settings, and scene kits side by side.
          </p>
        )}
      </section>
    </div>
  );
}
