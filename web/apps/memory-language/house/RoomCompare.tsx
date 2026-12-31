import { useMemo } from 'react';
import { ArrowLeftRightIcon, EqualIcon, SplitIcon } from 'lucide-react';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import { clearMemoryRoomCache } from '@/platform/api/memoryRoomsApi';
import { MemoryRoomSceneProvider } from '../rooms/house';
import { MemoryRoomsCaption } from './MemoryRoomsCaption';
import { RoomStage } from './RoomStage';
import { DifferenceRadar } from './similar/DifferenceRadar';
import { comparePayloads, CORPUS_AXES, kinshipVerdict } from './similar/roomKinship';
import type { MemoryRoomView } from './useMemoryRoomView';

/**
 * Two rooms, side by side, with the axes they differ on named.
 *
 * This is the grammar's own two-cue test made interactive (§13): a room must
 * differ from each hallway neighbour on at least three of {anchor, beacon
 * variant, setting architecture, starring human, reaction family, oddity
 * class}, and from every room sharing its anchor on at least two. Below that
 * bar the two rooms are confusable, and the fix is re-authoring one of them —
 * so the count is shown as a verdict, not decoration.
 *
 * Each side gets its own scene provider: hovering a dot on the left must not
 * light up the right, or the comparison teaches the wrong thing.
 */

const PAIRS_COMPARE_COVER = {
  title: 'Plate covered while drilling pairs',
  detail: 'Tell Room A and Room B apart from memory. Close Room pairs to compare again.',
} as const;

export function RoomCompare({
  left,
  right,
  onSwap,
  onClear,
  covered = false,
}: Readonly<{
  left: MemoryRoomView;
  right: MemoryRoomView;
  onSwap: () => void;
  onClear: () => void;
  covered?: boolean;
}>) {
  const rows = useMemo(
    () => (left.payload && right.payload ? comparePayloads(left.payload, right.payload) : []),
    [left.payload, right.payload],
  );

  // Two rooms sharing an anchor are held to the corpus rule (differ on ≥2 of
  // setting / kit / starring); otherwise the hallway rule (≥3 axes overall).
  const { passes, sharesAnchor, differences, corpusDifferences } = kinshipVerdict(rows);
  // The verdict used to assert which axes matched ("different people", "same
  // scene kit") without consulting them, so it regularly contradicted the table
  // printed directly above it. Name the axes that actually differ / match.
  const corpusLabels = (same: boolean): string =>
    rows
      .filter((row) => CORPUS_AXES.has(row.axis) && row.same === same)
      .map((row) => row.label.toLowerCase())
      .join(', ');
  const differingCorpus = corpusLabels(false);
  const sharedCorpus = corpusLabels(true);

  const runtime = useAppRuntime();
  const failed = left.payloadError || right.payloadError;
  const tools = (retry?: () => void) => (
    <span className="mroom-compare__tools">
      {retry ? (
        <button tabIndex={0} type="button" onClick={retry}>
          Try again
        </button>
      ) : null}
      <button tabIndex={0} type="button" onClick={onSwap}>
        Swap sides
      </button>
      <button tabIndex={0} type="button" onClick={onClear}>
        Close comparison
      </button>
    </span>
  );
  if ((!left.payload || !right.payload) && failed) {
    return (
      <div className="mroom-compare" role="alert">
        <p>Could not load both authored rooms.</p>
        {tools(() => clearMemoryRoomCache(runtime))}
      </div>
    );
  }
  if ((!left.payload || !right.payload) && (left.payloadLoading || right.payloadLoading)) {
    return (
      <div className="mroom-compare" role="status">
        Loading both authored rooms…
      </div>
    );
  }
  // A local preview plate is never fetched, so it has no authored spec to read
  // axes from: show both plates and say so instead of waiting on nothing.
  const specless = !left.payload || !right.payload;

  return (
    <div className="mroom-compare">
      <div className="mroom-compare__plates">
        {[left, right].map((view, index) => (
          <section
            key={view.door.itemId}
            className="mroom-compare__plate"
            aria-label={`${index === 0 ? 'First' : 'Second'} room: ${view.door.title}`}
          >
            <MemoryRoomsCaption
              door={view.door}
              headingLevel={3}
              className="mroom-compare__plate-head"
              detail={
                covered ? null : (
                  <p className="mroom-page__turn">
                    {view.payload?.summary.turn ?? view.scene.turn ?? view.scene.encoding}
                  </p>
                )
              }
            />
            {/*
              The LEFT plate uses the page's ambient provider — the same one the
              rail's decoder panel reads — so hovering a clue card there lights
              this plate's dot. The RIGHT plate gets its own, so hovering never
              lights both at once: a comparison where one gesture moves both
              sides teaches that the two rooms are the same, which is the exact
              opposite of the point.
            */}
            {index === 0 ? (
              <RoomStage view={view} compact cover={covered ? PAIRS_COMPARE_COVER : undefined} />
            ) : (
              <MemoryRoomSceneProvider spec={view.scene}>
                <RoomStage view={view} compact cover={covered ? PAIRS_COMPARE_COVER : undefined} />
              </MemoryRoomSceneProvider>
            )}
          </section>
        ))}
      </div>

      {covered ? null : specless ? (
        <section className="mroom-compare__axes" aria-label="How these two rooms differ">
          <header>
            <h3>
              <ArrowLeftRightIcon aria-hidden="true" />
              No authored spec to compare
            </h3>
            <p role="status">
              {(!left.payload ? left : right).door.title} is a preview plate without an authored
              room spec, so its axes cannot be set side by side yet.
            </p>
            {tools()}
          </header>
        </section>
      ) : (
        <>
          <DifferenceRadar rows={rows} />

          <section className="mroom-compare__axes" aria-label="How these two rooms differ">
            <header>
              {/* Which count matters depends on the rule being applied, so the
              headline names the rule rather than a bare total: rooms sharing an
              anchor are judged on the three axes §13 says separate them, not on
              nine axes most of which they were never going to share. */}
              <h3>
                <ArrowLeftRightIcon aria-hidden="true" />
                {sharesAnchor
                  ? `Same anchor · ${corpusDifferences} of 3 distinguishing axes ${corpusDifferences === 1 ? 'differs' : 'differ'}`
                  : `${differences} of ${rows.length} axes ${differences === 1 ? 'differs' : 'differ'}`}
              </h3>
              <p data-verdict={passes ? 'pass' : 'fail'}>
                {sharesAnchor
                  ? passes
                    ? `These rooms run the same technique but differ on ${differingCorpus}. Distinct enough to recall apart.`
                    : `These rooms share an anchor and${sharedCorpus ? ` their ${sharedCorpus}` : ' too much of their picture'}. That is a locus collision: recall one and you may get the other. The grammar’s fix is re-authoring the confusable room, not drilling harder.`
                  : passes
                    ? 'Distinct enough to sit on the same walk.'
                    : 'Too alike for neighbouring doors: three axes should differ, and fewer do.'}
              </p>
              {tools()}
            </header>
            <dl>
              {rows.map((row) => (
                <div key={row.axis} data-same={row.same ? 'true' : 'false'}>
                  <dt>
                    {row.same ? <EqualIcon aria-hidden="true" /> : <SplitIcon aria-hidden="true" />}
                    {row.label}
                    <span className="sr-only">{row.same ? ' — the same' : ' — differs'}</span>
                  </dt>
                  {/*
                Which room each value belongs to is carried by the room's NAME,
                not by which grid column it lands in. The three-column layout
                collapses to one below 960px, and a stack of "Setting / a pantry
                run / a stairwell landing" attributes neither value to either
                room. The label is hidden on wide screens where the column
                headers above already say it.
              */}
                  <dd>
                    <span className="mroom-compare__who">{left.door.title}</span>
                    {row.left}
                  </dd>
                  <dd>
                    <span className="mroom-compare__who">{right.door.title}</span>
                    {row.right}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </>
      )}
    </div>
  );
}
