/**
 * The jump palette — the one way to reach a room without walking to it.
 *
 * Deliberately an overlay you summon and dismiss rather than a search box on
 * the page: the house is a walk, and a permanent field would quietly turn it
 * into a list. It shows EVERY room, including the ones this viewer cannot open,
 * because a searchable house that silently omits doors teaches a wrong map.
 *
 * Focus never leaves the input while the palette is open. Arrow keys move
 * `aria-activedescendant` over the listbox, which is the combobox pattern
 * screen readers expect, and which also means the page's own door-to-door arrow
 * handler stands down (it bails inside `[aria-modal="true"]`).
 *
 * A query that opens with `>` lists actions instead of doors — the page's own
 * and whatever the room console has registered — so a learner who knows the
 * palette never has to hunt for the button.
 */
import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { LockIcon, XIcon } from 'lucide-react';
import { Btn } from '@linearbits/sdk/ui';
import { Switch } from '@memory/chrome/controls';
import type { WalkScope } from '@/lib/navigation/memoryRoomsRoute';
import { countLabel } from '@/lib/utils/plural';
import { useFocusTrap } from '@/lib/utils/useFocusTrap';
import { usePersonalizationAccess } from '@/shell/memoryLanguageHostSeam';
import type { JumpPaletteAction } from './hud/paletteActions';
import {
  jumpScopeSuggestion,
  parseActionQuery,
  parseJumpQuery,
  rankActions,
  rankJumpDoors,
  recentDoorsFirst,
  rememberJump,
  useJumpRecents,
  type JumpScopeSuggestion,
} from './jumpPaletteModel';
import type { EntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';
import type { MemoryRoomDoor, MemoryRoomWalk } from '@/shell/memoryLanguageRoomSeam';
import { isImeComposing } from '@/lib/utils/keyboard';

const LIST_ID = 'mroom-jump-list';
const optionId = (index: number) => `mroom-jump-option-${index}`;
const actionOptionId = (id: string) => `mroom-jump-action-${id}`;

/** What Enter does, once modifiers are read off the event. */
type JumpAction = 'open' | 'room' | 'code';

type JumpEntry =
  | Readonly<{ kind: 'scope'; suggestion: JumpScopeSuggestion }>
  | Readonly<{ kind: 'door'; door: MemoryRoomDoor; locked: boolean }>;

function actionFor(event: Readonly<{ metaKey: boolean; ctrlKey: boolean; altKey: boolean }>) {
  if (event.metaKey || event.ctrlKey) return 'room';
  return event.altKey ? 'code' : 'open';
}

export function JumpPalette({
  open,
  onClose,
  walk,
  house,
  onOpenDoor,
  onCompareRoom,
  onCompareCode,
  onScope,
  actions,
}: Readonly<{
  open: boolean;
  onClose: () => void;
  walk: EntitledMemoryRoomWalk;
  house: MemoryRoomWalk;
  onOpenDoor: (itemId: string) => void;
  onCompareRoom: (itemId: string) => void;
  onCompareCode: (itemId: string) => void;
  onScope: (scope: WalkScope) => void;
  /** Listed instead of doors once the query opens with `>`. */
  actions?: readonly JumpPaletteAction[];
}>) {
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const [openOnly, setOpenOnly] = useState(false);
  const { canMark: savePersonalization } = usePersonalizationAccess();
  const recents = useJumpRecents();
  const deferredQuery = useDeferredValue(query);

  const listFor = useCallback(
    (text: string): { entries: readonly JumpEntry[]; matched: number } => {
      const parsed = parseJumpQuery(text);
      const list: JumpEntry[] = [];
      const suggestion = openOnly ? null : jumpScopeSuggestion(house.doors, parsed.facets);
      // A filter alone asks for the walk; a filter with words asks for a door,
      // so Enter on the first row must open that door, not narrow the walk.
      if (suggestion && !parsed.terms) list.push({ kind: 'scope', suggestion });
      const available = openOnly ? walk : house;
      const source = parsed.terms ? available.doors : recentDoorsFirst(available, recents);
      const ranking = rankJumpDoors(source, parsed);
      for (const door of ranking.doors) {
        // Openable is the ENTITLED walk's verdict, not the house's — the house
        // holds every door, which is exactly why it is the source here.
        list.push({ kind: 'door', door, locked: !walk.door(door.itemId) });
      }
      if (suggestion && parsed.terms) list.push({ kind: 'scope', suggestion });
      return { entries: list, matched: ranking.matched };
    },
    [house, openOnly, recents, walk],
  );
  const { entries, matched } = useMemo(() => listFor(deferredQuery), [deferredQuery, listFor]);

  // Command mode only exists when there is something to command; without
  // actions a leading `>` is just a character in a search. It reads the live
  // query, not the deferred one: filtering a dozen labels costs nothing, and an
  // Enter pressed before the deferred render lands must not open a door.
  const command = actions?.length ? parseActionQuery(query) : null;
  const listedActions = useMemo(
    () => (command !== null && actions ? rankActions(actions, command) : []),
    [actions, command],
  );
  const listed = command !== null ? listedActions.length : entries.length;
  const active = listed ? Math.min(selected, listed - 1) : 0;
  const activeAction = command !== null ? listedActions[active] : undefined;
  const activeId = activeAction ? actionOptionId(activeAction.id) : optionId(active);

  // Every summoning starts clean: a stale query from ten minutes ago is a
  // filter the learner did not type this time.
  useEffect(() => {
    if (!open) return;
    setQuery('');
    setSelected(0);
    setOpenOnly(false);
  }, [open]);

  useFocusTrap(open, panelRef, {
    onEscape: onClose,
    initialFocusSelector: '.mroom-jump__input',
  });

  useEffect(() => {
    if (!open || !listed) return;
    const frame = requestAnimationFrame(() => {
      listRef.current?.ownerDocument.getElementById(activeId)?.scrollIntoView?.({
        block: 'nearest',
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [activeId, listed, open]);

  if (!open) return null;

  const choose = (entry: JumpEntry, action: JumpAction) => {
    if (entry.kind === 'scope') {
      onScope(entry.suggestion.scope);
      onClose();
      return;
    }
    // A locked door is still handed to `onOpenDoor`: the page answers a
    // withheld destination with the standard access dialog, which explains the
    // lock and offers the way past it. Swallowing the choice here would leave
    // the row looking broken instead.
    if (!entry.locked) rememberJump(entry.door.itemId, savePersonalization);
    if (action === 'room') onCompareRoom(entry.door.itemId);
    else if (action === 'code') onCompareCode(entry.door.itemId);
    else onOpenDoor(entry.door.itemId);
    onClose();
  };

  // Close first, run after: an action that opens another overlay (Blitz, the
  // House) must find the palette gone and focus already handed back.
  const runAction = (action: JumpPaletteAction) => {
    if (action.disabled) return;
    onClose();
    queueMicrotask(action.run);
  };

  const chooseActive = (action: JumpAction) => {
    const live = deferredQuery === query ? entries : listFor(query).entries;
    const entry = live[Math.min(active, live.length - 1)];
    if (entry) choose(entry, action);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (isImeComposing(event)) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      if (command === null) chooseActive(actionFor(event));
      else if (activeAction) runAction(activeAction);
      return;
    }
    if (!listed) return;
    const last = listed - 1;
    if (event.key === 'ArrowDown' || (event.ctrlKey && event.key.toLowerCase() === 'n')) {
      event.preventDefault();
      setSelected(active === last ? 0 : active + 1);
    } else if (event.key === 'ArrowUp' || (event.ctrlKey && event.key.toLowerCase() === 'p')) {
      event.preventDefault();
      setSelected(active === 0 ? last : active - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setSelected(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setSelected(last);
    }
  };

  const doors = entries.flatMap((entry) => (entry.kind === 'door' ? [entry] : []));
  const lockedDoors = doors.filter((entry) => entry.locked).length;
  // The list is capped, so its length is not the number of matches. Saying
  // "40 doors" to someone who typed one letter in a 381-door house is a claim
  // about the house that happens to be the cap.
  const capped = matched > doors.length;
  const count = doors.length
    ? `${capped ? `${doors.length} of ${matched}` : `${doors.length}`} ${
        matched === 1 ? 'door' : 'doors'
      }${lockedDoors ? `, ${lockedDoors} locked` : ''}${capped ? ' — keep typing to narrow' : ''}`
    : 'No door matches that.';
  const status =
    command === null ? count : listed ? countLabel(listed, 'action') : 'No action matches that.';

  return (
    <div
      className="mroom-jump"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="mroom-jump__panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Jump to a room"
      >
        <div className="relative flex items-center">
          <input
            className="mroom-jump__input pr-8"
            type="text"
            role="combobox"
            aria-label="Search every memory room"
            aria-expanded={listed > 0}
            aria-controls={LIST_ID}
            {...(listed ? { 'aria-activedescendant': activeId } : {})}
            autoComplete="off"
            spellCheck={false}
            placeholder={`Search ${house.doors.length} doors`}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected(0);
            }}
            onKeyDown={onKeyDown}
          />
          {query ? (
            <button
              tabIndex={0}
              type="button"
              aria-label="Clear room filter"
              onClick={() => {
                setQuery('');
                setSelected(0);
                panelRef.current?.querySelector<HTMLInputElement>('.mroom-jump__input')?.focus();
              }}
              className="absolute right-2 grid h-6 w-6 place-items-center rounded text-ink3 hover:text-ink"
            >
              <XIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {command === null && (
          <div className="flex flex-wrap items-center gap-2 px-3 pt-2">
            <Switch
              label="Openable only"
              checked={openOnly}
              onChange={(next) => {
                setOpenOnly(next);
                setSelected(0);
                panelRef.current?.querySelector<HTMLInputElement>('.mroom-jump__input')?.focus();
              }}
            />
            {entries[active]?.kind === 'door' && (
              <>
                <Btn variant="ghost" onClick={() => chooseActive('room')}>
                  Compare rooms
                </Btn>
                <Btn variant="ghost" onClick={() => chooseActive('code')}>
                  Compare code
                </Btn>
              </>
            )}
          </div>
        )}
        <p className="mroom-jump__hint" role="status">
          {status}
        </p>

        <div
          className="mroom-jump__list"
          id={LIST_ID}
          ref={listRef}
          role="listbox"
          aria-label={command === null ? 'Rooms' : 'Actions'}
        >
          {command !== null ? (
            <ActionOptions
              actions={listedActions}
              active={active}
              onHover={(index) => setSelected((current) => (current === index ? current : index))}
              onRun={runAction}
            />
          ) : (
            entries.map((entry, index) =>
              entry.kind === 'scope' ? (
                <div
                  key="scope"
                  id={optionId(index)}
                  role="option"
                  aria-selected={index === active}
                  className="mroom-jump__scope-row"
                  onMouseMove={() =>
                    setSelected((current) => (current === index ? current : index))
                  }
                  onClick={() => choose(entry, 'open')}
                >
                  {/* The count is house-wide, including doors this viewer cannot
                      open, because that is how many doors the scoped walk holds. */}
                  Walk only {entry.suggestion.label} ({entry.suggestion.doors}{' '}
                  {entry.suggestion.doors === 1 ? 'door' : 'doors'})
                </div>
              ) : (
                <div
                  key={entry.door.itemId}
                  id={optionId(index)}
                  role="option"
                  aria-selected={index === active}
                  className="mroom-jump__row"
                  data-locked={entry.locked ? 'true' : undefined}
                  onMouseMove={() =>
                    setSelected((current) => (current === index ? current : index))
                  }
                  onClick={(event) => choose(entry, actionFor(event))}
                >
                  <span className="mroom-jump__row-title">{entry.door.title}</span>
                  <span className="mroom-jump__row-where">
                    {entry.door.courseTitle} › {entry.door.topicTitle}
                  </span>
                  {entry.door.difficulty ? (
                    <span className="mroom-jump__row-badge">{entry.door.difficulty}</span>
                  ) : null}
                  {entry.locked ? (
                    <span className="mroom-jump__row-badge">
                      <LockIcon aria-hidden="true" /> Locked
                    </span>
                  ) : null}
                </div>
              ),
            )
          )}
        </div>

        {listed ? null : command !== null ? (
          <p className="mroom-jump__empty" aria-live="polite">
            No action goes by that name. Try fewer words, or delete the <kbd>&gt;</kbd> to search
            rooms.
          </p>
        ) : (
          <p className="mroom-jump__empty" aria-live="polite">
            Nothing here answers to that. Try fewer words, or drop the filter.
          </p>
        )}

        {command !== null ? (
          <p className="mroom-jump__hint">
            <kbd>Enter</kbd> runs the action · delete the <kbd>&gt;</kbd> to search rooms again.
          </p>
        ) : (
          <p className="mroom-jump__hint">
            <kbd>Enter</kbd> opens the door · <kbd>⌘</kbd>/<kbd>Ctrl</kbd>+<kbd>Enter</kbd> holds it
            beside this room · <kbd>Alt</kbd>+<kbd>Enter</kbd> compares the two solutions. Filter
            with <code>wing:graphs</code>, <code>floor:ordering</code>, or <code>hard</code>.
            {actions?.length ? (
              <span className="mroom-jump__hint-actions">
                {' '}
                Type <kbd>&gt;</kbd> for actions.
              </span>
            ) : null}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * The `>` list: options grouped under the part of the page they act on. The
 * group names are aria labels; the visible headings are decoration, because a
 * listbox may hold only groups and options.
 */
function ActionOptions({
  actions,
  active,
  onHover,
  onRun,
}: Readonly<{
  actions: readonly JumpPaletteAction[];
  active: number;
  onHover: (index: number) => void;
  onRun: (action: JumpPaletteAction) => void;
}>) {
  type Row = Readonly<{ action: JumpPaletteAction; index: number }>;
  const groups: { group: JumpPaletteAction['group']; rows: Row[] }[] = [];
  actions.forEach((action, index) => {
    const last = groups[groups.length - 1];
    if (last?.group === action.group) last.rows.push({ action, index });
    else groups.push({ group: action.group, rows: [{ action, index }] });
  });

  return (
    <>
      {groups.map(({ group, rows }) => (
        <div key={group} role="group" aria-label={group} className="mroom-jump__group">
          <div className="mroom-jump__group-label" aria-hidden="true">
            {group}
          </div>
          {rows.map(({ action, index }) => (
            <div
              key={action.id}
              id={actionOptionId(action.id)}
              role="option"
              aria-selected={index === active}
              aria-disabled={action.disabled ? 'true' : undefined}
              className="mroom-jump__action"
              onMouseMove={() => onHover(index)}
              onClick={() => onRun(action)}
            >
              <span className="mroom-jump__action-label">{action.label}</span>
              {action.keys ? <kbd className="mroom-jump__action-keys">{action.keys}</kbd> : null}
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
