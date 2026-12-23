import './kin.css';
import { lazy, Suspense, useCallback, useMemo, useState, type ReactNode } from 'react';
import { BlendIcon, Columns2Icon } from 'lucide-react';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import { MemoryRoomStudyRailSheet } from '../../rooms/house';
import { useMemoryRoomScene } from '../../rooms/houseConsole';
import { useRoomConsole } from '../console/consoleContext';
import { SimilarRooms, useSimilarRoomEntries, type SimilarRoomEntry } from '../SimilarRooms';
import type { EntitledMemoryRoomWalk } from '../useEntitledMemoryRoomWalk';
import type { MemoryRoomDoor } from '@/shell/memoryLanguageRoomSeam';
import { KinSigns } from './KinSigns';
import type { KinshipVerdict } from './roomKinship';

const ConfusionPairsDrill = lazy(() =>
  import('../ConfusionPairsDrill').then((module) => ({ default: module.ConfusionPairsDrill })),
);

/**
 * The console's Similar face: the two kinds of "alike" kept apart, as the
 * panel underneath always has, but with the second one finally computed.
 *
 * SOLVED ALIKE is the catalog's kinship, one row per neighbour. Each row the
 * viewer may open reads its own payload and runs §13 against this room, so
 * REMEMBERED ALIKE becomes a real list of the rooms that could blur, rather
 * than a note telling you to go and look.
 */

type VerdictLog = Readonly<{
  /** The open room's payload the verdicts were judged against. */
  owner: MemoryRoomPayload | null;
  byId: ReadonlyMap<string, KinshipVerdict | null>;
}>;

/** Why a pair collides — hidden in recall, where it would name this room's anchor. */
function CollisionWhy({ verdict }: Readonly<{ verdict: KinshipVerdict }>) {
  const { mode } = useMemoryRoomScene();
  if (mode !== 'study') return null;
  const { sharesAnchor, corpusDifferences, differences } = verdict;
  return (
    <span className="mroom-kin__collision-why">
      {sharesAnchor
        ? `Same anchor · ${corpusDifferences} of 3 distinguishing axes ${corpusDifferences === 1 ? 'differs' : 'differ'}`
        : `Only ${differences} ${differences === 1 ? 'axis differs' : 'axes differ'}`}
    </span>
  );
}

function RememberedAlike({
  entries,
  verdicts,
  current,
  currentLoading,
  onCompareRoom,
  onDrill,
}: Readonly<{
  entries: readonly SimilarRoomEntry[];
  verdicts: ReadonlyMap<string, KinshipVerdict | null>;
  current: MemoryRoomPayload | null;
  currentLoading: boolean;
  onCompareRoom: (itemId: string) => void;
  onDrill: (itemId: string) => void;
}>) {
  const openable = entries.filter((entry) => !entry.lock.locked);
  const settled = openable.filter((entry) => verdicts.has(entry.door.itemId)).length;
  const collisions = openable.flatMap((entry) => {
    const verdict = verdicts.get(entry.door.itemId);
    return verdict && !verdict.passes ? [{ entry, verdict }] : [];
  });
  const checking = settled < openable.length;

  let status: ReactNode;
  if (!entries.length) {
    status = (
      <p className="mroom-kin__status">With no room solved alike, nothing here can collide.</p>
    );
  } else if (!openable.length) {
    status = (
      <p className="mroom-kin__status">
        None of the rooms above can be opened yet, so none could be checked.
      </p>
    );
  } else if (!current) {
    status = (
      <p className="mroom-kin__status">
        {currentLoading
          ? 'Checking the rooms you can open…'
          : 'This room’s authored cues did not load, so nothing could be checked.'}
      </p>
    );
  } else if (checking) {
    status = (
      <p className="mroom-kin__status" data-state="checking">
        Checking the rooms you can open…
        <small className="mroom-kin__meter">
          {settled}/{openable.length}
        </small>
      </p>
    );
  } else if (!collisions.length) {
    status = (
      <p className="mroom-kin__status" data-state="clear">
        None of the rooms above collide in memory.
      </p>
    );
  }

  return (
    <div className="mroom-kin__alike">
      {current && collisions.length ? (
        <>
          <p className="mroom-kin__lead">
            Among the rooms listed above, these could blur in memory:
          </p>
          <ul className="mroom-kin__collisions">
            {collisions.map(({ entry, verdict }) => (
              <li
                key={entry.door.itemId}
                className="mroom-kin__collision"
                data-item-id={entry.door.itemId}
              >
                <span className="mroom-kin__collision-title">{entry.door.title}</span>
                <CollisionWhy verdict={verdict} />
                <span className="mroom-kin__collision-actions">
                  <button
                    tabIndex={0}
                    type="button"
                    onClick={() => onCompareRoom(entry.door.itemId)}
                  >
                    <Columns2Icon aria-hidden="true" />
                    Compare rooms
                    <span className="sr-only"> with {entry.door.title}</span>
                  </button>
                  <button tabIndex={0} type="button" onClick={() => onDrill(entry.door.itemId)}>
                    <BlendIcon aria-hidden="true" />
                    Drill as a pair
                    <span className="sr-only"> with {entry.door.title}</span>
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {status}
      <p className="mroom-kin__scope">
        Only rooms you can open are checked. Authored collision cues stay private to each room.
      </p>
    </div>
  );
}

type SimilarFaceProps = Readonly<{
  active: boolean;
  door: MemoryRoomDoor;
  walk: EntitledMemoryRoomWalk;
  onOpen: (itemId: string) => void;
  onCompareRoom: (itemId: string) => void;
  onCompareCode: (itemId: string) => void;
}>;

export function SimilarFace(props: SimilarFaceProps) {
  // The face waits for the first time it is shown, then stays mounted: the
  // console mounts it hidden on every room, and its rows read the
  // similar-problems index, about 120 KB nobody had asked for yet.
  const [shown, setShown] = useState(props.active);
  if (props.active && !shown) setShown(true);
  return shown ? <SimilarFaceBody {...props} /> : null;
}

function SimilarFaceBody({
  active,
  door,
  walk,
  onOpen,
  onCompareRoom,
  onCompareCode,
}: SimilarFaceProps) {
  const { payload, payloadLoading, pairsOpen, pairsDecoyId, openPairs, closePairs } =
    useRoomConsole();
  const { mode } = useMemoryRoomScene();
  const entries = useSimilarRoomEntries(door, walk);

  const noVerdicts = useMemo<ReadonlyMap<string, KinshipVerdict | null>>(() => new Map(), []);
  const [log, setLog] = useState<VerdictLog>({ owner: null, byId: noVerdicts });
  // Keyed to the payload it judged against: a verdict for the previous room
  // (or a late one from a row that just unmounted) must never count here.
  const record = useCallback(
    (itemId: string, verdict: KinshipVerdict | null) =>
      setLog((previous) => {
        const byId = new Map(previous.owner === payload ? previous.byId : noVerdicts);
        byId.set(itemId, verdict);
        return { owner: payload, byId };
      }),
    [noVerdicts, payload],
  );
  const verdicts = log.owner === payload && payload ? log.byId : noVerdicts;

  const renderRowExtras = useCallback(
    (entry: SimilarRoomEntry) =>
      entry.lock.locked ? null : (
        <KinSigns
          entry={entry}
          current={payload}
          enabled={active && payload !== null}
          onVerdict={record}
        />
      ),
    [active, payload, record],
  );

  const openRoom = useCallback(
    (itemId: string) => {
      closePairs();
      onOpen(itemId);
    },
    [closePairs, onOpen],
  );

  const drilling = pairsOpen && active;
  // The door comes from this face's own rows: one the entitled walk leaves out
  // can still be a room this viewer opens, and the drill could not resolve it.
  const decoy = pairsDecoyId
    ? entries.find((entry) => entry.door.itemId === pairsDecoyId && !entry.lock.locked)?.door
    : undefined;

  return (
    <section
      className="mroom-kin"
      aria-label="Similar rooms"
      data-pairs={drilling ? 'open' : undefined}
    >
      <header className="mroom-kin__head">
        <p
          className="mroom-kin__kicker"
          aria-hidden="true"
          data-kicker="Similar · Solved alike · Remembered alike"
        />
        <button
          tabIndex={0}
          type="button"
          className="mroom-kin__drill"
          // Both panes show their paintings, one of them this room's — the
          // dock and the palette refuse it during recall, and so does this.
          disabled={mode === 'recall'}
          title={
            mode === 'recall' ? 'The pairs show this painting — finish recalling first' : undefined
          }
          onClick={() => openPairs()}
        >
          <BlendIcon aria-hidden="true" />
          Drill pairs
        </button>
      </header>
      <SimilarRooms
        door={door}
        walk={walk}
        onOpen={onOpen}
        onCompareRoom={onCompareRoom}
        onCompareCode={onCompareCode}
        renderRowExtras={renderRowExtras}
        rememberedAlike={
          <RememberedAlike
            entries={entries}
            verdicts={verdicts}
            current={payload}
            currentLoading={payloadLoading}
            onCompareRoom={onCompareRoom}
            onDrill={openPairs}
          />
        }
      />
      {drilling ? (
        <MemoryRoomStudyRailSheet id="mroom-pairs-sheet" label="Room pairs" onClose={closePairs}>
          <Suspense fallback={<p className="mroom-kin__status">Loading room pairs…</p>}>
            <ConfusionPairsDrill door={door} walk={walk} decoy={decoy} onOpen={openRoom} />
          </Suspense>
        </MemoryRoomStudyRailSheet>
      ) : null}
    </section>
  );
}
