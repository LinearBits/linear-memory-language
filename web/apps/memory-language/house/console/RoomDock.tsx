import { useCallback, useEffect, useState } from 'react';
import {
  BlendIcon,
  ChevronDownIcon,
  DumbbellIcon,
  GraduationCapIcon,
  TimerIcon,
} from 'lucide-react';
import {
  MemoryRoomStudyToolbar,
  useMemoryRoomScene,
  useMemoryRoomStudyActivity,
} from '../../rooms/houseConsole';
import { useRoomSigns } from '../signs/roomSigns';
import { useRoomConsole } from './consoleContext';
import { PLATE_CONTROLS, PRACTICE_CONTROLS } from './consoleControls';

const TRAIN_PANEL_ID = 'mroom-train';

/** Any practice that owns the plate keeps the fold open, so its controls stay reachable. */
function usePracticeRunning(): boolean {
  const { walk, walkDone, narrating, dotsDrill } = useMemoryRoomStudyActivity();
  const { mode } = useMemoryRoomScene();
  return Boolean(walk) || walkDone || narrating || dotsDrill || mode === 'recall';
}

function TrainToggle({ open, onToggle }: Readonly<{ open: boolean; onToggle: () => void }>) {
  const { walk } = useMemoryRoomStudyActivity();
  const running = usePracticeRunning();
  const expanded = open || running;
  return (
    <button
      tabIndex={0}
      type="button"
      className="mroom-dock__train"
      aria-expanded={expanded}
      aria-controls={TRAIN_PANEL_ID}
      // Folding it mid-practice would hide the control that ends the practice.
      aria-disabled={running ? true : undefined}
      title={running ? 'Practice controls stay open while you practise' : 'Walk, recall, drill'}
      data-running={running ? 'true' : undefined}
      onClick={() => {
        if (!running) onToggle();
      }}
    >
      <DumbbellIcon aria-hidden="true" />
      <span>{walk ? `Walking ${walk.index + 1}/${walk.length}` : 'Train'}</span>
      <ChevronDownIcon className="mroom-dock__chevron" aria-hidden="true" />
    </button>
  );
}

function TrainPanel({
  open,
  onEngage,
  onOpenSweep,
  blitzDisabled,
}: Readonly<{
  open: boolean;
  onEngage: () => void;
  onOpenSweep: () => void;
  blitzDisabled: boolean;
}>) {
  const { dotsDrill } = useMemoryRoomStudyActivity();
  const { mode } = useMemoryRoomScene();
  const { trainSign, openPairs, setFace } = useRoomConsole();
  const running = usePracticeRunning();
  // Training opens the City Decoder on this room's signs; a plate without
  // any would open a generic quiz under a promise about "these signs".
  const hasSigns = useRoomSigns().length > 0;

  // The drill hands focus back to `[data-memory-room-dots-toggle]` when it
  // ends; the fold must still be open for that button to take it.
  useEffect(() => {
    if (dotsDrill) onEngage();
  }, [dotsDrill, onEngage]);

  return (
    <div
      className="mroom-dock__practice"
      id={TRAIN_PANEL_ID}
      role="group"
      aria-label="Practice"
      hidden={!(open || running)}
      // A control in use keeps its fold: ending a walk from here must not
      // hide the button under the learner's finger.
      onFocus={onEngage}
    >
      <MemoryRoomStudyToolbar
        controls={PRACTICE_CONTROLS}
        label="Practice controls"
        help={false}
        className="mroom-dock__drills"
      />
      <div className="mroom-dock__extras">
        {trainSign && hasSigns ? (
          <button
            tabIndex={0}
            type="button"
            className="mroom-dock__extra"
            // Every sign is an answer while the plate is covered.
            disabled={mode === 'recall'}
            title={
              mode === 'recall'
                ? 'The signs are the answers — finish recalling first'
                : 'Open the City Decoder on the first sign you have not trained'
            }
            onClick={() => trainSign(null)}
          >
            <GraduationCapIcon aria-hidden="true" />
            <span>Train these signs</span>
          </button>
        ) : null}
        <button
          tabIndex={0}
          type="button"
          className="mroom-dock__extra"
          // Both panes of a pair show their paintings, and one is this room's.
          disabled={mode === 'recall'}
          title={
            mode === 'recall'
              ? 'The pairs show this painting — finish recalling first'
              : 'Tell apart the rooms most likely to blur together'
          }
          onClick={() => {
            setFace('similar', { reveal: true });
            openPairs();
          }}
        >
          <BlendIcon aria-hidden="true" />
          <span>Drill pairs</span>
        </button>
        <button
          tabIndex={blitzDisabled ? -1 : 0}
          type="button"
          className="mroom-dock__extra"
          disabled={blitzDisabled}
          title="Name the turn against the clock, across many rooms"
          onClick={onOpenSweep}
        >
          <TimerIcon aria-hidden="true" />
          <span>Blitz sweep</span>
        </button>
      </div>
    </div>
  );
}

/**
 * The floating instrument dock under the plate: Plate controls and the Practice
 * fold (`Train`). Panel face switching lives directly in the console tabs.
 */
export function RoomDock({
  onOpenSweep,
  blitzDisabled,
}: Readonly<{ onOpenSweep: () => void; blitzDisabled: boolean }>) {
  const [trainOpen, setTrainOpen] = useState(false);
  const toggleTrain = useCallback(() => setTrainOpen((open) => !open), []);
  const engageTrain = useCallback(() => setTrainOpen(true), []);

  return (
    <div className="mroom-dock" role="group" aria-label="Room modes">
      <div className="mroom-dock__row">
        <MemoryRoomStudyToolbar
          controls={PLATE_CONTROLS}
          label="Plate"
          help={false}
          className="mroom-dock__plate"
        />
        <TrainToggle open={trainOpen} onToggle={toggleTrain} />
      </div>
      <TrainPanel
        open={trainOpen}
        onEngage={engageTrain}
        onOpenSweep={onOpenSweep}
        blitzDisabled={blitzDisabled}
      />
    </div>
  );
}
