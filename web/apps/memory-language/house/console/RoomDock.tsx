import { useCallback, useEffect, useState } from 'react';
import {
  Blend,
  ChevronDown,
  Code2,
  Dumbbell,
  GraduationCap,
  Keyboard,
  Layers,
  Sparkles,
  Timer,
  type LucideIcon,
} from 'lucide-react';
import { useMemoryRoomStudy } from '../../rooms/house';
import {
  MemoryRoomStudyToolbar,
  useMemoryRoomScene,
  useMemoryRoomStudyActivity,
} from '../../rooms/houseConsole';
import { useRoomSigns } from '../signs/roomSigns';
import { useLetterKeysPref } from './useConsoleKeys';
import { consolePanelId, useRoomConsole, type ConsoleFace } from './consoleContext';
import { FACE_KEY, FACE_LABEL, PLATE_CONTROLS, PRACTICE_CONTROLS } from './consoleControls';

const TRAIN_PANEL_ID = 'mroom-train';

const DECODE_FACES: readonly { face: ConsoleFace; Icon: LucideIcon; title: string }[] = [
  { face: 'spatial', Icon: Sparkles, title: 'The room, decoded in the memory language' },
  { face: 'code', Icon: Code2, title: 'The solution, with the lines each sign mentions' },
  { face: 'similar', Icon: Layers, title: 'Rooms solved alike, and rooms remembered alike' },
];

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
      <Dumbbell aria-hidden="true" />
      <span>{walk ? `Walking ${walk.index + 1}/${walk.length}` : 'Train'}</span>
      <ChevronDown className="mroom-dock__chevron" aria-hidden="true" />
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
            <GraduationCap aria-hidden="true" />
            <span>Train these signs</span>
          </button>
        ) : null}
        <button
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
          <Blend aria-hidden="true" />
          <span>Drill pairs</span>
        </button>
        <button
          type="button"
          className="mroom-dock__extra"
          disabled={blitzDisabled}
          title="Name the turn against the clock, across many rooms"
          onClick={onOpenSweep}
        >
          <Timer aria-hidden="true" />
          <span>Blitz sweep</span>
        </button>
      </div>
    </div>
  );
}

function ShortcutsButton() {
  const { setHelpOpen } = useMemoryRoomStudy();
  return (
    <button
      type="button"
      className="mroom-dock__help"
      aria-label="Keyboard shortcuts"
      aria-haspopup="dialog"
      title="Keyboard shortcuts (?)"
      onClick={() => setHelpOpen(true)}
    >
      <Keyboard aria-hidden="true" />
      <kbd aria-hidden="true">?</kbd>
    </button>
  );
}

/**
 * The floating instrument dock under the plate: how to look at the painting
 * (Plate), which face of the console to read it through (Decode), the Train
 * fold, and the one keyboard sheet.
 *
 * Reads only the console context; everything that moves with the scene (the
 * practice state, the toolbar's pressed states) sits in the small leaves
 * above, so hovering the plate does not re-render the dock.
 */
export function RoomDock({
  onOpenSweep,
  blitzDisabled,
}: Readonly<{ onOpenSweep: () => void; blitzDisabled: boolean }>) {
  const { face, setFace } = useRoomConsole();
  // The key hints follow the cheat sheet's switch: no printed letter that
  // does nothing.
  const [letterKeys] = useLetterKeysPref();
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
        <div className="mroom-dock__decode" role="group" aria-label="Decode">
          {DECODE_FACES.map(({ face: candidate, Icon, title }) => (
            <button
              key={candidate}
              type="button"
              className="mroom-dock__face"
              aria-pressed={face === candidate}
              aria-controls={consolePanelId(candidate)}
              title={
                letterKeys || candidate === 'code' ? `${title} (${FACE_KEY[candidate]})` : title
              }
              onClick={() => setFace(candidate, { reveal: true })}
            >
              <Icon aria-hidden="true" />
              <span>{FACE_LABEL[candidate]}</span>
              {/* C belongs to the study keys, which the switch leaves alone. */}
              {letterKeys || candidate === 'code' ? (
                <kbd aria-hidden="true">{FACE_KEY[candidate]}</kbd>
              ) : null}
            </button>
          ))}
        </div>
        <TrainToggle open={trainOpen} onToggle={toggleTrain} />
        <ShortcutsButton />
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
