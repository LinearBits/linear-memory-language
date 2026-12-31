import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { QuoteIcon } from 'lucide-react';
import { useMemoryRoomStudy } from './MemoryRoomStudyContext';
import {
  MAX_ROOM_NOTE,
  type RoomNoteWriteResult,
  setRoomNote,
  useRoomNote,
  useStudySavedToAccount,
} from '@/shell/memoryLanguageStudySeam';
import { usePersonalizationAccess } from '@/shell/memoryLanguageHostSeam';
import { SaveToAccountHint } from '@/shell/SaveToAccountHint';
import { isImeComposing } from '@/lib/utils/keyboard';

/**
 * The personal mnemonic, as a rail tab.
 *
 * Every room ships an authored turn, and it sits above the box on purpose but
 * quietly: the point of this panel is not to admire the room's sentence, it is
 * to write the one that will actually come back on a Tuesday morning.
 */

/** Long enough that the field is at rest, short enough to feel like typing. */
const SAVE_DELAY_MS = 500;

/** The count is noise until the cap is in sight. */
const COUNT_FROM = 1_700;

/** What the last write did, in words the learner can act on. */
const RESULT_COPY: Readonly<Record<RoomNoteWriteResult, string>> = {
  // What a write is worth until the account has it: true for a guest, and for
  // a signed-in learner while the push is pending or after it failed.
  saved: 'Saved on this device',
  cleared: 'Cleared',
  'too-long': `Too long to save — trim it under ${MAX_ROOM_NOTE} characters.`,
  full: 'No room left for notes on this device. Clear one you no longer need.',
  unavailable: 'This browser would not store the note.',
  invalid: 'This room cannot take a note.',
};

export function RoomNotesTab() {
  const { subject, scene } = useMemoryRoomStudy();
  // Remounting per room resets the draft, the pending save and the status line
  // together — a key is cheaper and harder to get wrong than three effects
  // racing to notice that the walk moved on.
  return (
    <RoomNotesPanel
      key={subject.itemId}
      itemId={subject.itemId}
      authored={scene.turn ?? subject.turn ?? ''}
    />
  );
}

function RoomNotesPanel({ itemId, authored }: Readonly<{ itemId: string; authored: string }>) {
  const { canSave } = usePersonalizationAccess();
  const stored = useRoomNote(itemId);
  const [draft, setDraft] = useState(stored);
  const [result, setResult] = useState<RoomNoteWriteResult | null>(null);
  const [cleared, setCleared] = useState<string | null>(null);
  const [showAuthored, setShowAuthored] = useState(true);
  const boxRef = useRef<HTMLTextAreaElement | null>(null);
  const pending = useRef<string | null>(null);
  const timer = useRef<number | null>(null);
  const fieldId = useId();
  const countId = `${fieldId}-count`;
  // Only a save the account has acknowledged is plainly "Saved": until then the
  // note would not survive a sign-out, and the line must not imply it would.
  const savedToAccount = useStudySavedToAccount();

  const flush = useCallback(() => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
    const body = pending.current;
    if (body === null) return;
    pending.current = null;
    setResult(setRoomNote(itemId, body));
  }, [itemId]);

  // A tab switch or a step to the next room unmounts this panel mid-debounce;
  // without the flush the last half-second of typing is simply gone.
  // Closing the page unmounts nothing, so that case is caught here.
  useEffect(() => {
    window.addEventListener('pagehide', flush);
    return () => {
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, [flush]);

  // Adopt a note rewritten in another tab — unless this is the field being
  // typed into, where the incoming value would swallow the keystroke in
  // flight, a save is still queued, or the last write failed and left an
  // unsaved draft in the box.
  const saveFailedRef = useRef(false);
  saveFailedRef.current = result !== null && result !== 'saved' && result !== 'cleared';
  useEffect(() => {
    if (pending.current !== null || saveFailedRef.current) return;
    if (boxRef.current && document.activeElement === boxRef.current) return;
    setDraft(stored);
  }, [stored]);

  const onChange = (value: string) => {
    setCleared(null);
    setDraft(value);
    pending.current = value;
    // The status line reports the last write, it does not narrate typing:
    // clearing it here is what keeps role="status" quiet between saves.
    setResult(null);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(flush, SAVE_DELAY_MS);
  };

  const onClear = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
    pending.current = null;
    const outcome = setRoomNote(itemId, '');
    if (outcome === 'cleared') {
      setCleared(draft || stored);
      setDraft('');
    }
    setResult(outcome);
    boxRef.current?.focus();
  };

  const undoClear = () => {
    if (!cleared || stored || draft) return;
    const outcome = setRoomNote(itemId, cleared);
    setResult(outcome);
    if (outcome === 'saved') {
      setDraft(cleared);
      setCleared(null);
    }
    boxRef.current?.focus();
  };

  const nearCap = draft.length >= COUNT_FROM;

  if (!canSave) {
    return (
      <div className="mroom-notes">
        {authored ? <p className="mroom-notes__authored">{authored}</p> : null}
        <p role="status">Checking your saved learning access…</p>
      </div>
    );
  }

  return (
    <div className="mroom-notes">
      {authored ? (
        <div className="mroom-notes__authored">
          <button
            type="button"
            tabIndex={0}
            aria-expanded={showAuthored}
            onClick={() => setShowAuthored((current) => !current)}
          >
            <QuoteIcon aria-hidden="true" /> {showAuthored ? 'Hide' : 'Show'} room sentence
          </button>
          {showAuthored && <span>{authored}</span>}
        </div>
      ) : null}

      <label className="mroom-notes__label" htmlFor={fieldId}>
        Your sentence for this room
      </label>
      <textarea
        ref={boxRef}
        id={fieldId}
        className="mroom-notes__box"
        value={draft}
        rows={5}
        maxLength={MAX_ROOM_NOTE}
        spellCheck
        placeholder="The version you would actually say out loud."
        aria-describedby={nearCap ? countId : undefined}
        onChange={(event) => onChange(event.target.value)}
        // Leaving the field is a stronger signal than the timer: save now
        // rather than making the learner wait out a debounce they cannot see.
        onBlur={flush}
        onKeyDown={(event) => {
          if (isImeComposing(event)) return;
          if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
            event.preventDefault();
            event.stopPropagation();
            flush();
            return;
          }
          // A pending draft is not a sentence yet. Escape puts the stored one
          // back and must not fall through to the dialog, which would unmount
          // this panel and flush the draft on the way out.
          if (event.key !== 'Escape' || pending.current === null) return;
          event.preventDefault();
          event.stopPropagation();
          if (timer.current !== null) {
            window.clearTimeout(timer.current);
            timer.current = null;
          }
          pending.current = null;
          setDraft(stored);
          setResult(null);
        }}
      />

      <div className="mroom-notes__actions">
        {nearCap ? (
          <span className="mroom-notes__count" id={countId}>
            {draft.length} of {MAX_ROOM_NOTE} characters
          </span>
        ) : null}
        <span className="mroom-notes__state" role="status">
          {result === 'saved' && savedToAccount ? 'Saved' : result ? RESULT_COPY[result] : ''}
        </span>
        {cleared && !draft && !stored && (
          <button type="button" tabIndex={0} onClick={undoClear}>
            Undo clear
          </button>
        )}
        <button
          tabIndex={!draft && !stored ? -1 : 0}
          type="button"
          onClick={onClear}
          disabled={!draft && !stored}
          aria-label="Clear your sentence for this room"
        >
          Clear
        </button>
      </div>
      <SaveToAccountHint source="memory-room-notes" what="room notes" />
    </div>
  );
}
