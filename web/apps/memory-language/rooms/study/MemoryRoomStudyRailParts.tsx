import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  BadgeCheckIcon,
  BrainCircuitIcon,
  CalendarDaysIcon,
  ChevronDownIcon,
  CircleAlertIcon,
  Code2Icon,
  FootprintsIcon,
  GitCompareIcon,
  ImageIcon as ImageIcon,
  LayersIcon,
  LightbulbIcon,
  MapIcon as MapIcon,
  ScrollTextIcon,
  StickyNoteIcon,
  UsersIcon,
  XIcon,
  type LucideIcon,
} from 'lucide-react';
import {
  PRO_LOCK_HOST,
  PRO_LOCK_SR_SUFFIX,
  ProLockBadge,
} from '@linearbits/design/components/ProLockBadge';
import { rovingKeyDown } from '@/lib/utils/rovingFocus';
import { useFocusTrap } from '@/lib/utils/useFocusTrap';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import { memoryRoomPlateClaim } from '../decoder/plateClaim';
import { plateFileName, platePassportRows } from '../decoder/platePassport';
import type {
  MemoryRoomStudyRailState,
  MemoryRoomStudyRailTab,
} from './MemoryRoomStudyRailContext';

const RAIL_TAB_ICONS: Readonly<Record<string, LucideIcon>> = {
  solution: Code2Icon,
  cast: UsersIcon,
  clues: LightbulbIcon,
  recall: BrainCircuitIcon,
  notes: StickyNoteIcon,
  about: ImageIcon,
  similar: LayersIcon,
  map: MapIcon,
  pairs: GitCompareIcon,
  plan: CalendarDaysIcon,
  record: ScrollTextIcon,
};

function railTabIcon(tab: MemoryRoomStudyRailTab): ReactNode {
  if (tab.icon) return tab.icon;
  const Icon = RAIL_TAB_ICONS[tab.id];
  return Icon ? <Icon aria-hidden="true" /> : null;
}

export function MemoryRoomStudyRailSheet({
  id,
  label,
  onClose,
  children,
}: Readonly<{
  id?: string;
  label: string;
  onClose: () => void;
  children: ReactNode;
}>) {
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(true, panelRef, {
    onEscape: onClose,
    initialFocusSelector: '.mroom-rail-sheet__close',
  });
  return (
    <div
      ref={panelRef}
      id={id}
      className="mroom-rail-sheet"
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <header className="mroom-rail-sheet__chrome">
        <button tabIndex={0} type="button" className="mroom-rail-sheet__close" onClick={onClose}>
          <XIcon aria-hidden="true" />
          Close
        </button>
      </header>
      <div className="mroom-rail-sheet__body">{children}</div>
    </div>
  );
}

export type MemoryRoomStudyRailConfig = Readonly<{
  extraTabs?: readonly MemoryRoomStudyRailTab[] | undefined;
  /** Prepended before the room's own tabs — the page puts Code here. */
  leadingTabs?: readonly MemoryRoomStudyRailTab[] | undefined;
  /** Room tabs to drop from the list — the page omits Cast when it lives under Code. */
  omitTabIds?: readonly string[] | undefined;
  /**
   * Tabs the host surfaces elsewhere. Still selectable and still fill the
   * inspector; they just do not sit in the tablist.
   */
  dockedTabIds?: readonly string[] | undefined;
  /**
   * Tabs the rail keeps in its own dock (Code on the page). Still selectable
   * and still fill the inspector; they do not sit in the host tablist.
   */
  railDockTabIds?: readonly string[] | undefined;
  defaultTab?: string | undefined;
  /** When set, the host owns the selected tab (page comparison chrome). */
  tab?: string | undefined;
  onTabChange?: ((id: string) => void) | undefined;
}>;

const NO_RAIL_TABS: readonly MemoryRoomStudyRailTab[] = [];
const NO_TAB_IDS: readonly string[] = [];

export function useMemoryRoomStudyRailModel(
  ownTabs: readonly MemoryRoomStudyRailTab[],
  {
    extraTabs = NO_RAIL_TABS,
    leadingTabs = NO_RAIL_TABS,
    omitTabIds = NO_TAB_IDS,
    dockedTabIds = NO_TAB_IDS,
    railDockTabIds = NO_TAB_IDS,
    defaultTab,
    tab: tabProp,
    onTabChange,
  }: MemoryRoomStudyRailConfig = {},
): MemoryRoomStudyRailState {
  const { spec, mode, domId } = useMemoryRoomScene();
  const omitted = useMemo(() => new Set(omitTabIds), [omitTabIds]);
  const dockedIds = useMemo(() => new Set(dockedTabIds), [dockedTabIds]);
  const railDockIds = useMemo(() => new Set(railDockTabIds), [railDockTabIds]);
  const extraIds = useMemo(() => new Set(extraTabs.map((candidate) => candidate.id)), [extraTabs]);
  const tabs = useMemo(
    () => [
      ...leadingTabs,
      ...ownTabs.filter((candidate) => !omitted.has(candidate.id)),
      ...extraTabs,
    ],
    [extraTabs, leadingTabs, omitted, ownTabs],
  );
  const isPanel = (candidate: MemoryRoomStudyRailTab) =>
    candidate.presentation !== 'sheet' && !dockedIds.has(candidate.id);
  const isListed = (candidate: MemoryRoomStudyRailTab) =>
    isPanel(candidate) && !railDockIds.has(candidate.id);
  const roomTabs = useMemo(
    () =>
      tabs.filter(
        (candidate) =>
          !extraIds.has(candidate.id) &&
          !dockedIds.has(candidate.id) &&
          !railDockIds.has(candidate.id),
      ),
    [dockedIds, extraIds, railDockIds, tabs],
  );
  const houseTabs = useMemo(
    () =>
      tabs.filter(
        (candidate) =>
          extraIds.has(candidate.id) &&
          !dockedIds.has(candidate.id) &&
          !railDockIds.has(candidate.id),
      ),
    [dockedIds, extraIds, railDockIds, tabs],
  );
  const railDockTabs = useMemo(
    () => tabs.filter((candidate) => railDockIds.has(candidate.id)),
    [railDockIds, tabs],
  );
  const firstPanelId =
    leadingTabs.find(isPanel)?.id ??
    ownTabs.find((candidate) => isListed(candidate) && !omitted.has(candidate.id))?.id ??
    'cast';
  const [pickedTab, setPickedTab] = useState<string | null>(defaultTab ?? null);
  const tab = tabProp ?? pickedTab ?? firstPanelId;
  const current = tabs.find((candidate) => candidate.id === tab) ?? tabs[0];
  const [panelTabId, setPanelTabId] = useState(() => {
    const start = tabProp ?? defaultTab;
    if (start && tabs.some((candidate) => candidate.id === start && isPanel(candidate))) {
      return start;
    }
    return tabs.find(isPanel)?.id ?? firstPanelId;
  });
  const panelTab =
    tabs.find((candidate) => candidate.id === panelTabId && isPanel(candidate)) ??
    tabs.find(isPanel) ??
    current;
  const sheetOpen = current?.presentation === 'sheet';
  const onTabChangeRef = useRef(onTabChange);
  onTabChangeRef.current = onTabChange;

  const selectTab = useCallback(
    (id: string) => {
      const next = tabs.find((candidate) => candidate.id === id);
      if (next && next.presentation !== 'sheet' && !dockedIds.has(id)) {
        setPanelTabId(id);
      }
      if (tabProp === undefined) setPickedTab(id);
      onTabChangeRef.current?.(id);
    },
    [dockedIds, tabProp, tabs],
  );

  const selectTabRef = useRef(selectTab);
  selectTabRef.current = selectTab;
  useEffect(() => {
    if (mode === 'recall') selectTabRef.current('recall');
  }, [mode]);

  const sheetId = spec ? domId('panel', 'sheet') : '';
  const panelId = spec ? domId('panel', 'rail') : '';
  const activePanel = sheetOpen ? (panelTab ?? current) : current;
  const closeSheet = useCallback(() => {
    if (activePanel) selectTab(activePanel.id);
  }, [activePanel, selectTab]);

  const activePanelId = activePanel?.id ?? firstPanelId;

  return useMemo(
    () => ({
      spec,
      tabs,
      roomTabs,
      houseTabs,
      extraIds,
      dockedIds,
      railDockIds,
      railDockTabs,
      current,
      panelTab,
      sheetOpen,
      tab,
      mode,
      selectTab,
      closeSheet,
      panelId,
      sheetId,
      activePanelId,
      domId,
    }),
    [
      spec,
      tabs,
      roomTabs,
      houseTabs,
      extraIds,
      dockedIds,
      railDockIds,
      railDockTabs,
      current,
      panelTab,
      sheetOpen,
      tab,
      mode,
      selectTab,
      closeSheet,
      panelId,
      sheetId,
      activePanelId,
      domId,
    ],
  );
}

export function MemoryRoomStudyRailTabList({
  state,
  notesLocked,
  onNotesLocked,
  cluster = 'listed',
  label = 'Room',
}: Readonly<{
  state: MemoryRoomStudyRailState;
  notesLocked: boolean;
  onNotesLocked: () => void;
  cluster?: 'listed' | 'dock';
  label?: string;
}>) {
  const {
    roomTabs,
    houseTabs,
    extraIds,
    dockedIds,
    railDockIds,
    railDockTabs,
    current,
    panelTab,
    sheetOpen,
    panelId,
    sheetId,
    selectTab,
    closeSheet,
    domId,
  } = state;
  if (!current) return null;
  const dockedAway = dockedIds.has(current.id) || railDockIds.has(current.id);
  const listedSelectedId = dockedAway ? null : current.id;
  const listedFocusId = listedSelectedId ?? panelTab?.id ?? roomTabs[0]?.id ?? houseTabs[0]?.id;
  const dockSelectedId = railDockIds.has(current.id) ? current.id : null;
  const selectedId = cluster === 'dock' ? dockSelectedId : listedSelectedId;
  const focusTabId = cluster === 'dock' ? (dockSelectedId ?? railDockTabs[0]?.id) : listedFocusId;
  if (cluster === 'dock' && !railDockTabs.length) return null;

  const renderTab = (candidate: MemoryRoomStudyRailTab) => {
    const icon = railTabIcon(candidate);
    const mark = extraIds.has(candidate.id) ? 'house' : 'room';
    const locked = candidate.id === 'notes' && notesLocked;
    return (
      <button
        key={candidate.id}
        type="button"
        role="tab"
        id={domId('panel', `${candidate.id}-tab`)}
        aria-label={locked ? `${candidate.label}${PRO_LOCK_SR_SUFFIX}` : candidate.label}
        title={candidate.label}
        className={locked ? PRO_LOCK_HOST : undefined}
        data-cluster={mark}
        aria-selected={candidate.id === selectedId}
        aria-controls={
          candidate.presentation === 'sheet'
            ? candidate.id === current.id
              ? sheetId
              : undefined
            : panelId
        }
        tabIndex={candidate.id === focusTabId ? 0 : -1}
        onClick={() => {
          if (locked) {
            onNotesLocked();
            return;
          }
          if (sheetOpen && candidate.id === current.id) closeSheet();
          else selectTab(candidate.id);
        }}
      >
        {icon}
        <span>{candidate.label}</span>
        {locked ? <ProLockBadge /> : null}
      </button>
    );
  };

  return (
    <div
      className="mroom-rail__tabs"
      role="tablist"
      aria-label={label}
      onKeyDown={(event) => rovingKeyDown(event, '[role="tab"]', { orientation: 'horizontal' })}
    >
      {cluster === 'dock' ? (
        <div className="mroom-rail__cluster">{railDockTabs.map(renderTab)}</div>
      ) : (
        <>
          <div className="mroom-rail__cluster">{roomTabs.map(renderTab)}</div>
          {houseTabs.length ? (
            <div className="mroom-rail__cluster" data-cluster="house">
              {houseTabs.map(renderTab)}
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

export function MemoryRoomStudyRailView({
  state,
  notesLocked,
  onNotesLocked,
  hideTabBar = false,
  tabBarPlacement = 'top',
  tabBarStart,
  className = '',
}: Readonly<{
  state: MemoryRoomStudyRailState;
  notesLocked: boolean;
  onNotesLocked: () => void;
  hideTabBar?: boolean;
  tabBarPlacement?: 'top' | 'bottom';
  tabBarStart?: ReactNode;
  className?: string;
}>) {
  const {
    spec,
    current,
    panelTab,
    sheetOpen,
    tab,
    mode,
    closeSheet,
    panelId,
    sheetId,
    activePanelId,
    houseTabs,
    railDockTabs,
    domId,
  } = state;
  const panelRef = useRef<HTMLDivElement>(null);
  const activePanel =
    (sheetOpen ? panelTab : current) ??
    state.tabs.find((candidate) => candidate.id === activePanelId) ??
    current;

  useEffect(() => {
    if (mode !== 'recall' || tab !== 'recall') return;
    const panel = panelRef.current;
    if (!panel) return;
    if (document.activeElement === document.body || panel.contains(document.activeElement)) {
      panel
        .querySelector<HTMLButtonElement>('.mroom-rail__questions button:not(:disabled)')
        ?.focus();
    }
  }, [mode, tab]);

  if (!spec || !current || !activePanel) return null;

  const tabList = (
    <MemoryRoomStudyRailTabList
      state={state}
      notesLocked={notesLocked}
      onNotesLocked={onNotesLocked}
    />
  );
  const dockTabList = railDockTabs.length ? (
    <MemoryRoomStudyRailTabList
      state={state}
      notesLocked={notesLocked}
      onNotesLocked={onNotesLocked}
      cluster="dock"
      label="Solution"
    />
  ) : null;
  const tabBar = hideTabBar ? (
    dockTabList || tabBarStart ? (
      <div className="mroom-rail__dock" data-tools={dockTabList ? undefined : 'only'}>
        {dockTabList}
        {tabBarStart ? <div className="mroom-rail__dock-tools">{tabBarStart}</div> : null}
      </div>
    ) : null
  ) : tabBarStart || houseTabs.length ? (
    <div className="mroom-rail__dock">
      {tabList}
      {tabBarStart ? <div className="mroom-rail__dock-tools">{tabBarStart}</div> : null}
    </div>
  ) : (
    tabList
  );

  return (
    <div
      className={`mroom-rail ${className}`.trim()}
      data-memory-room-rail
      data-sheet={sheetOpen ? 'true' : undefined}
      data-tabs={hideTabBar ? 'host' : tabBarPlacement}
    >
      {tabBarPlacement === 'top' ? tabBar : null}
      <div className="mroom-rail__body">
        <div
          ref={panelRef}
          className="mroom-rail__panel"
          role="tabpanel"
          id={panelId}
          aria-labelledby={domId('panel', `${activePanel.id}-tab`)}
          tabIndex={0}
          {...(sheetOpen ? { inert: true } : {})}
        >
          {activePanel.content}
        </div>
        {sheetOpen ? (
          <MemoryRoomStudyRailSheet
            id={sheetId}
            label={`${current.label} rooms`}
            onClose={closeSheet}
          >
            {current.content}
          </MemoryRoomStudyRailSheet>
        ) : null}
      </div>
      {!hideTabBar && tabBarPlacement === 'bottom' ? tabBar : null}
    </div>
  );
}

export function MemoryRoomAboutTab() {
  const { spec, isVerified } = useMemoryRoomScene();
  const [provenanceOpen, setProvenanceOpen] = useState(false);
  if (!spec) return null;
  const claim = memoryRoomPlateClaim(spec, isVerified);
  const passport = platePassportRows(spec, isVerified);
  const details = isVerified ? [...passport.facts, passport.cast] : passport.facts;
  const provenance = [passport.route, passport.plate, passport.media, passport.grammar];

  return (
    <div className="mroom-rail__section">
      <div className="mroom-rail__section-head">
        <div>
          <p>
            <ImageIcon aria-hidden="true" /> About this painting
          </p>
          <span>the complete plate passport</span>
        </div>
        <span
          className="mroom-rail__verified"
          data-verified={claim.verified ? 'true' : 'false'}
          title={claim.title}
        >
          {claim.verified ? (
            <BadgeCheckIcon aria-hidden="true" />
          ) : (
            <CircleAlertIcon aria-hidden="true" />
          )}
          {claim.label}
        </span>
      </div>
      <dl className="mroom-rail__passport">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <button
        tabIndex={0}
        type="button"
        className="mroom-rail__provenance-toggle"
        aria-expanded={provenanceOpen}
        onClick={() => setProvenanceOpen((open) => !open)}
      >
        <ChevronDownIcon aria-hidden="true" /> Provenance
      </button>
      {provenanceOpen ? (
        <>
          <dl className="mroom-rail__passport">
            {provenance.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mroom-rail__asset">
            <FootprintsIcon aria-hidden="true" /> {plateFileName(spec.assetPath)}
          </p>
        </>
      ) : null}
    </div>
  );
}

export function MemoryRoomUnauthored({ title }: Readonly<{ title: string }>) {
  return (
    <div className="mroom-rail__section mroom-rail__unauthored" role="status">
      <CircleAlertIcon aria-hidden="true" />
      <div>
        <p>Scene clues not authored for this plate yet</p>
        <h3>{title}</h3>
        <span>
          No cast or clue locations are shown until they are verified against the actual photo.
        </span>
      </div>
    </div>
  );
}
