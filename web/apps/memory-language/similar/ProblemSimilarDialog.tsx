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
  type ReactNode,
} from 'react';
import { ArrowRightIcon, BrainIcon, Code2Icon, LockIcon, RouteIcon } from 'lucide-react';
import {
  type Item,
  type SimilarProblem,
  type SimilarRelation,
  TWO_POINTER_MEMORY_BY_ID,
  useCatalog,
} from '@/shell/memoryLanguageContentSeam';
import { recordEngagement } from '@/lib/analytics/engagement';
import { closeOverlay } from '@/lib/navigation/overlayRoute';
import {
  prefetchProblemSourceAvailability,
  problemSourceLookupId,
} from '@/lib/run/problemSourceAvailability';
import { cn } from '@/lib/utils/cn';
import {
  useLearningStateResolver,
  useOptionalWorkspaceNavigation,
} from '@/shell/memoryLanguageHostSeam';
import { useFeatureFlag } from '@/platform/config/useSiteConfigFeatures';
import {
  catalogLockPresentation,
  ContentLockChip,
  doorForItem,
  PROGRESS_LABEL,
  progressOf,
  RELATION_ICON,
  roomAvailability,
  SIMILAR_MODE_LABEL,
  SIMILAR_MODES,
  type SimilarMode,
  SimilarNotice as Notice,
  useCatalogItemVerdict,
  useLockHold,
  useSimilarDialogNeighbours,
} from '@/shell/memoryLanguageAccessSeam';
import {
  MemoryRoomDialogShell,
  type MemoryRoomDoor,
  useMemoryRoomWalk,
} from '@/shell/memoryLanguageRoomSeam';
import { MemoryRoomSceneProvider } from '../rooms/house';
import { useEntitledMemoryRoomWalkFrom } from '../house/useEntitledMemoryRoomWalk';
import { useMemoryRoomView } from '../house/useMemoryRoomView';
import {
  createSimilarDialogKeyHandler,
  MODE_ICON,
  MODE_SHORT_LABEL,
  ModeFallback,
  PROGRESS_ICON,
  RELATION_SHORT_LABEL,
  SEARCH_THRESHOLD,
} from './similarDialogParts';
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

const loadCodeSplit = () => import('../house/CodeSplit').then((m) => ({ default: m.CodeSplit }));
const loadRoomCompare = () =>
  import('../house/RoomCompare').then((m) => ({ default: m.RoomCompare }));

// Kick off CodeSplit immediately when the dialog module evaluates (code is the
// default tab), avoiding a serial dialog → CodeSplit chunk waterfall on open.
const CodeSplit = lazy(loadCodeSplit);
const RoomCompare = lazy(loadRoomCompare);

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
  const [progressFilter, setProgressFilter] = useState('all');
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
    [
      catalog,
      familyMember,
      house.door,
      learningStateFor,
      lockHold,
      neighbours,
      verdictFor,
      walk.door,
    ],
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

  const groups = useMemo(() => {
    const candidates = rows.filter((row) => {
      if (progressFilter === 'open') return !row.lock.locked;
      return progressFilter === 'all' || row.progress === progressFilter;
    });
    return filterAndGroupRail(candidates, activeFilter, trimmedSearch, familyMember);
  }, [activeFilter, familyMember, progressFilter, rows, trimmedSearch]);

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
  const selectedRow = visible.find((row) => row.neighbour.itemId === selectedId) ?? visible[0];
  const selected = selectedRow?.neighbour ?? null;
  const selectedIndex = selectedRow ? visible.indexOf(selectedRow) : -1;

  useEffect(() => setSwapped(false), [selected?.itemId]);
  useEffect(() => {
    const target = selectedRow?.target;
    if (!open || !target) return;
    prefetchProblemSourceAvailability(problemSourceLookupId(target));
  }, [open, selectedRow?.target]);
  const prevItemIdRef = useRef(item.id);
  useEffect(() => {
    const itemChanged = prevItemIdRef.current !== item.id;
    prevItemIdRef.current = item.id;
    if (open && !itemChanged) return;
    setSelectedId(null); setFilter(null); setProgressFilter('all');
    setSearch(''); setModeState('code'); setSwapped(false);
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

  const { onKeyDown } = createSimilarDialogKeyHandler({
    modes,
    showSearch,
    searchInputRef,
    codeControl,
    listRef,
    visibleIds: visible.map((row) => row.neighbour.itemId),
    selectedId: selected?.itemId ?? null,
    selectedIndex,
    canOpenSelected: Boolean(navigation),
    onSetMode: setModeState,
    onSelectId: setSelectedId,
    onOpenSelected: openNeighbour,
  });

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
    ) : rows.length ? (
      <Notice icon={RouteIcon} title="No matching comparisons">
        <p>Clear the filters to compare another problem.</p>
      </Notice>
    ) : (
      <Notice icon={RouteIcon} title="No similar problems yet">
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
      <Notice icon={LockIcon} title={`${item.title} is locked`}>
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
      <Notice icon={LockIcon} title={`${selected.title} is locked`}>
        <p>
          {activeMode === 'code'
            ? 'Open it to read its solution beside this one.'
            : 'Open it to walk its room beside this one.'}
        </p>
        <ContentLockChip unlock={selectedRow.lock.unlock} itemKind="problem" />
        {navigation ? (
          <button
            tabIndex={0}
            type="button"
            className="psim-primary"
            onClick={() => openNeighbour(selected.itemId)}
          >
            Open {selected.title} <ArrowRightIcon aria-hidden="true" />
          </button>
        ) : null}
      </Notice>
    );
  } else if (activeMode === 'code') {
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
      <Notice icon={BrainIcon} title="Both problems need a room to compare">
        <p>
          {missing.join(' and ')} {missing.length === 1 ? 'has' : 'have'} no memory room you can
          open yet. Try the code split, or pick a neighbour marked with a brain.
        </p>
        <button
          tabIndex={0}
          type="button"
          className="psim-primary"
          onClick={() => setModeState('code')}
        >
          <Code2Icon aria-hidden="true" /> Compare the code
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
                tabIndex={0}
                type="button"
                className="psim-head__class"
                onClick={() => {
                  onClose();
                  navigation.enterCourseMap('pointer-memory-class');
                }}
              >
                Open the four-lesson class <ArrowRightIcon aria-hidden="true" />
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
          progressFilter={progressFilter}
          onProgressFilterChange={setProgressFilter}
          onReset={() => {
            setSearch('');
            setFilter(null);
            setProgressFilter('all');
          }}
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
                  tabIndex={0}
                  type="button"
                  className={cn('psim-primary', 'psim-stage__open')}
                  aria-keyshortcuts="O"
                  onClick={() => openNeighbour(selected.itemId)}
                >
                  Open {selected.title} <ArrowRightIcon aria-hidden="true" />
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
