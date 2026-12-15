import '../house/memory-rooms-page.css';
import './problem-similar.css';

import {
  Fragment,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import {
  ArrowRight,
  BookOpenText,
  Brain,
  Code2,
  Columns2,
  LayoutPanelLeft,
  Lock,
  Route,
  type LucideIcon,
} from 'lucide-react';
import { useCatalog } from '@/content/catalogLive';
import type { Item } from '@/content/types';
import type { SimilarRelation } from '@/content/similarProblems';
import type { SimilarProblem } from '@/content/similarProblems';
import { TWO_POINTER_MEMORY_BY_ID } from '@/content/twoPointerMemoryFamily';
import { isEditableTarget } from '@/lib/utils/keyboard';
import { recordEngagement } from '@/lib/analytics/engagement';
import { closeOverlay } from '@/lib/navigation/overlayRoute';
import {
  prefetchProblemSourceAvailability,
  problemSourceLookupId,
} from '@/lib/run/problemSourceAvailability';
import { cn } from '@/lib/utils/cn';
import { useOptionalWorkspaceNavigation } from '@/store/workspace';
import { useLearningStateResolver } from '@/store/study';
import { useFeatureFlag } from '@/platform/config/useSiteConfigFeatures';
import {
  catalogLockPresentation,
  ContentLockChip,
  useLockHold,
} from '@/surfaces/commerce/billing/cards/ContentLockChip';
import { useCatalogItemVerdict } from '@/surfaces/learning/learn/premium/CatalogItemGate';
import { MemoryRoomDialogShell } from '@/surfaces/learning/learn/memory-room/MemoryRoomDialogShell';
import { MemoryRoomSceneProvider } from '../rooms/house';
import { useEntitledMemoryRoomWalk } from '../house/useEntitledMemoryRoomWalk';
import { useMemoryRoomView } from '../house/useMemoryRoomView';
import {
  useMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import {
  doorForItem,
  relationCounts,
  roomAvailability,
  SIMILAR_MODE_LABEL,
  SIMILAR_MODES,
  type SimilarMode,
} from '@/surfaces/learning/learn/similar/similarKinship';
import {
  isSimilarDialogRelation,
  SIMILAR_DIALOG_RELATIONS,
  useSimilarDialogNeighbours,
} from '@/surfaces/learning/learn/similar/useSimilarDialogNeighbours';
import {
  PROGRESS_LABEL,
  progressOf,
  ProgressGlyph,
  RELATION_ICON,
  SimilarNotice as Notice,
} from '@/surfaces/learning/learn/similar/similarParts';
import { SimilarOverview, type SimilarSide } from './SimilarOverview';
import { familyMemberFor, familyNeighbours, similarRailGroups } from './similarRail';
import { SimilarApproachSplit } from './SimilarApproachSplit';

import type { CodeSplitControl } from '../house/CodeSplit';

const CodeSplit = lazy(() =>
  import('../house/CodeSplit').then((m) => ({
    default: m.CodeSplit,
  })),
);
const RoomCompare = lazy(() =>
  import('../house/RoomCompare').then((m) => ({
    default: m.RoomCompare,
  })),
);

const MODE_ICON: Readonly<Record<SimilarMode, LucideIcon>> = {
  overview: LayoutPanelLeft,
  approach: BookOpenText,
  code: Code2,
  rooms: Columns2,
};

function RoomSplit({
  left,
  right,
  onSwap,
  onClear,
}: Readonly<{
  left: MemoryRoomDoor;
  right: MemoryRoomDoor;
  onSwap: () => void;
  onClear: () => void;
}>) {
  const primary = useMemoryRoomView(left, null);
  const secondary = useMemoryRoomView(right, null);
  return (
    <MemoryRoomSceneProvider spec={primary.scene}>
      <RoomCompare left={primary} right={secondary} onSwap={onSwap} onClear={onClear} />
    </MemoryRoomSceneProvider>
  );
}

function ModeFallback() {
  return (
    <p className="psim-loading" role="status">
      Loading the comparison…
    </p>
  );
}

export function ProblemSimilarDialog({
  open,
  onClose,
  item,
}: Readonly<{ open: boolean; onClose: () => void; item: Item }>) {
  const titleId = useId();
  const tabsId = useId();
  const listRef = useRef<HTMLOListElement>(null);
  const codeControl = useRef<CodeSplitControl | null>(null);
  const { catalog, loading: catalogLoading } = useCatalog();
  const generatedNeighbours = useSimilarDialogNeighbours(item);
  const familyMember = familyMemberFor(item);
  const neighbours = useMemo<SimilarProblem[]>(
    () => (familyMember ? familyNeighbours(catalog, familyMember) : generatedNeighbours),
    [catalog, familyMember, generatedNeighbours],
  );
  const house = useMemoryRoomWalk();
  const walk = useEntitledMemoryRoomWalk();
  const verdictFor = useCatalogItemVerdict();
  const lockHold = useLockHold();
  const learningStateFor = useLearningStateResolver();
  const roomsEnabled = useFeatureFlag('memory_rooms');
  const navigation = useOptionalWorkspaceNavigation();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<SimilarRelation | null>(null);
  const [mode, setModeState] = useState<SimilarMode>('code');
  const [swapped, setSwapped] = useState(false);

  const modes = useMemo(
    () => SIMILAR_MODES.filter((candidate) => candidate !== 'rooms' || roomsEnabled),
    [roomsEnabled],
  );
  const activeMode = modes.includes(mode) ? mode : 'code';

  const setMode = useCallback((next: SimilarMode) => {
    setModeState(next);
  }, []);

  const rows = useMemo(
    () =>
      neighbours.map((neighbour) => {
        const target = catalog.getItem(neighbour.itemId);
        return {
          neighbour,
          target,
          room: roomAvailability(neighbour.itemId, walk.door, house.door),
          progress: progressOf(target ? learningStateFor(target) : undefined),
          lock: catalogLockPresentation(target, verdictFor(neighbour.itemId), lockHold),
        };
      }),
    [catalog, house.door, learningStateFor, lockHold, neighbours, verdictFor, walk.door],
  );
  const relations = useMemo(() => {
    const order = new Map(SIMILAR_DIALOG_RELATIONS.map((relation, index) => [relation, index]));
    return relationCounts(neighbours)
      .filter((entry): entry is readonly [(typeof SIMILAR_DIALOG_RELATIONS)[number], number] =>
        isSimilarDialogRelation(entry[0]),
      )
      .sort((a, b) => (order.get(a[0]) ?? 0) - (order.get(b[0]) ?? 0));
  }, [neighbours]);
  const activeFilter =
    filter && relations.some(([relation]) => relation === filter) ? filter : null;
  const groups = useMemo(() => {
    const source = activeFilter
      ? rows.filter((row) => row.neighbour.relation === activeFilter)
      : rows;
    return similarRailGroups(source, familyMember);
  }, [activeFilter, familyMember, rows]);
  const visible = useMemo(() => groups.flatMap((group) => group.rows), [groups]);

  const selectedRow = visible.find((row) => row.neighbour.itemId === selectedId) ?? visible[0];
  const selected = selectedRow?.neighbour ?? null;
  const selectedIndex = selectedRow ? visible.indexOf(selectedRow) : -1;

  useEffect(() => setSwapped(false), [selected?.itemId, activeMode]);
  useEffect(() => {
    const target = selectedRow?.target;
    if (!open || !target) return;
    prefetchProblemSourceAvailability(problemSourceLookupId(target));
  }, [open, selectedRow?.target]);
  useEffect(() => {
    if (open) return;
    setSelectedId(null);
    setFilter(null);
    setModeState('code');
  }, [open, item.id]);

  const leftDoor = useMemo(
    () => doorForItem(catalog, house.door, item.id, item.title),
    [catalog, house.door, item.id, item.title],
  );
  const leftLock = useMemo(
    () => catalogLockPresentation(item, verdictFor(item.id), lockHold),
    [item, lockHold, verdictFor],
  );
  const rightDoor = useMemo(
    () => (selected ? doorForItem(catalog, house.door, selected.itemId, selected.title) : null),
    [catalog, house.door, selected],
  );
  const leftRoom = roomAvailability(item.id, walk.door, house.door);

  const openNeighbour = useCallback(
    (itemId: string) => {
      if (!navigation) return;
      const replace = closeOverlay('similar');
      onClose();
      navigation.openProblem(itemId, replace ? { replace } : undefined);
      recordEngagement('similar_problem_opened', {
        section: 'problem',
        feature: 'similarity',
        problemId: itemId,
        contentId: item.id,
      });
    },
    [item.id, navigation, onClose],
  );

  const focusRow = (index: number) => {
    const next = visible[(index + visible.length) % visible.length];
    if (!next) return;
    setSelectedId(next.neighbour.itemId);
    listRef.current
      ?.querySelector<HTMLButtonElement>(`[data-item-id="${CSS.escape(next.neighbour.itemId)}"]`)
      ?.focus();
  };

  // On the panel, not the body: focus starts on the header's close button.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (isEditableTarget(event.target) || event.nativeEvent.isComposing) return;
    const index = Number.parseInt(event.key, 10);
    if (index >= 1 && index <= modes.length) {
      setMode(modes[index - 1]!);
      event.preventDefault();
      return;
    }
    if ((event.key === 'o' || event.key === 'O') && selected && navigation) {
      openNeighbour(selected.itemId);
      event.preventDefault();
      return;
    }
    // The code split steps its parts from anywhere in the dialog; it handles
    // the keys itself (and marks them) when focus is already inside it.
    if (
      (event.key === '[' || event.key === ']') &&
      codeControl.current?.step(event.key === ']' ? 1 : -1)
    ) {
      event.preventDefault();
      return;
    }
    const inList = event.target instanceof Element && listRef.current?.contains(event.target);
    if (!inList) return;
    if (event.key === 'ArrowDown' || event.key === 'j') {
      focusRow(selectedIndex + 1);
      event.preventDefault();
    } else if (event.key === 'ArrowUp' || event.key === 'k') {
      focusRow(selectedIndex - 1);
      event.preventDefault();
    } else if (event.key === 'Home') {
      focusRow(0);
      event.preventDefault();
    } else if (event.key === 'End') {
      focusRow(visible.length - 1);
      event.preventDefault();
    }
  };

  const onTabsKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const at = modes.indexOf(activeMode);
    const next = modes[(at + (event.key === 'ArrowRight' ? 1 : -1) + modes.length) % modes.length]!;
    setMode(next);
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-mode="${next}"]`)?.focus();
    event.preventDefault();
    event.stopPropagation();
  };

  const [a, b] = rightDoor && swapped ? [rightDoor, leftDoor] : [leftDoor, rightDoor];
  const swap = () => setSwapped((value) => !value);
  const backToOverview = () => setMode('overview');

  const leftSide: SimilarSide = {
    label: 'This problem',
    item,
    door: leftDoor,
    title: item.title,
    difficulty: item.difficulty,
    room: roomsEnabled ? leftRoom : null,
    progress: progressOf(learningStateFor(item)),
  };
  const rightSide: SimilarSide | null =
    selected && rightDoor && selectedRow
      ? {
          label: 'Similar',
          item: selectedRow.target,
          door: rightDoor,
          title: selected.title,
          difficulty: selected.difficulty ?? selectedRow.target?.difficulty,
          room: roomsEnabled ? selectedRow.room : null,
          progress: selectedRow.progress,
        }
      : null;

  let stage: ReactNode = null;
  if (!selected || !rightDoor || !rightSide || !selectedRow) {
    stage = catalogLoading ? (
      <p className="psim-loading" role="status">
        Finding similar problems…
      </p>
    ) : (
      <Notice icon={Route} title="No similar problems yet">
        <p>
          Nothing in this catalog is linked to this problem by pattern, technique or code shape.
        </p>
      </Notice>
    );
  } else if (activeMode === 'overview') {
    stage = (
      <SimilarOverview
        neighbour={selected}
        left={leftSide}
        right={rightSide}
        roomsEnabled={roomsEnabled}
        onMode={setMode}
        {...(familyMember ? { familySource: familyMember } : {})}
        {...(familyMember
          ? { familyComparison: TWO_POINTER_MEMORY_BY_ID.get(selected.itemId) }
          : {})}
      />
    );
  } else if (activeMode === 'approach') {
    const sides = [
      // The current problem can itself be a Pro preview (migration 306): its
      // approach notes are withheld like a neighbour's, not shown from the bundle.
      { item, title: item.title, locked: leftLock.locked },
      { item: selectedRow.target, title: selected.title, locked: selectedRow.lock.locked },
    ] as const;
    const [first, second] = swapped ? [sides[1], sides[0]] : sides;
    stage = (
      <div className="psim-approach-wrap">
        <SimilarApproachSplit left={first} right={second} />
        <p className="psim-approach__tools">
          <button type="button" onClick={swap}>
            Swap sides
          </button>
        </p>
      </div>
    );
  } else if (leftLock.locked) {
    stage = (
      <Notice icon={Lock} title={`${item.title} is locked`}>
        <p>
          {activeMode === 'code'
            ? 'Unlock this problem to read its solution beside a neighbour.'
            : 'Unlock this problem to walk its room beside a neighbour.'}
        </p>
        <ContentLockChip unlock={leftLock.unlock} itemKind="problem" />
      </Notice>
    );
  } else if (selectedRow.lock.locked) {
    stage = (
      <Notice icon={Lock} title={`${selected.title} is locked`}>
        <p>
          {activeMode === 'code'
            ? 'Open it to read its solution beside this one.'
            : 'Open it to walk its room beside this one.'}
        </p>
        <ContentLockChip unlock={selectedRow.lock.unlock} itemKind="problem" />
        {navigation ? (
          <button
            type="button"
            className="psim-primary"
            onClick={() => openNeighbour(selected.itemId)}
          >
            Open {selected.title} <ArrowRight aria-hidden="true" />
          </button>
        ) : null}
      </Notice>
    );
  } else if (activeMode === 'code') {
    stage = (
      <Suspense fallback={<ModeFallback />}>
        <CodeSplit
          left={a}
          right={b ?? rightDoor}
          onSwap={swap}
          onApproach={() => setMode('approach')}
          labels={swapped ? ['Similar', 'This problem'] : ['This problem', 'Similar']}
          controlRef={codeControl}
        />
      </Suspense>
    );
  } else {
    const missing = [
      leftRoom !== 'open' ? item.title : null,
      selectedRow.room !== 'open' ? selected.title : null,
    ].filter(Boolean);
    stage = missing.length ? (
      <Notice icon={Brain} title="Both problems need a room to compare">
        <p>
          {missing.join(' and ')} {missing.length === 1 ? 'has' : 'have'} no memory room you can
          open yet. Try the code split, or pick a neighbour marked with a brain.
        </p>
        <button type="button" className="psim-primary" onClick={() => setMode('code')}>
          <Code2 aria-hidden="true" /> Compare the code
        </button>
      </Notice>
    ) : b ? (
      <Suspense fallback={<ModeFallback />}>
        <RoomSplit
          key={`${a.itemId}:${b.itemId}`}
          left={a}
          right={b}
          onSwap={swap}
          onClear={backToOverview}
        />
      </Suspense>
    ) : null;
  }

  return (
    <MemoryRoomDialogShell
      open={open}
      onClose={onClose}
      variant="dialog"
      mode="modal"
      className="psim-dialog"
      scrimTestId="problem-similar-dialog"
      labelledBy={titleId}
      closeLabel="Close similar problems"
      expandLabel="Fill the window"
      collapseLabel="Return to the standard size"
      nativeFullscreen
      beforeEscape={() => codeControl.current?.escape() ?? false}
      panelProps={{ onKeyDown }}
      header={
        <div className="psim-head">
          <p className="psim-head__eyebrow">
            Similar problems
            {neighbours.length ? <span> · {neighbours.length}</span> : null}
          </p>
          <h2 id={titleId} className="psim-head__title">
            Problems like {item.title}
          </h2>
          {familyMember && navigation ? (
            <button
              type="button"
              className="psim-head__class"
              onClick={() => {
                onClose();
                navigation.enterCourseMap('pointer-memory-class');
              }}
            >
              Open the four-lesson class <ArrowRight aria-hidden="true" />
            </button>
          ) : null}
        </div>
      }
      actions={
        <div
          className="psim-modes"
          role="tablist"
          aria-label="Comparison mode"
          onKeyDown={onTabsKeyDown}
        >
          {modes.map((candidate, index) => {
            const Icon = MODE_ICON[candidate];
            const on = candidate === activeMode;
            return (
              <button
                key={candidate}
                type="button"
                role="tab"
                id={`${tabsId}-${candidate}`}
                data-mode={candidate}
                aria-selected={on}
                aria-controls={`${tabsId}-panel`}
                aria-keyshortcuts={String(index + 1)}
                tabIndex={on ? 0 : -1}
                title={`${SIMILAR_MODE_LABEL[candidate]} (${index + 1})`}
                onClick={() => setMode(candidate)}
              >
                <Icon aria-hidden="true" />
                <span>{SIMILAR_MODE_LABEL[candidate]}</span>
              </button>
            );
          })}
        </div>
      }
    >
      <div className="psim">
        <nav className="psim-rail" aria-label="Similar problems">
          {relations.length > 1 ? (
            <div className="psim-filter" role="group" aria-label="Show">
              <button
                type="button"
                aria-pressed={activeFilter === null}
                onClick={() => setFilter(null)}
              >
                All <span>{neighbours.length}</span>
              </button>
              {relations.map(([relation, count], index) => {
                const Icon = RELATION_ICON[relation];
                const label = rows.find((row) => row.neighbour.relation === relation)?.neighbour
                  .relationLabel;
                return (
                  <Fragment key={relation}>
                    {index > 0 ? <span className="psim-filter__split" aria-hidden="true" /> : null}
                    <button
                      type="button"
                      aria-pressed={activeFilter === relation}
                      title={label}
                      onClick={() => setFilter(activeFilter === relation ? null : relation)}
                    >
                      <Icon aria-hidden="true" />
                      <span className="sr-only">{label}</span>
                      <span>{count}</span>
                    </button>
                  </Fragment>
                );
              })}
            </div>
          ) : null}
          <ol ref={listRef} className="psim-rail__list">
            {groups.map((group) => (
              <li key={group.key} className="psim-rail__group">
                {groups.length > 1 ? <p className="psim-rail__group-label">{group.label}</p> : null}
                <ol className="psim-rail__group-list">
                  {group.rows.map(({ neighbour, room, lock, progress }) => {
                    const Icon = RELATION_ICON[neighbour.relation];
                    const on = neighbour.itemId === selected?.itemId;
                    const index = visible.findIndex(
                      (row) => row.neighbour.itemId === neighbour.itemId,
                    );
                    return (
                      <li key={neighbour.itemId}>
                        <button
                          type="button"
                          className="psim-row"
                          data-item-id={neighbour.itemId}
                          data-progress={progress}
                          aria-current={on ? 'true' : undefined}
                          tabIndex={on ? 0 : -1}
                          onClick={() => setSelectedId(neighbour.itemId)}
                          onDoubleClick={() => openNeighbour(neighbour.itemId)}
                        >
                          <span className="psim-row__n" aria-hidden="true">
                            {progress === 'todo' ? (
                              String(index + 1).padStart(2, '0')
                            ) : (
                              <ProgressGlyph progress={progress} />
                            )}
                          </span>
                          <span className="psim-row__body">
                            <span className="psim-row__title">
                              {neighbour.title}
                              {progress !== 'todo' ? (
                                <span className="sr-only">, {PROGRESS_LABEL[progress]}</span>
                              ) : null}
                              {lock.ariaSuffix ? (
                                <span className="sr-only">{lock.ariaSuffix}</span>
                              ) : null}
                            </span>
                            <span className="psim-row__meta">
                              <span className="psim-row__relation">
                                <Icon aria-hidden="true" />
                                {neighbour.relationLabel}
                              </span>
                              {neighbour.difficulty ? (
                                <span
                                  className="psim-row__difficulty"
                                  data-difficulty={neighbour.difficulty}
                                >
                                  {neighbour.difficulty}
                                </span>
                              ) : null}
                            </span>
                          </span>
                          <span className="psim-row__marks">
                            {lock.locked ? (
                              <span title="Locked">
                                <Lock aria-hidden="true" />
                              </span>
                            ) : roomsEnabled && room === 'open' ? (
                              <span title="Has a memory room">
                                <Brain aria-hidden="true" />
                                <span className="sr-only">, has a memory room</span>
                              </span>
                            ) : null}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </li>
            ))}
          </ol>
          <p className="psim-rail__keys" aria-hidden="true">
            <kbd>↑</kbd>
            <kbd>↓</kbd> pick · <kbd>1</kbd>–<kbd>{modes.length}</kbd> mode · <kbd>O</kbd> open
          </p>
        </nav>

        <section
          className="psim-stage"
          id={`${tabsId}-panel`}
          role="tabpanel"
          aria-labelledby={`${tabsId}-${activeMode}`}
          data-mode={activeMode}
        >
          {selected ? (
            <header className="psim-stage__bar">
              <p className="psim-stage__pair">
                <span>{a.title}</span>
                <span className="psim-stage__vs" aria-hidden="true">
                  ⇄
                </span>
                <span className="sr-only"> compared with </span>
                <span>{b?.title}</span>
              </p>
              {navigation ? (
                <button
                  type="button"
                  className={cn('psim-primary', 'psim-stage__open')}
                  aria-keyshortcuts="O"
                  onClick={() => openNeighbour(selected.itemId)}
                >
                  Open {selected.title} <ArrowRight aria-hidden="true" />
                </button>
              ) : null}
            </header>
          ) : null}
          <div className="psim-stage__body" key={`${activeMode}:${selected?.itemId ?? ''}`}>
            {stage}
          </div>
        </section>
      </div>
    </MemoryRoomDialogShell>
  );
}
