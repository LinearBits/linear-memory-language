/**
 * The house record — what the learner has actually built, said plainly.
 *
 * Two logs already hold real evidence and neither had a surface: recall grades
 * (which drive the Leitner boxes) and drill results. This reads them back
 * without editorialising. Three rules it will not break:
 *
 *  - Coverage is three separate numbers, never a ratio of the wrong two. A
 *    viewer with 24 open doors and 41 rooms already walked is a real state,
 *    and "41 of 24" is not a sentence.
 *  - A door this viewer cannot open is an unopened door, not a failure. Only
 *    the house total is a denominator here.
 *  - No blended accuracy. Recall and drills probe different things, so each
 *    log is reported as what it is and the heat grid counts only the one thing
 *    they honestly share — that work happened that day.
 */
import { useMemo } from 'react';
import { Meter } from '@linearbits/design/components';
import { plural } from '@/lib/utils/plural';
import { useDrillLog, useRecallLog } from '../rooms/house';
import { MEMORY_ROOM_LEITNER_INTERVALS_DAYS } from '../rooms/house';
import { houseRecord, recordWeeks, type HouseRecordDay } from './houseRecordModel';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';

/** Weeks of history the grid shows — about five months in a ~22rem column. */
const HEAT_WEEKS = 20;

/**
 * Five buckets, not a scaled ramp. The grid answers "did I show up", and a
 * shade computed against the busiest day would repaint the whole history the
 * first time someone ran a long blitz.
 */
function heatLevel(count: number): number {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count === 2) return 2;
  if (count <= 4) return 3;
  return 4;
}

/**
 * The grid is one image to a screen reader, so its whole meaning has to fit in
 * one label — and the same sentence is printed underneath, because a shade of
 * green is not a number anyone should have to estimate.
 */
function gridSummary(cells: readonly HouseRecordDay[]): Readonly<{ label: string; text: string }> {
  let activeDays = 0;
  let attempts = 0;
  for (const cell of cells) {
    if (cell.count <= 0) continue;
    activeDays += 1;
    attempts += cell.count;
  }
  if (!activeDays) {
    return {
      label: `${HEAT_WEEKS} weeks, no active days yet`,
      text: `${HEAT_WEEKS} weeks · nothing recorded yet`,
    };
  }
  const days = `${activeDays} active ${plural(activeDays, 'day', 'days')}`;
  const tries = `${attempts} ${plural(attempts, 'attempt', 'attempts')}`;
  return {
    label: `${HEAT_WEEKS} weeks, ${days}, ${tries}`,
    text: `${HEAT_WEEKS} weeks · ${days} · ${tries}`,
  };
}

export function HouseRecord({ walk }: Readonly<{ walk: EntitledMemoryRoomWalk }>) {
  const recallLog = useRecallLog();
  const drillLog = useDrillLog();

  const { record, weeks } = useMemo(() => {
    // "Today" is read when a log or the walk changes, not on a midnight timer —
    // the same bargain the due queue strikes. A page left open overnight
    // catches up on its next render.
    const now = Date.now();
    const derived = houseRecord({ walk, recallLog, drillLog, now });
    return { record: derived, weeks: recordWeeks(derived.days, HEAT_WEEKS, now) };
  }, [drillLog, recallLog, walk]);

  const cells = useMemo(() => weeks.flatMap((column) => column), [weeks]);
  const summary = gridSummary(cells);
  const narrowed = record.openDoors !== record.houseDoors;
  // The bars are a distribution, so they share one scale — six bars each full
  // to their own maximum would say every box is equally populated.
  const tallest = Math.max(1, ...record.boxes);

  return (
    <div className="mroom-record">
      <p className="mroom-record__line">
        <span className="mroom-record__stat">{record.walked}</span> walked
        {narrowed ? (
          <>
            {' · '}
            <span className="mroom-record__stat">{record.openDoors}</span>{' '}
            {plural(record.openDoors, 'door', 'doors')} open to you
          </>
        ) : null}
        {' · '}
        <span className="mroom-record__stat">{record.houseDoors}</span> in the house
      </p>
      <Meter
        value={record.walked}
        max={Math.max(1, record.houseDoors)}
        tone="good"
        height={6}
        label={`${record.walked} of ${record.houseDoors} rooms in the house walked`}
      />

      <h3>Review boxes</h3>
      <ul className="mroom-record__boxes">
        {record.boxes.map((count, index) => {
          const days = MEMORY_ROOM_LEITNER_INTERVALS_DAYS[index] ?? index + 1;
          return (
            <li className="mroom-record__box" key={days} data-box={index + 1}>
              <small>{days}d</small>
              <Meter
                value={count}
                max={tallest}
                tone="accent"
                height={4}
                label={`Box ${index + 1}, reviewed every ${days} ${plural(days, 'day', 'days')}: ${count} ${plural(count, 'room', 'rooms')}`}
              />
              <span className="mroom-record__stat">{count}</span>
            </li>
          );
        })}
      </ul>
      <p>
        {record.scheduled
          ? `${record.scheduled} ${plural(record.scheduled, 'room is', 'rooms are')} scheduled. A clean recall moves a room up a box; a miss moves it down.`
          : 'No room is scheduled yet. A room enters box one once a recall grades all four of its prompts.'}
      </p>

      <p className="mroom-record__streak">
        <span className="mroom-record__stat">{record.dayStreak}</span>{' '}
        {plural(record.dayStreak, 'day', 'days')} in a row
      </p>

      <h3>Last {HEAT_WEEKS} weeks</h3>
      {/* Twenty columns will not fit a 22rem rail, so the grid scrolls — and a
          scroll container that is not focusable is one a keyboard user cannot
          reach the older weeks in. The whole grid is one `role="img"`, so the
          tab stop costs nothing beyond the summary already announced. */}
      <div
        className="mroom-record__grid"
        role="img"
        tabIndex={0}
        aria-label={summary.label}
        data-mroom-scroller
      >
        {cells.map((cell) => (
          <div
            key={cell.date}
            className="mroom-record__cell"
            data-level={heatLevel(cell.count)}
            title={`${cell.date}: ${cell.count} ${plural(cell.count, 'attempt', 'attempts')}`}
          />
        ))}
      </div>
      {/* Announced, because a drill graded in another tab lands here silently. */}
      <p className="mroom-record__summary" role="status">
        {summary.text}
      </p>
    </div>
  );
}
