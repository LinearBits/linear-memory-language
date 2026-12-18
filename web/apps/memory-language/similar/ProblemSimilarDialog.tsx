import '../house/memory-rooms-page.css';
import './problem-similar.css';

import {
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
  CircleCheck,
  CircleDashed,
  Code2,
  Columns2,
  LayoutPanelLeft,
  Lock,
  Route,
  type LucideIcon,
} from 'lucide-react';
import { useCatalog } from '@/content/catalogLive';
import type { Item } from '@/content/types';
import type { SimilarProblem, SimilarRelation } from '@/content/similarProblems';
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
import { useEntitledMemoryRoomWalkFrom } from '../house/useEntitledMemoryRoomWalk';
import { useMemoryRoomView } from '../house/useMemoryRoomView';
import {
  useMemoryRoomWalk,
  type MemoryRoomDoor,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import {
  doorForItem,
  roomAvailability,
  SIMILAR_MODE_LABEL,
  SIMILAR_MODES,
  type SimilarMode,
} from '@/surfaces/learning/learn/similar/similarKinship';
import { useSimilarDialogNeighbours } from '@/surfaces/learning/learn/similar/useSimilarDialogNeighbours';
import {
  PROGRESS_LABEL,
  progressOf,
  RELATION_ICON,
  SimilarNotice as Notice,
  type SimilarProgress,
} from '@/surfaces/learning/learn/similar/similarParts';
import { SimilarOverview, type SimilarSide } from './SimilarOverview';
import {
  familyCodeShare,
  familyMemberFor,
  familyNeighbours,
  filterAndGroupRail,
  mapRailGroups,
  railRelationCounts,
} from './similarRail';
import { SimilarApproachSplit } from './SimilarApproachSplit';
import { SimilarModeTabs, type ModeTabItem } from './SimilarModeTabs';
import {
  SimilarProblemRail,
  type RailFilterEntry,
  type SimilarRailGroupData,
  type SimilarRailRowData,
} from './SimilarProblemRail';
import type { CodeSplitControl } from '../house/CodeSplit';

const loadCodeSplit = () =>
  import('../house/CodeSplit').then((m) => ({ default: m.CodeSplit }));
const loadRoomCompare = () =>
  import('../house/RoomCompare').then((m) => ({ default: m.RoomCompare }));

// Kick off CodeSplit immediately when the dialog module evaluates (code is the
// default tab), avoiding a serial dialog → CodeSplit chunk waterfall on open.
const CodeSplit = lazy(loadCodeSplit);
const RoomCompare = lazy(loadRoomCompare);

const MODE_ICON: Readonly<Record<SimilarMode, LucideIcon>> = {
  overview: LayoutPanelLeft,
  approach: BookOpenText,
  code: Code2,
  rooms: Columns2,
};

const MODE_SHORT_LABEL: Readonly<Record<SimilarMode, string>> = {
  overview: 'Overview',
  approach: 'Approach',
  code: 'Code',
  rooms: 'Rooms',
};

const RELATION_SHORT_LABEL: Readonly<Record<SimilarRelation, string>> = {
  echo: 'Code',
  technique: 'Tech',
  pattern: 'Pattern',
  family: 'Family',
  curriculum: 'Path',
};

const PROGRESS_ICON: Readonly<Record<SimilarProgress, LucideIcon | null>> = {
  solved: CircleCheck,
  attempted: CircleDashed,
  todo: null,
};

const SEARCH_THRESHOLD = 6;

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
  const searchInputRef = useRef<HTMLInputElement>(null);
  const codeControl = useRef<CodeSplitControl | null>(null);
  const { catalog, loading: catalogLoading } = useCatalog();
  const generatedNeighbours = useSimilarDialogNeighbours(item);
  const familyMember = familyMemberFor(item);
  const neighbours = useMemo<SimilarProblem[]>(
    () => (familyMember ? familyNeighbours(catalog, familyMember) : generatedNeighbours),
    [catalog, familyMember, generatedNeighbours],
  );
  const verdictFor = useCatalogItemVerdict();
  const lockHold = useLockHold();
  const learningStateFor = useLearningStateResolver();
  const roomsEnabled = useFeatureFlag('memory_rooms');
  const navigation = useOptionalWorkspaceNavigation();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<SimilarRelation | null>(null);
  const [search, setSearch] = useState('');
  const [mode, setModeState] = useState<SimilarMode>('code');
  const [swapped, setSwapped] = useState(false);
  const [wantRoomPreviews, setWantRoomPreviews] = useState(false);

  // Lifted CodeSplit preferences survive neighbour and mode switches.
  const [preferredLang, setPreferredLang] = useState<string | undefined>(undefined);
  const [showLineNumbers, setShowLineNumbers] = useState(false);
  const [linkedScroll, setLinkedScroll] = useState(true);

  const modes = useMemo(
    () => SIMILAR_MODES.filter((candidate) => candidate !== 'rooms' || roomsEnabled),
    [roomsEnabled],
  );
  const activeMode = modes.includes(mode) ? mode : 'code';

  // Skip loading the depth-room authoring/summary modules while the dialog is
  // on Code/Approach split; warm them when Overview or Room split is needed.
  const house = useMemoryRoomWalk({
    loadPreviews:
      roomsEnabled && (wantRoomPreviews || activeMode === 'rooms' || activeMode === 'overview'),
  });
  const walk = useEntitledMemoryRoomWalkFrom(house);

  // Warm the default CodeSplit chunk as soon as the dialog opens.
  useEffect(() => {
    if (open) void loadCodeSplit();
  }, [open]);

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
          codeShare: familyMember ? familyCodeShare(familyMember.id, neighbour.itemId) : undefined,
        };
      }),
    [catalog, familyMember, house.door, learningStateFor, lockHold, neighbours, verdictFor, walk.door],
  );

  const relations = useMemo<RailFilterEntry[]>(
    () =>
      railRelationCounts(rows).map(({ relation, count, label }) => ({
        relation,
        count,
        label,
        shortLabel: RELATION_SHORT_LABEL[relation],
        icon: RELATION_ICON[relation],
      })),
    [rows],
  );

  const activeFilter =
    filter && relations.some((entry) => entry.relation === filter) ? filter : null;
  const trimmedSearch = search.trim().toLowerCase();
  const showSearch = neighbours.length >= SEARCH_THRESHOLD;

  const groups = useMemo(
    () => filterAndGroupRail(rows, activeFilter, trimmedSearch, familyMember),
    [activeFilter, familyMember, rows, trimmedSearch],
  );

  const railGroups = useMemo<SimilarRailGroupData[]>(
    () =>
      mapRailGroups(groups, (entry, relationLabel): SimilarRailRowData => ({
        itemId: entry.neighbour.itemId,
        title: entry.neighbour.title,
        difficulty: entry.neighbour.difficulty,
        relation: entry.neighbour.relation,
        relationLabel,
        relationIcon: RELATION_ICON[entry.neighbour.relation],
        progress: entry.progress,
        progressLabel: PROGRESS_LABEL[entry.progress],
        progressGlyph: PROGRESS_ICON[entry.progress],
        locked: entry.lock.locked,
        lockAriaSuffix: entry.lock.ariaSuffix ?? '',
        roomOpen: entry.room === 'open',
        codeShare: entry.codeShare,
      })),
    [groups],
  );

  const visible = useMemo(() => groups.flatMap((group) => group.rows), [groups]);
  const selectedRow =
    visible.find((row) => row.neighbour.itemId === selectedId) ??
    (!trimmedSearch ? visible[0] : visible[0] ?? rows[0]);
  const selected = selectedRow?.neighbour ?? null;
  const selectedIndex = selectedRow ? visible.indexOf(selectedRow) : -1;

  useEffect(() => setSwapped(false), [selected?.itemId]);
  useEffect(() => {
    const target = selectedRow?.target;
    if (!open || !target) return;
    prefetchProblemSourceAvailability(problemSourceLookupId(target));
  }, [open, selectedRow?.target]);
  useEffect(() => {
    if (open) return;
    setSelectedId(null);
    setFilter(null);
    setSearch('');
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
    if (!visible.length) return;
    const next = visible[(index + visible.length) % visible.length];
    if (!next) return;
    setSelectedId(next.neighbour.itemId);
    listRef.current
      ?.querySelector<HTMLButtonElement>(`[data-item-id="${CSS.escape(next.neighbour.itemId)}"]`)
      ?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (isEditableTarget(event.target) || event.nativeEvent.isComposing) return;
    if (event.key === '/' && showSearch) {
      searchInputRef.current?.focus();
      event.preventDefault();
      return;
    }
    const index = Number.parseInt(event.key, 10);
    if (index >= 1 && index <= modes.length) {
      setModeState(modes[index - 1]!);
      event.preventDefault();
      return;
    }
    if ((event.key === 'o' || event.key === 'O') && selected && navigation) {
      openNeighbour(selected.itemId);
      event.preventDefault();
      return;
    }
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
    setModeState(next);
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-mode="${next}"]`)?.focus();
    event.preventDefault();
    event.stopPropagation();
  };

  const [a, b] = rightDoor && swapped ? [rightDoor, leftDoor] : [leftDoor, rightDoor];
  const swap = useCallback(() => setSwapped((value) => !value), []);
  const backToOverview = useCallback(() => setModeState('overview'), []);
  const toggleLineNumbers = useCallback(() => setShowLineNumbers((v) => !v), []);
  const toggleLinked = useCallback(() => setLinkedScroll((v) => !v), []);

  const beforeEscape = useCallback(() => {
    if (codeControl.current?.escape()) return true;
    if (search) {
      setSearch('');
      return true;
    }
    return false;
  }, [search]);

  let stage: ReactNode = null;
  let stageKey: string = activeMode;

  if (!selected || !rightDoor || !selectedRow) {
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
    const leftSide: SimilarSide = {
      label: 'This problem',
      item,
      door: leftDoor,
      title: item.title,
      difficulty: item.difficulty,
      room: roomsEnabled ? leftRoom : null,
      progress: progressOf(learningStateFor(item)),
    };
    const rightSide: SimilarSide = {
      label: 'Similar',
      item: selectedRow.target,
      door: rightDoor,
      title: selected.title,
      difficulty: selected.difficulty ?? selectedRow.target?.difficulty,
      room: roomsEnabled ? selectedRow.room : null,
      progress: selectedRow.progress,
    };
    const [firstSide, secondSide] = swapped ? [rightSide, leftSide] : [leftSide, rightSide];
    stage = (
      <SimilarOverview
        neighbour={selected}
        left={firstSide}
        right={secondSide}
        roomsEnabled={roomsEnabled}
        onMode={setModeState}
        {...(familyMember ? { familySource: familyMember } : {})}
        {...(familyMember
          ? { familyComparison: TWO_POINTER_MEMORY_BY_ID.get(selected.itemId) }
          : {})}
      />
    );
  } else if (activeMode === 'approach') {
    stage = (
      <SimilarApproachSplit
        left={{ item, title: item.title, locked: leftLock.locked }}
        right={{ item: selectedRow.target, title: selected.title, locked: selectedRow.lock.locked }}
        swapped={swapped}
        onSwap={swap}
      />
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
    // Keep CodeSplit mounted across neighbour switches so the left pane,
    // Shiki tokens, and scroll/geometry engine stay warm.
    stageKey = 'code';
    stage = (
      <Suspense fallback={<ModeFallback />}>
        <CodeSplit
          left={a}
          right={b ?? rightDoor}
          onSwap={swap}
          onApproach={() => setModeState('approach')}
          labels={swapped ? ['Similar', 'This problem'] : ['This problem', 'Similar']}
          controlRef={codeControl}
          preferredLang={preferredLang}
          onPreferredLangChange={setPreferredLang}
          showLineNumbers={showLineNumbers}
          onToggleLineNumbers={toggleLineNumbers}
          linked={linkedScroll}
          onToggleLinked={toggleLinked}
        />
      </Suspense>
    );
  } else {
    stageKey = `rooms:${a.itemId}:${b?.itemId ?? ''}`;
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
        <button type="button" className="psim-primary" onClick={() => setModeState('code')}>
          <Code2 aria-hidden="true" /> Compare the code
        </button>
      </Notice>
    ) : b ? (
      <Suspense fallback={<ModeFallback />}>
        <RoomSplit left={a} right={b} onSwap={swap} onClear={backToOverview} />
      </Suspense>
    ) : null;
  }

  const SelectedRelationIcon = selected ? RELATION_ICON[selected.relation] : null;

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
      beforeEscape={beforeEscape}
      panelProps={{ onKeyDown }}
      header={
        <div className="psim-head">
          <h2 id={titleId} className="psim-head__title">
            Problems like {item.title}
          </h2>
          <div className="psim-head__meta">
            {neighbours.length ? (
              <span className="psim-head__count">{neighbours.length} similar</span>
            ) : null}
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
        </div>
      }
      actions={
        <SimilarModeTabs
          tabsId={tabsId}
          modes={modes.map<ModeTabItem<SimilarMode>>((candidate) => ({
            mode: candidate,
            label: SIMILAR_MODE_LABEL[candidate],
            shortLabel: MODE_SHORT_LABEL[candidate],
            icon: MODE_ICON[candidate],
          }))}
          activeMode={activeMode}
          disabled={!selected && !catalogLoading}
          onSelect={(next) => {
            if (next === 'rooms' || next === 'overview') setWantRoomPreviews(true);
            setModeState(next);
          }}
          onWarm={(candidate) => {
            if (candidate === 'rooms' || candidate === 'overview') {
              setWantRoomPreviews(true);
              if (candidate === 'rooms') void loadRoomCompare();
            }
          }}
          onKeyDown={onTabsKeyDown}
        />
      }
    >
      <div className="psim">
        <SimilarProblemRail
          listRef={listRef}
          searchInputRef={searchInputRef}
          totalCount={neighbours.length}
          showSearch={showSearch}
          search={search}
          onSearchChange={setSearch}
          filters={relations}
          activeFilter={activeFilter}
          onFilterChange={(next) => setFilter(next as SimilarRelation | null)}
          groups={railGroups}
          selectedId={selected?.itemId ?? null}
          roomsEnabled={roomsEnabled}
          modesCount={modes.length}
          onSelect={setSelectedId}
          onOpen={openNeighbour}
        />

        <section
          className="psim-stage"
          id={`${tabsId}-panel`}
          role="tabpanel"
          aria-labelledby={`${tabsId}-${activeMode}`}
          data-mode={activeMode}
        >
          {selected ? (
            <header className="psim-stage__bar">
              <div className="psim-stage__identity">
                <p className="psim-stage__pair">
                  <span>{a.title}</span>
                  <span className="psim-stage__vs" aria-hidden="true">
                    ⇄
                  </span>
                  <span className="sr-only"> compared with </span>
                  <span>{b?.title}</span>
                </p>
                {SelectedRelationIcon ? (
                  <span className="psim-stage__badge">
                    <SelectedRelationIcon aria-hidden="true" />
                    {selected.relationLabel}
                  </span>
                ) : null}
              </div>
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
          <div className="psim-stage__body" key={stageKey}>
            {stage}
          </div>
        </section>
      </div>
    </MemoryRoomDialogShell>
  );
}
