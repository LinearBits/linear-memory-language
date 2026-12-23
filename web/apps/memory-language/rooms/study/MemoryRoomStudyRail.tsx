import { useContext, useMemo, type ReactNode } from 'react';
import {
  BrainCircuitIcon,
  CheckIcon,
  Code2Icon,
  EyeIcon,
  EyeOffIcon,
  UsersIcon,
  XIcon,
} from 'lucide-react';
import './memory-room-study.css';
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';
import { RoomNotesTab } from './RoomNotesTab';
import { RecallRefusalNotice } from './RecallRefusalNotice';
import { causalChainProps, MemoryRoomCausalChain } from '../decoder/MemoryRoomCausalChain';
import { MemoryRoomCharacterCard } from '../decoder/MemoryRoomCharacterCard';
import { useMemoryRoomFocusTarget } from '../decoder/MemoryRoomFocusTargets';
import { useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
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
  type MemoryRoomStudyRailTab,
} from './MemoryRoomStudyRailContext';
import {
  MemoryRoomAboutTab,
  MemoryRoomStudyRailSheet,
  MemoryRoomStudyRailTabList,
  MemoryRoomStudyRailView,
  MemoryRoomUnauthored,
  useMemoryRoomStudyRailModel,
  type MemoryRoomStudyRailConfig,
} from './MemoryRoomStudyRailParts';
import { recallAgo } from '@/surfaces/learning/learn/memory-room/study/leitnerQueue';
import {
  recallStreak,
  useRecallAttempts,
} from '@/surfaces/learning/learn/memory-room/study/recallGrades';
import { focusFor, focusMatches, humanizeSlot, orderedFacts, relatedHotspot } from './studyFocus';
import { bigONotationFromClimbCode } from '@/lib/memory/bigONotationArt';
import { BigONotationArtwork } from './BigONotationArtwork';

export { MemoryRoomStudyRailSheet };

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
        <Code2Icon aria-hidden="true" /> {block.label}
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
        tabIndex={0}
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
              tabIndex={0}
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
            <UsersIcon aria-hidden="true" /> Characters in this scene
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
        <BrainCircuitIcon aria-hidden="true" />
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
        <button
          tabIndex={0}
          type="button"
          className="mroom-rail__primary"
          onClick={() => setMode('recall')}
        >
          <EyeOffIcon aria-hidden="true" /> Cover the plate and recall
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
                tabIndex={0}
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
                        tabIndex={0}
                        type="button"
                        data-verdict="got"
                        aria-pressed={verdict === 'got'}
                        onClick={() => grade(index, 'got')}
                      >
                        <CheckIcon aria-hidden="true" /> Had it
                      </button>
                      <button
                        tabIndex={0}
                        type="button"
                        data-verdict="missed"
                        aria-pressed={verdict === 'missed'}
                        onClick={() => grade(index, 'missed')}
                      >
                        <XIcon aria-hidden="true" /> Missed it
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
            tabIndex={recallSceneRevealed ? -1 : 0}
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
            <EyeIcon aria-hidden="true" />
            {recallSceneRevealed ? 'Scene key revealed' : 'Reveal the scene key'}
          </button>
          <button
            tabIndex={0}
            type="button"
            className="mroom-rail__secondary"
            onClick={() => setMode('study')}
          >
            Return to study
          </button>
        </div>
      ) : null}
    </div>
  );
}

function useMemoryRoomStudyRailState(config: MemoryRoomStudyRailConfig = {}) {
  const { spec, isVerified } = useMemoryRoomScene();
  const ownTabs = useMemo<readonly MemoryRoomStudyRailTab[]>(() => {
    if (!spec) return [];
    // Notes is offered on an UNVERIFIED plate too: the learner's own
    // mnemonic does not wait on the art being checked against the sentence.
    if (!isVerified) {
      return [
        { id: 'clues', label: 'Clues', content: <MemoryRoomUnauthored title={spec.title} /> },
        { id: 'notes', label: 'Notes', content: <RoomNotesTab /> },
        { id: 'about', label: 'About', content: <MemoryRoomAboutTab /> },
      ];
    }
    return [
      { id: 'cast', label: 'Cast', content: <CastTab spec={spec} /> },
      { id: 'clues', label: 'Clues', content: <CluesTab spec={spec} /> },
      { id: 'recall', label: 'Recall', content: <RecallTab spec={spec} /> },
      { id: 'notes', label: 'Notes', content: <RoomNotesTab /> },
      { id: 'about', label: 'About', content: <MemoryRoomAboutTab /> },
    ];
  }, [isVerified, spec]);
  return useMemoryRoomStudyRailModel(ownTabs, config);
}

function useNotesLock() {
  const { canSave, planUnresolved, requireAccount } = usePersonalizationAccess();
  return { notesLocked: !canSave && !planUnresolved, onNotesLocked: requireAccount };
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

/** The room tablist — the page mounts this in the workspace header. */
export function MemoryRoomStudyRailTabs({ className = '' }: Readonly<{ className?: string }>) {
  const state = useContext(MemoryRoomStudyRailStateContext);
  const { notesLocked, onNotesLocked } = useNotesLock();
  if (!state?.current) return null;
  return (
    <div className={className}>
      <MemoryRoomStudyRailTabList
        state={state}
        notesLocked={notesLocked}
        onNotesLocked={onNotesLocked}
      />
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
  const { notesLocked, onNotesLocked } = useNotesLock();
  return (
    <MemoryRoomStudyRailView
      state={state}
      notesLocked={notesLocked}
      onNotesLocked={onNotesLocked}
      {...view}
    />
  );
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
  const { notesLocked, onNotesLocked } = useNotesLock();
  const view = { hideTabBar, tabBarPlacement, tabBarStart, className };
  if (hosted) {
    return (
      <MemoryRoomStudyRailView
        state={hosted}
        notesLocked={notesLocked}
        onNotesLocked={onNotesLocked}
        {...view}
      />
    );
  }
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
