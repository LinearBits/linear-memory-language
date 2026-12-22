import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  BadgeCheck,
  BrainCircuit,
  CalendarDays,
  Check,
  ChevronDown,
  CircleAlert,
  Code2,
  Eye,
  EyeOff,
  Footprints,
  GitCompare,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  Map as MapIcon,
  ScrollText,
  StickyNote,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import './memory-room-study.css';
import { rovingKeyDown } from '@/lib/utils/rovingFocus';
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';
import {
  PRO_LOCK_HOST,
  PRO_LOCK_SR_SUFFIX,
  ProLockBadge,
} from '@linearbits/design/components/ProLockBadge';
import { useFocusTrap } from '@/lib/utils/useFocusTrap';
import { RoomNotesTab } from './RoomNotesTab';
import { RecallRefusalNotice } from './RecallRefusalNotice';
import { causalChainProps, MemoryRoomCausalChain } from '../decoder/MemoryRoomCausalChain';
import { MemoryRoomCharacterCard } from '../decoder/MemoryRoomCharacterCard';
import { useMemoryRoomFocusTarget } from '../decoder/MemoryRoomFocusTargets';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import { memoryRoomPlateClaim } from '../decoder/plateClaim';
import { platePassportRows, plateFileName } from '../decoder/platePassport';
import type {
  MemoryRoomSceneCharacter,
  MemoryRoomSceneFact,
  MemoryRoomSceneSpec,
} from '@/surfaces/learning/learn/memory-room/decoder/types';
import {
  cueCodeDisplay,
  type CueLineMatch,
} from '@/surfaces/learning/learn/memory-room/study/inferredCode';
import { useMemoryRoomStudy, useMemoryRoomStudyActivity } from './MemoryRoomStudyContext';
import {
  MemoryRoomStudyRailStateContext,
  type MemoryRoomStudyRailState,
  type MemoryRoomStudyRailTab,
} from './MemoryRoomStudyRailContext';
import { recallAgo } from '@/surfaces/learning/learn/memory-room/study/leitnerQueue';
import {
  recallStreak,
  useRecallAttempts,
} from '@/surfaces/learning/learn/memory-room/study/recallGrades';
import { focusFor, focusMatches, humanizeSlot, orderedFacts, relatedHotspot } from './studyFocus';
import { bigONotationFromClimbCode } from '@/lib/memory/bigONotationArt';
import { BigONotationArtwork } from './BigONotationArtwork';

/**
 * Everything that is not the plate or the code, in one tabbed rail.
 *
 * Four tabs of the room's own, plus whatever the host adds (the page adds
 * Similar). One thing showing at a time is the point: the old explorer stacked
 * the sentence, the cast, the clues and the passport into one scroll, and the
 * plate was the thing you scrolled away from.
 *
 *   Cast   — who is in frame and what beacon they perform.
 *   Clues  — the room sentence in grammar read order; hover lights the dot,
 *            click pins it and opens the cue's detail and inferred code.
 *            The page docks this next to Walk on the plate; the panel stays.
 *   Recall — the four probe questions, with the plate covered until revealed.
 *   About  — the plate passport.
 */

const RAIL_TAB_ICONS: Readonly<Record<string, LucideIcon>> = {
  solution: Code2,
  cast: Users,
  clues: Lightbulb,
  recall: BrainCircuit,
  notes: StickyNote,
  about: ImageIcon,
  similar: Layers,
  map: MapIcon,
  pairs: GitCompare,
  plan: CalendarDays,
  record: ScrollText,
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
        <button type="button" className="mroom-rail-sheet__close" onClick={onClose}>
          <X aria-hidden="true" />
          Close
        </button>
      </header>
      <div className="mroom-rail-sheet__body">{children}</div>
    </div>
  );
}

function InferredCode({
  code,
  codeLanguage,
  variant,
  match,
}: Readonly<{
  code: string | undefined;
  codeLanguage: string | undefined;
  variant: Readonly<{ lang?: string | null; text: string }> | undefined;
  match: CueLineMatch;
}>) {
  const block = cueCodeDisplay(code, codeLanguage, variant, match);
  if (!block) return null;
  return (
    <div className="mroom-rail__infers">
      <p className="mroom-rail__eyebrow">
        <Code2 aria-hidden="true" /> {block.label}
      </p>
      {block.fragments.length ? (
        <pre>
          <code>{block.fragments.join('\n')}</code>
        </pre>
      ) : null}
      {block.prose && (block.fragments.length === 0 || block.prose.length < 220) ? (
        <p>{block.prose}</p>
      ) : null}
    </div>
  );
}

function ClueChip({ fact, index }: Readonly<{ fact: MemoryRoomSceneFact; index: number }>) {
  const { spec, activeFocus, pinnedFocus, previewFocus, pinFocus, domId, markersVisible } =
    useMemoryRoomScene();
  const { insight, variant, revealLine, setCodeOpen, focusSolution } = useMemoryRoomStudy();
  const { walk, stopWalk } = useMemoryRoomStudyActivity();
  const targetId = useMemoryRoomFocusTarget(domId('fact', fact.id));
  if (!spec) return null;
  const hotspot = relatedHotspot(spec, { factId: fact.id });
  const focus = focusFor(hotspot, { factId: fact.id });
  const active = focusMatches(activeFocus, focus);
  const pinned = focusMatches(pinnedFocus, focus);
  const dotNumber = hotspot ? spec.hotspots.indexOf(hotspot) + 1 : null;
  const lines = pinned && insight.fact?.id === fact.id ? insight.match : null;
  const notation = fact.slot === 'climb' ? bigONotationFromClimbCode(fact.code) : null;

  return (
    <li className="mroom-rail__clue" data-active={active ? 'true' : 'false'} data-pinned={pinned}>
      <button
        type="button"
        id={targetId}
        className="mroom-rail__clue-button"
        aria-pressed={pinned}
        // Only while the dot is actually in the DOM — annotations off unmounts it.
        aria-controls={hotspot && markersVisible ? domId('hotspot', hotspot.id) : undefined}
        onPointerEnter={() => previewFocus(focus)}
        onPointerLeave={() => previewFocus(null)}
        onFocus={() => previewFocus(focus)}
        onBlur={() => previewFocus(null)}
        onClick={() => {
          // Pinning a clue outside the walk's own stepping mechanism steps
          // outside the guided sequence — leaving its index frozen would
          // desync the strip's position indicator from whatever this pins.
          if (walk) stopWalk();
          pinFocus(focus);
        }}
      >
        <span className="mroom-rail__clue-index" aria-hidden="true">
          {dotNumber ?? index + 1}
        </span>
        <span className="mroom-rail__clue-copy">
          <small>{humanizeSlot(fact.slot)}</small>
          <strong>{fact.value}</strong>
        </span>
      </button>
      {pinned ? (
        <div className="mroom-rail__clue-detail">
          {fact.detail && fact.detail !== fact.code ? <p>{fact.detail}</p> : null}
          {notation ? <BigONotationArtwork notation={notation} compare /> : null}
          <InferredCode
            code={fact.code}
            codeLanguage={spec.cueCodeLanguage}
            variant={variant}
            match={lines ?? { lines: [], matched: [] }}
          />
          {lines && lines.lines.length ? (
            <button
              type="button"
              className="mroom-rail__jump"
              onClick={() => {
                focusSolution();
                setCodeOpen(true);
                revealLine(lines.lines[0]!);
              }}
            >
              {lines.lines.length} {lines.lines.length === 1 ? 'line mentions' : 'lines mention'}{' '}
              {lines.matched.slice(0, 3).join(', ')} — show in the solution
            </button>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}

function CluesTab({ spec }: Readonly<{ spec: MemoryRoomSceneSpec }>) {
  const { cluesVisible } = useMemoryRoomScene();
  const ordered = useMemo(() => orderedFacts(spec), [spec]);

  return (
    <div className="mroom-rail__section">
      <div className="mroom-rail__section-head">
        <div>
          <p>Room sentence</p>
          <span>door → anchor → data → oddity, then the rest</span>
        </div>
        <small>{spec.hotspots.length} on the plate</small>
      </div>
      <ol className="mroom-rail__clues">
        {ordered.map((fact, index) => (
          <ClueChip fact={fact} index={index} key={fact.id} />
        ))}
      </ol>
      <MemoryRoomCausalChain {...causalChainProps(spec)} />
      {/* The toolbar owns "Annotations"; this explains pointing while it is off. */}
      {!cluesVisible && spec.hotspots.length ? (
        <p className="mroom-rail__note">
          Annotations are off. Point at a clue here and only its dot shows on the plate.
        </p>
      ) : null}
    </div>
  );
}

const RAIL_CHARACTER_CLASSES = {
  root: 'mroom-rail__character',
  portrait: 'mroom-rail__portrait',
  copy: 'mroom-rail__character-copy',
  head: 'mroom-rail__character-head',
  row: 'mroom-rail__character-row',
  meta: 'mroom-rail__character-meta',
} as const;

function CharacterCard({ character }: Readonly<{ character: MemoryRoomSceneCharacter }>) {
  const { markersVisible } = useMemoryRoomScene();
  const { walk, stopWalk } = useMemoryRoomStudyActivity();
  return (
    <MemoryRoomCharacterCard
      character={character}
      classes={RAIL_CHARACTER_CLASSES}
      linkHotspot={markersVisible}
      // Same as the clue chip: pinning outside the walk's own stepping
      // mechanism must not leave its index pointing at a different cue.
      onPin={() => {
        if (walk) stopWalk();
      }}
    />
  );
}

export function CastTab({ spec }: Readonly<{ spec: MemoryRoomSceneSpec }>) {
  return (
    <div className="mroom-rail__section">
      <div className="mroom-rail__section-head">
        <div>
          <p>
            <Users aria-hidden="true" /> Characters in this scene
          </p>
          <span>who is in frame, and the move each one is frozen in</span>
        </div>
        <small>{spec.characters.length} in frame</small>
      </div>
      {spec.characters.length ? (
        <div className="mroom-rail__characters">
          {spec.characters.map((character) => (
            <CharacterCard character={character} key={character.id} />
          ))}
        </div>
      ) : (
        <p className="mroom-rail__note">No visible character is authored for this plate.</p>
      )}
    </div>
  );
}

const NO_AUTHORED_RECALL = 'No authored answer for this plate.';

function RecallTab({ spec }: Readonly<{ spec: MemoryRoomSceneSpec }>) {
  const { mode, setMode, revealedAnswers, revealAnswer, recallSceneRevealed, revealScene, domId } =
    useMemoryRoomScene();
  // Session state lives in the study provider: a tab switch unmounts this tab, not a session.
  const { subject } = useMemoryRoomStudy();
  const { recallGrades: grades, gradeRecall: grade } = useMemoryRoomStudyActivity();
  const attempts = useRecallAttempts(subject.itemId);

  const answers = [
    spec.probe?.room ?? NO_AUTHORED_RECALL,
    spec.probe?.who ?? NO_AUTHORED_RECALL,
    spec.probe?.impossible ?? NO_AUTHORED_RECALL,
    spec.probe?.means ?? NO_AUTHORED_RECALL,
  ] as const;
  const authored = answers.map((answer) => answer !== NO_AUTHORED_RECALL);
  const authoredCount = authored.filter(Boolean).length;
  const questions = [
    'Which room did you enter?',
    'Who was there, and what were they doing?',
    'What impossible detail did you notice?',
    'What does that impossible detail mean?',
  ] as const;

  // The log speaks only between sessions: mid-attempt it would grade the learner mid-answer.
  const last = mode !== 'recall' ? attempts[attempts.length - 1] : undefined;
  const lastGraded = last ? last.grades.filter(Boolean) : [];
  const streak = mode !== 'recall' ? recallStreak(attempts) : 0;

  return (
    <div className="mroom-rail__section mroom-rail__recall">
      <div className="mroom-rail__recall-intro">
        <BrainCircuit aria-hidden="true" />
        <div>
          <p>Attempt before reveal</p>
          <span>
            {mode === 'recall'
              ? 'The plate is covered. Answer from memory, then reveal the scene key.'
              : 'Cover the plate, then answer the four prompts from memory.'}
          </span>
          {last && lastGraded.length ? (
            <span className="mroom-rail__recall-log">
              Last recall{' '}
              {last.grades.filter((held, index) => held === 'got' && authored[index]).length}/
              {authoredCount} · {recallAgo(last.at)}
              {streak > 1 ? ` · ${streak} clean in a row` : ''}
            </span>
          ) : null}
        </div>
      </div>
      <RecallRefusalNotice />
      {mode !== 'recall' ? (
        <button type="button" className="mroom-rail__primary" onClick={() => setMode('recall')}>
          <EyeOff aria-hidden="true" /> Cover the plate and recall
        </button>
      ) : null}
      <ol className="mroom-rail__questions">
        {questions.map((question, index) => {
          const revealed = mode === 'recall' ? revealedAnswers.has(index) : true;
          const open = mode === 'recall' && revealed;
          const verdict = grades[index] ?? null;
          return (
            <li key={question} data-revealed={open ? 'true' : 'false'}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={domId('panel', `answer-${index}`)}
                disabled={mode !== 'recall'}
                onClick={() => revealAnswer(index)}
              >
                <span>{index + 1}</span>
                <strong>{question}</strong>
                <small>{mode !== 'recall' ? 'covered first' : revealed ? 'shown' : 'reveal'}</small>
              </button>
              {open ? (
                <>
                  <p id={domId('panel', `answer-${index}`)}>{answers[index]}</p>
                  {/* The grade is the retrieval practice: an answer looked at
                      without a verdict was recognition, not recall. */}
                  {authored[index] ? (
                    <div
                      className="mroom-rail__grade"
                      role="group"
                      aria-label={`Grade your answer to question ${index + 1}`}
                    >
                      <button
                        type="button"
                        data-verdict="got"
                        aria-pressed={verdict === 'got'}
                        onClick={() => grade(index, 'got')}
                      >
                        <Check aria-hidden="true" /> Had it
                      </button>
                      <button
                        type="button"
                        data-verdict="missed"
                        aria-pressed={verdict === 'missed'}
                        onClick={() => grade(index, 'missed')}
                      >
                        <X aria-hidden="true" /> Missed it
                      </button>
                    </div>
                  ) : null}
                </>
              ) : null}
            </li>
          );
        })}
      </ol>
      {mode === 'recall' ? (
        <div className="mroom-rail__recall-tools">
          <button
            type="button"
            className="mroom-rail__primary"
            disabled={recallSceneRevealed}
            onClick={(event) => {
              // The button retires on click; focus must not die with it.
              const tools = event.currentTarget.parentElement;
              revealScene();
              tools?.querySelector<HTMLButtonElement>('.mroom-rail__secondary')?.focus();
            }}
          >
            <Eye aria-hidden="true" />
            {recallSceneRevealed ? 'Scene key revealed' : 'Reveal the scene key'}
          </button>
          <button type="button" className="mroom-rail__secondary" onClick={() => setMode('study')}>
            Return to study
          </button>
        </div>
      ) : null}
    </div>
  );
}

function AboutTab({ spec }: Readonly<{ spec: MemoryRoomSceneSpec }>) {
  const { isVerified } = useMemoryRoomScene();
  const [provenanceOpen, setProvenanceOpen] = useState(false);
  const claim = memoryRoomPlateClaim(spec, isVerified);
  const passport = platePassportRows(spec, isVerified);
  // The room's own facts lead; provenance folds: 12 rows of internal metadata
  // must not outrank the sentence in a rail this short.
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
          {claim.verified ? <BadgeCheck aria-hidden="true" /> : <CircleAlert aria-hidden="true" />}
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
        type="button"
        className="mroom-rail__provenance-toggle"
        aria-expanded={provenanceOpen}
        onClick={() => setProvenanceOpen((open) => !open)}
      >
        <ChevronDown aria-hidden="true" /> Provenance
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
            <Footprints aria-hidden="true" /> {plateFileName(spec.assetPath)}
          </p>
        </>
      ) : null}
    </div>
  );
}

function Unauthored({ spec }: Readonly<{ spec: MemoryRoomSceneSpec }>) {
  return (
    <div className="mroom-rail__section mroom-rail__unauthored" role="status">
      <CircleAlert aria-hidden="true" />
      <div>
        <p>Scene clues not authored for this plate yet</p>
        <h3>{spec.title}</h3>
        <span>
          No cast or clue locations are shown until they are verified against the actual photo.
        </span>
      </div>
    </div>
  );
}

type MemoryRoomStudyRailConfig = Readonly<{
  extraTabs?: readonly MemoryRoomStudyRailTab[] | undefined;
  /** Prepended before the room's own tabs — the page puts Code here. */
  leadingTabs?: readonly MemoryRoomStudyRailTab[] | undefined;
  /** Room tabs to drop from the list — the page omits Cast when it lives under Code. */
  omitTabIds?: readonly string[] | undefined;
  /**
   * Tabs the host surfaces elsewhere. Still selectable and still fill the
   * inspector; they just do not sit in the tablist. The page keeps Clues on
   * the wall tablist, not the plate.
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

// Shared empty defaults: a fresh `[]` per render would re-mint every Set and
// tab list below, and with them the context value, on each scene hover.
const NO_RAIL_TABS: readonly MemoryRoomStudyRailTab[] = [];
const NO_TAB_IDS: readonly string[] = [];

function useMemoryRoomStudyRailState({
  extraTabs = NO_RAIL_TABS,
  leadingTabs = NO_RAIL_TABS,
  omitTabIds = NO_TAB_IDS,
  dockedTabIds = NO_TAB_IDS,
  railDockTabIds = NO_TAB_IDS,
  defaultTab,
  tab: tabProp,
  onTabChange,
}: MemoryRoomStudyRailConfig = {}): MemoryRoomStudyRailState {
  const { spec, mode, isVerified, domId } = useMemoryRoomScene();
  const ownTabs = useMemo<readonly MemoryRoomStudyRailTab[]>(() => {
    if (!spec) return [];
    // Notes is offered on an UNVERIFIED plate too: the learner's own
    // mnemonic does not wait on the art being checked against the sentence.
    if (!isVerified) {
      return [
        { id: 'clues', label: 'Clues', content: <Unauthored spec={spec} /> },
        { id: 'notes', label: 'Notes', content: <RoomNotesTab /> },
        { id: 'about', label: 'About', content: <AboutTab spec={spec} /> },
      ];
    }
    return [
      { id: 'cast', label: 'Cast', content: <CastTab spec={spec} /> },
      { id: 'clues', label: 'Clues', content: <CluesTab spec={spec} /> },
      { id: 'recall', label: 'Recall', content: <RecallTab spec={spec} /> },
      { id: 'notes', label: 'Notes', content: <RoomNotesTab /> },
      { id: 'about', label: 'About', content: <AboutTab spec={spec} /> },
    ];
  }, [isVerified, spec]);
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
  // Skips omitted tabs: a host that drops Cast and Clues with nothing leading
  // would otherwise start on a tab that is not in the list.
  const firstPanelId =
    leadingTabs.find(isPanel)?.id ??
    ownTabs.find((candidate) => isListed(candidate) && !omitted.has(candidate.id))?.id ??
    'cast';
  // Null until something picks a tab: the first tab is unknowable while the
  // spec is still loading (an unverified plate lists different tabs), so a
  // value latched at mount would keep the loading-time pick for good.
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

  // Entering recall from the toolbar or the keyboard should land on the
  // prompts — that is where the attempt happens. Keyed on `mode` alone:
  // `selectTab` changes with every host-owned tab pick, and re-running on it
  // snapped each pick made during recall straight back to Recall.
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

  // This object is the context value in `MemoryRoomStudyRailProvider`. Returned
  // raw it was a new identity on every render, so every `useMemoryRoomStudyRail`
  // consumer re-rendered whether or not the tab model had actually moved.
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

/**
 * Lifts the rail's tab model so the page can put the tablist in the header
 * while the inspector column keeps the selected panel.
 */
export function MemoryRoomStudyRailProvider({
  children,
  ...config
}: MemoryRoomStudyRailConfig & { children: ReactNode }) {
  const state = useMemoryRoomStudyRailState(config);
  return (
    <MemoryRoomStudyRailStateContext.Provider value={state}>
      {children}
    </MemoryRoomStudyRailStateContext.Provider>
  );
}

function MemoryRoomStudyRailTabList({
  state,
  cluster = 'listed',
  label = 'Room',
}: Readonly<{
  state: MemoryRoomStudyRailState;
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
  // Room notes are kept in this browser for guests and Free accounts, so the
  // tab opens for everyone who can save.
  const { canSave, planUnresolved, requireAccount } = usePersonalizationAccess();
  const notesLocked = !canSave && !planUnresolved;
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
    // The button hosts the lock: a wrapper span would be clipped with the
    // label on the icon-only bottom rail.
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
            requireAccount();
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

/** The room tablist — the page mounts this in the workspace header. */
export function MemoryRoomStudyRailTabs({ className = '' }: Readonly<{ className?: string }>) {
  const state = useContext(MemoryRoomStudyRailStateContext);
  if (!state?.current) return null;
  return (
    <div className={className}>
      <MemoryRoomStudyRailTabList state={state} />
    </div>
  );
}

function MemoryRoomStudyRailView({
  state,
  hideTabBar = false,
  tabBarPlacement = 'top',
  tabBarStart,
  className = '',
}: Readonly<{
  state: MemoryRoomStudyRailState;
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

  // Focus follows once the prompts are actually mounted (the tab switch is a
  // second render, and this effect runs after that commit): covering the
  // plate unmounts a focused dot, and a keyboard user must not restart from
  // the top of the document. Synchronous on purpose — a requestAnimationFrame
  // here never fires in a hidden tab.
  useEffect(() => {
    if (mode !== 'recall' || tab !== 'recall') return;
    const panel = panelRef.current;
    if (!panel) return;
    // Only lift focus that recall dropped — never steal it from a control
    // the learner is already on.
    if (document.activeElement === document.body || panel.contains(document.activeElement)) {
      panel
        .querySelector<HTMLButtonElement>('.mroom-rail__questions button:not(:disabled)')
        ?.focus();
    }
  }, [mode, tab]);

  if (!spec || !current || !activePanel) return null;

  const tabList = <MemoryRoomStudyRailTabList state={state} />;
  const dockTabList = railDockTabs.length ? (
    <MemoryRoomStudyRailTabList state={state} cluster="dock" label="Solution" />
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

function MemoryRoomStudyRailStandalone({
  extraTabs,
  leadingTabs,
  omitTabIds,
  dockedTabIds,
  railDockTabIds,
  defaultTab,
  tab,
  onTabChange,
  ...view
}: MemoryRoomStudyRailConfig &
  Readonly<{
    hideTabBar?: boolean;
    tabBarPlacement?: 'top' | 'bottom';
    tabBarStart?: ReactNode;
    className?: string;
  }>) {
  const state = useMemoryRoomStudyRailState({
    extraTabs,
    leadingTabs,
    omitTabIds,
    dockedTabIds,
    railDockTabIds,
    defaultTab,
    tab,
    onTabChange,
  });
  return <MemoryRoomStudyRailView state={state} {...view} />;
}

export function MemoryRoomStudyRail({
  extraTabs,
  leadingTabs,
  omitTabIds,
  dockedTabIds,
  railDockTabIds,
  defaultTab,
  tab,
  onTabChange,
  tabBarPlacement = 'top',
  tabBarStart,
  hideTabBar = false,
  className = '',
}: MemoryRoomStudyRailConfig &
  Readonly<{
    /** Top is the dialog default; bottom remains for compact hosts. */
    tabBarPlacement?: 'top' | 'bottom';
    /** Trails the tab dock — Language on the page, when the tabs live in the header. */
    tabBarStart?: ReactNode;
    /** The page mounts the room tablist in the header; Code stays in the rail dock. */
    hideTabBar?: boolean;
    className?: string;
  }>) {
  const hosted = useContext(MemoryRoomStudyRailStateContext);
  const view = { hideTabBar, tabBarPlacement, tabBarStart, className };
  if (hosted) return <MemoryRoomStudyRailView state={hosted} {...view} />;
  return (
    <MemoryRoomStudyRailStandalone
      extraTabs={extraTabs}
      leadingTabs={leadingTabs}
      omitTabIds={omitTabIds}
      dockedTabIds={dockedTabIds}
      railDockTabIds={railDockTabIds}
      defaultTab={defaultTab}
      tab={tab}
      onTabChange={onTabChange}
      {...view}
    />
  );
}
