/**
 * The study context: one problem's room, read the way the grammar intends —
 * painting first, code beside it, and every cue on the painting able to point
 * into the code.
 *
 * This is the state the page, the dialog and the full-plate mode all share, so
 * a room studied in one place is the same room in another: the same plate, the
 * same dots, the same solution in the same language, the same annotations
 * preference. The scene provider underneath owns focus and recall; this one
 * owns everything around it.
 */
import {
  Suspense,
  lazy,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { isEditableTarget } from '@/lib/utils/keyboard';
import {
  hideMemoryLanguageQuizToday,
  isMemoryLanguageQuizHiddenToday,
} from '@/lib/memory/memoryLanguageQuizPrompt';
import { loadMemoryLanguageQuizDialog } from '@/lib/memory/memoryLanguageQuizHost';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import {
  closeOverlay,
  openOverlay,
  readOverlayParam,
  useOverlayClaim,
} from '@/lib/navigation/overlayRoute';
import { useProgrammingLanguage } from '@/store/user-prefs/programmingLanguage';
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';
import { useFeatureFlag } from '@/platform/config/useSiteConfigFeatures';
import {
  MemoryRoomSceneProvider,
  useMemoryRoomScene,
  type MemoryRoomSceneFocus,
} from '../decoder/MemoryRoomSceneProvider';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import {
  cueTokens,
  matchCueLines,
  type CueLineMatch,
} from '@/surfaces/learning/learn/memory-room/study/inferredCode';
import { MemoryRoomImmersive } from './MemoryRoomImmersive';
import { MemoryRoomStudyHelp } from './MemoryRoomStudyHelp';
import {
  recordRecallAttempt,
  removeRecallAttempt,
  type MemoryRoomRecallGrade,
} from '@/surfaces/learning/learn/memory-room/study/recallGrades';
import {
  comparableSolutionVariants,
  pickComparableVariant,
  useMemoryRoomSolution,
} from '@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions';
import { ensureThemeShellCssLoaded } from '@/styles/ensureThemeCss';
import {
  MemoryRoomStudyActivityContext,
  MemoryRoomStudyContext,
  type MemoryRoomCueInsight,
  type MemoryRoomSolutionPolicy,
  type MemoryRoomStudyActivityContextValue,
  type MemoryRoomStudyContextValue,
  type MemoryRoomStudyControl,
  type MemoryRoomStudySubject,
  type MemoryRoomStudyWalk,
} from './MemoryRoomStudyContext';
import { focusFor, focusMatches, humanizeSlot, orderedFacts, relatedHotspot } from './studyFocus';
import { memoryRoomDotsDrillReady } from './DotsDrill';
import { useNarratedWalk } from './useNarratedWalk';
import { useNarrationEnabled } from '@/hooks/useNarration';
import { useAnnotationsPref, useCodeLanguagePref } from './studyPrefs';
import { roomCodeCuesFor } from '@/surfaces/learning/learn/memory-room/study/roomCodeCues';
import { useMemoryRoomRecallReview } from '@/surfaces/learning/learn/memory-room/study/recallReview';

const MemoryLanguageQuizDialog = lazy(() => loadMemoryLanguageQuizDialog());

/** `?quiz=` value for the City Decoder opened over a room by its Spatial control. */
const SPATIAL_QUIZ = 'spatial';

export {
  type MemoryRoomSolutionPolicy,
  type MemoryRoomStudyControl,
  type MemoryRoomStudySubject,
} from './MemoryRoomStudyContext';

const DEFAULT_CONTROLS: readonly MemoryRoomStudyControl[] = [
  'annotations',
  'walk',
  'narrate',
  'dots-drill',
  'recall',
  'immersive',
  'code',
  'page',
];

const DEFAULT_UNGRADED_RECALL: readonly (MemoryRoomRecallGrade | null)[] = [null, null, null, null];

function insightFor(
  scene: MemoryRoomSceneSpec,
  focus: MemoryRoomSceneFocus | null,
  source: string | undefined,
  cueLines: ReadonlyMap<string, CueLineMatch>,
): MemoryRoomCueInsight {
  if (!focus) return { fact: null, hotspot: null, code: null, match: { lines: [], matched: [] } };
  // Exact dot first, then the fact it carries, then the character — a
  // character can perform several cues, and a focus naming all three must
  // land on the dot it came from, not the first dot that person appears on.
  const hotspot =
    (focus.hotspotId && scene.hotspots.find((candidate) => candidate.id === focus.hotspotId)) ||
    (focus.factId && scene.hotspots.find((candidate) => candidate.factId === focus.factId)) ||
    (focus.characterId &&
      scene.hotspots.find((candidate) => candidate.characterId === focus.characterId)) ||
    null;
  const factId = focus.factId ?? hotspot?.factId;
  const fact = factId ? (scene.facts.find((candidate) => candidate.id === factId) ?? null) : null;
  // A character card points at its fact; a character-only focus takes the hotspot's fact id.
  const code = fact?.code ?? hotspot?.code ?? null;
  // The map answers for every code-carrying fact; a dot with its own code matches on the spot.
  const match =
    (fact && cueLines.get(fact.id)) ??
    matchCueLines(source, cueTokens(code, scene.cueCodeLanguage));
  return { fact, hotspot, code, match };
}

function StudyContext({
  subject,
  rooms,
  room,
  roomIndex,
  scene,
  onStepRoom,
  annotations,
  setAnnotations,
  withSolution,
  pageHref,
  active,
  controls,
  autoOpenLanguageQuiz,
  defaultCodeOpen,
  dotsDrill,
  setDotsDrill,
  onFocusSolution,
  children,
}: Readonly<{
  subject: MemoryRoomStudySubject;
  rooms: readonly ProblemMemoryRoom[];
  room: ProblemMemoryRoom | null;
  roomIndex: number;
  scene: MemoryRoomSceneSpec;
  onStepRoom: ((delta: number) => void) | null;
  annotations: boolean;
  setAnnotations: (on: boolean) => void;
  withSolution: MemoryRoomSolutionPolicy;
  pageHref: string | null;
  active: boolean;
  controls: readonly MemoryRoomStudyControl[];
  autoOpenLanguageQuiz: boolean;
  defaultCodeOpen: boolean;
  /** Owned above so it can force the plate's dots off; see the provider below. */
  dotsDrill: boolean;
  setDotsDrill: (on: boolean) => void;
  onFocusSolution: (() => void) | null;
  children: ReactNode;
}>) {
  const { canSave: savePersonalization } = usePersonalizationAccess();
  const {
    activeFocus,
    pinnedFocus,
    mode,
    setMode,
    clearFocus,
    pinFocus,
    previewFocus,
    markersVisible,
    isVerified,
  } = useMemoryRoomScene();
  const [immersive, setImmersive] = useState(false);
  const [codeOpen, setCodeOpen] = useState(defaultCodeOpen);
  const [helpOpen, setHelpOpen] = useState(false);
  const offersLanguage = useFeatureFlag('memory_language') && controls.includes('language');
  // Opening a room shows the room. Spatial opens the City Decoder on demand as
  // `?quiz=spatial`, so a refresh reopens it and Back closes it. A host that
  // still wants the prompt passes `autoOpenLanguageQuiz` (kept out of the URL),
  // and "don't show today" snoozes that prompt for the local calendar day.
  const spatialQuizClaimed = useOverlayClaim(
    'quiz',
    active && offersLanguage ? SPATIAL_QUIZ : null,
  );
  const [languageQuizPrompted, setLanguageQuizPrompted] = useState(
    () => active && autoOpenLanguageQuiz && offersLanguage && !isMemoryLanguageQuizHiddenToday(),
  );
  const languageQuizOpen = offersLanguage && (spatialQuizClaimed || languageQuizPrompted);
  const setLanguageQuizOpen = useCallback((open: boolean) => {
    if (open) {
      openOverlay('quiz', SPATIAL_QUIZ);
      return;
    }
    setLanguageQuizPrompted(false);
    if (readOverlayParam('quiz') === SPATIAL_QUIZ) closeOverlay('quiz');
  }, []);
  const hideLanguageQuizToday = useCallback(() => {
    hideMemoryLanguageQuizToday();
    setLanguageQuizOpen(false);
  }, [setLanguageQuizOpen]);
  const focusSolution = useCallback(() => {
    onFocusSolution?.();
  }, [onFocusSolution]);
  // Every entry point into immersive (the keyboard 'f' and the Toolbar's Full
  // Plate button both route through this, the latter because it is what the
  // context exposes as `setImmersive`) goes through here so the guard cannot
  // be forgotten at a new call site the way it was at this one.
  const toggleImmersive = useCallback(
    (next: boolean) => {
      // Recall's prompts live in the rail, which the full plate leaves
      // behind — entering immersive from recall would cover the plate with
      // nothing to answer. Mirrors 'r' refusing to enter recall while
      // already immersive.
      if (next && mode === 'recall') setMode('study');
      setImmersive(next);
    },
    [mode, setMode],
  );
  // The walk remembers WHICH plate it was walking: a scene swap under a live
  // walk must read as "no walk" in the same render, not one effect later —
  // otherwise the pin effect fires the old index against the new room.
  // `done` is the beat after the last cue: the sentence has been read, and
  // the strip offers the recall handoff instead of ending in silence.
  const [walkState, setWalkState] = useState<
    { key: string; index: number } | { key: string; done: true } | null
  >(null);
  const walkIndex =
    walkState && 'index' in walkState && walkState.key === scene.key ? walkState.index : null;
  const walkDone = Boolean(walkState && 'done' in walkState && walkState.key === scene.key);
  // Session state, deliberately not persisted: a surface that starts talking
  // the moment it loads is one nobody opens twice. (The drill flag is the same
  // kind of state but is owned a level up — see MemoryRoomStudyProvider.)
  const [narrating, setNarrating] = useState(false);
  const [solutionWanted, setSolutionWanted] = useState(withSolution === 'eager');
  const requestSolution = useCallback(() => setSolutionWanted(true), []);

  // Pointing at a cue is a request for its lines in the code.
  useEffect(() => {
    if (activeFocus && withSolution !== 'never') setSolutionWanted(true);
  }, [activeFocus, withSolution]);

  const { solution, retry: retrySolution } = useMemoryRoomSolution(
    withSolution !== 'never' && solutionWanted ? subject : null,
  );
  const [storedLang, setStoredLang] = useCodeLanguagePref();
  const [studioLang] = useProgrammingLanguage();
  const languages = useMemo(() => {
    if (!solution) return [];
    const set = new Set<string>();
    for (const candidate of comparableSolutionVariants(solution.variants, room?.approachId)) {
      const l = (candidate.lang ?? '').toLowerCase();
      if (l) set.add(l);
    }
    return Array.from(set);
  }, [room?.approachId, solution]);
  // The room's own choice wins, then the studio's language, then whatever the
  // solution is published in first. Never an empty pane because the preferred
  // language has no port: `pickComparableVariant` degrades to the first.
  const lang = storedLang ?? studioLang;
  const variant = useMemo(
    () => (solution ? pickComparableVariant(solution.variants, lang, room?.approachId) : undefined),
    [lang, room?.approachId, solution],
  );
  const codeCues = useMemo(
    () => roomCodeCuesFor(subject.itemId, room?.id, variant?.text),
    [subject.itemId, room?.id, variant?.text],
  );
  const [codeCuePointer, setCodeCuePointer] = useState<{
    itemId: string;
    roomId: string;
    source: string;
    line: number;
  } | null>(null);
  const previewCodeCue = useCallback(
    (line: number | null) => {
      const roomId = room?.id;
      const source = variant?.text;
      setCodeCuePointer((current) => {
        if (line === null || !roomId || !source) return null;
        if (
          current?.itemId === subject.itemId &&
          current.roomId === roomId &&
          current.source === source &&
          current.line === line
        )
          return current;
        return { itemId: subject.itemId, roomId, source, line };
      });
    },
    [room?.id, subject.itemId, variant?.text],
  );
  const codeCuePreview =
    active &&
    mode === 'study' &&
    !immersive &&
    codeCuePointer?.itemId === subject.itemId &&
    codeCuePointer.roomId === room?.id &&
    codeCuePointer.source === variant?.text
      ? (codeCues.get(codeCuePointer.line) ?? null)
      : null;
  useEffect(
    () => setCodeCuePointer(null),
    [active, immersive, mode, room?.id, subject.itemId, variant?.text],
  );

  // Every cue's lines in the solution, once per solution text: pointing at a
  // cue is then a lookup, and the code pane's reverse map (line → cue) and the
  // walk's reveal read the same answers instead of re-scanning the source.
  const cueLines = useMemo(() => {
    const map = new Map<string, CueLineMatch>();
    for (const fact of scene.facts) {
      if (fact.code)
        map.set(fact.id, matchCueLines(variant?.text, cueTokens(fact.code, scene.cueCodeLanguage)));
    }
    return map;
  }, [scene, variant?.text]);

  const insight = useMemo(
    () => insightFor(scene, activeFocus, variant?.text, cueLines),
    [activeFocus, cueLines, scene, variant?.text],
  );

  /**
   * Code panes register by identity: the page pane, the expanded-dialog pane
   * and the full-plate drawer can coexist, and one unmounting must not strand
   * the others. A reveal asked for before any pane exists (the jump that
   * OPENS the drawer) is kept until the next pane registers.
   */
  const panesRef = useRef(new Map<symbol, (line: number) => void>());
  const pendingLineRef = useRef<number | null>(null);
  const registerCodePane = useCallback((id: symbol, reveal: ((line: number) => void) | null) => {
    if (reveal) {
      panesRef.current.set(id, reveal);
      const pending = pendingLineRef.current;
      if (pending !== null) {
        pendingLineRef.current = null;
        reveal(pending);
      }
    } else {
      panesRef.current.delete(id);
    }
  }, []);
  const revealLine = useCallback((line: number) => {
    if (!panesRef.current.size) {
      pendingLineRef.current = line;
      return;
    }
    for (const reveal of panesRef.current.values()) reveal(line);
  }, []);

  const hasDots = Boolean(isVerified && scene.hotspots.length);

  /**
   * The recall grades live HERE, not in the rail's Recall tab: the tab
   * unmounts whenever another tab is visited, and a grading session that
   * resets on remount splits one attempt into two log records and forgets
   * verdicts already given. One session, one start time, one record.
   */
  const [recallGrades, setRecallGrades] =
    useState<readonly (MemoryRoomRecallGrade | null)[]>(DEFAULT_UNGRADED_RECALL);
  const recallSessionAt = useRef(0);
  const recallReview = useMemoryRoomRecallReview(subject.itemId);
  useEffect(() => {
    if (mode !== 'recall') return;
    recallSessionAt.current = Date.now();
    setRecallGrades(DEFAULT_UNGRADED_RECALL);
  }, [mode]);
  const gradeRecall = useCallback(
    (index: number, verdict: MemoryRoomRecallGrade) => {
      const next = recallGrades.map((held, at) =>
        at === index ? (held === verdict ? null : verdict) : held,
      );
      setRecallGrades(next);
      const attempt = { at: recallSessionAt.current, grades: next };
      if (next.some(Boolean)) {
        recordRecallAttempt(subject.itemId, attempt, savePersonalization);
        // A fully graded session is also the room's FSRS review (see recallReview).
        if (savePersonalization) recallReview.review(attempt);
      } else {
        // Withdrawing the only grade withdraws the record: an all-null attempt reads as clean.
        removeRecallAttempt(subject.itemId, recallSessionAt.current, savePersonalization);
      }
    },
    [recallGrades, recallReview.review, savePersonalization, subject.itemId],
  );

  /**
   * The guided walk: the room sentence read one cue at a time, in grammar
   * order. A step pins its cue's dot — popover, rail chip and code lines all
   * follow from the pin, so the walk adds no rendering of its own beyond the
   * strip under the plate.
   */
  const walkFacts = useMemo(() => orderedFacts(scene), [scene]);

  // Pure transitions only — two arrows can land in one React batch, and a
  // step that read state through a closure would swallow the second one. The
  // pinning rides an effect on the index instead.
  const sceneKey = scene.key;
  const startWalk = useCallback(
    (index = 0) => {
      // The drill hides the dots a walk would pin; every entry point refuses.
      if (dotsDrill) return;
      // Walking is a study-mode reading of an uncovered plate. The See Walk
      // control may still be pressed from recall — uncover in the same tick
      // so the "clear walk when not studying" effect keeps this start.
      if (mode === 'recall') setMode('study');
      else if (mode !== 'study') return;
      if (!walkFacts.length || index < 0 || index >= walkFacts.length) return;
      setWalkState({ key: sceneKey, index });
    },
    [dotsDrill, mode, sceneKey, setMode, walkFacts.length],
  );

  const stopWalk = useCallback(() => {
    setWalkState(null);
  }, []);

  const stepWalk = useCallback(
    (delta: number) => {
      setWalkState((current) => {
        if (!current || !('index' in current) || current.key !== sceneKey) return current;
        const next = current.index + delta;
        if (next < 0) return current;
        // Walked off the end: the sentence is read. Not silence — the done
        // beat is where the strip offers the recall handoff.
        return next >= walkFacts.length
          ? { key: sceneKey, done: true }
          : { key: sceneKey, index: next };
      });
    },
    [sceneKey, walkFacts.length],
  );

  // Every step pins its cue — the popover, the rail chip and the code lines
  // all follow from the pin — and, while a solution pane is open, reveals the
  // first line the cue's identifiers appear on. A closed pane must not stash
  // the line: the replay-on-mount path is the popover jump's, and a stale
  // walk line surfacing minutes later would scroll to a meaningless place.
  const wasWalkingRef = useRef(false);
  // What the walk itself last pinned — not merely "was walking". Ending the
  // walk by pinning something ELSE (a digit key, a Rail click, mid-walk) sets
  // the new pin in the SAME batch as the stop, so by the time this effect
  // sees `walkIndex === null` the current pin is already that new one, not
  // the walk's own cue. Clearing unconditionally on every stop would wipe out
  // that fresh pin the instant it landed.
  const lastWalkFocusRef = useRef<MemoryRoomSceneFocus | null>(null);
  useEffect(() => {
    if (walkIndex === null) {
      if (
        wasWalkingRef.current &&
        lastWalkFocusRef.current &&
        focusMatches(pinnedFocus, lastWalkFocusRef.current)
      ) {
        clearFocus();
      }
      wasWalkingRef.current = false;
      lastWalkFocusRef.current = null;
      return;
    }
    wasWalkingRef.current = true;
    const fact = walkFacts[walkIndex];
    if (!fact) return;
    const focus = focusFor(relatedHotspot(scene, { factId: fact.id }), { factId: fact.id });
    lastWalkFocusRef.current = focus;
    // pinFocus toggles on a repeated focus; a walk step must never unpin the
    // cue it is standing on.
    if (!focusMatches(pinnedFocus, focus)) pinFocus(focus);
    if (!codeOpen) return;
    // The insight in context still points at the PREVIOUS focus this render;
    // read the new cue's lines directly.
    const first = cueLines.get(fact.id)?.lines[0];
    if (first !== undefined) revealLine(first);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- pin on step, not on every focus echo.
  }, [walkIndex, walkFacts, scene, cueLines, codeOpen]);

  // A comparison taking the body or recall covering the plate ends the walk
  // (and retires a done beat — taking the handoff clears the offer) —
  // walking a covered or absent painting means nothing.
  const walkOffered = controls.includes('walk');
  useEffect(() => {
    if (mode === 'study' && walkOffered && isVerified) return;
    setWalkState(null);
    // The voice and the drill go with it. A narrator still talking over a
    // recall prompt, or a drill asking about a plate that is now covered, is
    // the same bug as a walk stepping a painting nobody can see.
    setNarrating(false);
    setDotsDrill(false);
  }, [isVerified, mode, setDotsDrill, walkOffered]);

  // A new plate starts from rest: no walk mid-sentence, no stale cheat sheet,
  // no parked reveal waiting to scroll a pane to another room's line.
  useEffect(() => {
    setWalkState(null);
    setHelpOpen(false);
    setNarrating(false);
    setDotsDrill(false);
    pendingLineRef.current = null;
  }, [sceneKey, setDotsDrill]);

  const walk = useMemo<MemoryRoomStudyWalk | null>(
    () => (walkIndex === null ? null : { index: walkIndex, length: walkFacts.length }),
    [walkFacts.length, walkIndex],
  );

  // The key handler stays bound once per activation; the walk callbacks
  // change identity with the index, so they ride a ref like the rest.
  const walkApi = useRef({ startWalk, stepWalk, stopWalk });
  walkApi.current = { startWalk, stepWalk, stopWalk };

  useEffect(() => {
    if (!dotsDrill) return;
    // `visibleHotspots` answers 'ghost' for ANY active focus in study mode,
    // even with clues off — so a cue left pinned from before the drill paints
    // the very dot being asked for.
    clearFocus();
  }, [clearFocus, dotsDrill]);

  // The spoken line IDENTIFIES its step, not just its value: the narrator
  // keys each utterance on the string, so two consecutive steps that happened
  // to carry the same words would read as one and the walk would stall.
  // Slot + value is what the strip chips already say, and is unique per step.
  const walkFact = walkIndex === null ? undefined : walkFacts[walkIndex];
  const walkLine = walkFact ? `${humanizeSlot(walkFact.slot)}: ${walkFact.value}` : undefined;
  const stepForward = useCallback(() => walkApi.current.stepWalk(1), []);
  const { speaking: narrationSpeaking } = useNarratedWalk({
    enabled: narrating,
    line: walkLine,
    advance: stepForward,
    walking: walkIndex !== null,
  });

  // Study keys. One letter each, no modifier, and never while typing: the
  // page is a reading surface and these are its page-turns.
  //
  // Registered once per host activation, in the CAPTURE phase, reading the
  // latest state through a ref: the workspace binds plain `f` / `c` too and
  // yields to `defaultPrevented`, which only works if this runs first — and a
  // listener re-bound on every hover is churn with no purpose.
  const latest = useRef({
    activeFocus,
    pinnedFocus,
    annotations,
    codeOpen,
    immersive,
    markersVisible,
    mode,
    hasDots,
    isVerified,
    controls,
    hotspots: scene.hotspots,
    walkIndex,
    walkDone,
    walkLength: walkFacts.length,
    narrating,
    dotsDrill,
    scene,
  });
  latest.current = {
    activeFocus,
    pinnedFocus,
    annotations,
    codeOpen,
    immersive,
    markersVisible,
    mode,
    hasDots,
    isVerified,
    controls,
    hotspots: scene.hotspots,
    walkIndex,
    walkDone,
    walkLength: walkFacts.length,
    narrating,
    dotsDrill,
    scene,
  };

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      // Auto-repeat rapid-toggles a mode; only the walk's page-turns repeat.
      if (event.repeat && event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (isEditableTarget(event.target) || event.isComposing) return;
      // Another dialog above this surface owns the keyboard — judged from the
      // DOM, not from focus, because focus rests on <body> after a click on
      // the painting and would otherwise let keys reach two surfaces at once.
      const foreignModal = [...document.querySelectorAll('[aria-modal="true"]')].some(
        (modal) =>
          !modal.matches('[data-memory-room-study]') &&
          !modal.querySelector('[data-memory-room-study]') &&
          !modal.closest('[data-memory-room-study]'),
      );
      if (foreignModal) return;
      // A sheet inside this surface (Similar) is not foreign, but it still
      // owns the keyboard while it holds focus — `r` must not cover the plate
      // under a picker the learner is still using.
      const focusedModal =
        document.activeElement instanceof Element
          ? document.activeElement.closest<HTMLElement>('[aria-modal="true"]')
          : null;
      if (
        focusedModal &&
        !focusedModal.matches('[data-memory-room-study]') &&
        !focusedModal.querySelector('[data-memory-room-study]')
      ) {
        return;
      }
      const now = latest.current;
      const offers = (control: MemoryRoomStudyControl) => now.controls.includes(control);
      // '?' is the one shifted key: the cheat sheet must open on the key
      // printed on it. Everything else stays unshifted.
      if (event.key === '?') {
        event.preventDefault();
        setHelpOpen((open) => !open);
        return;
      }
      if (event.shiftKey) return;
      // CapsLock produces 'A' with no shiftKey; the letters fold, the named
      // keys (Escape, arrows) pass through untouched.
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      switch (key) {
        case 'a':
          // Mirrors the button: no dots, nothing to toggle — and no silent
          // write to a preference the next room would then honour.
          if (!now.hasDots || !offers('annotations')) return;
          // The drill's whole question is where the dots go. Toggling them
          // back on mid-round would answer it.
          if (now.dotsDrill) return;
          event.preventDefault();
          setAnnotations(!now.annotations);
          return;
        case 'r':
          // The full plate has no rail — recall there would cover the plate
          // with prompts nowhere on screen. The immersive toolbar omits the
          // button; the key mirrors it.
          if (now.immersive) return;
          if (!now.isVerified || !offers('recall')) return;
          event.preventDefault();
          setMode(now.mode === 'recall' ? 'study' : 'recall');
          return;
        case 'f':
          if (!now.immersive && !offers('immersive')) return;
          event.preventDefault();
          toggleImmersive(!now.immersive);
          return;
        case 'c':
          if (!now.immersive && !offers('code')) return;
          event.preventDefault();
          if (onFocusSolution) {
            focusSolution();
            setCodeOpen(true);
          } else {
            setCodeOpen(!now.codeOpen);
          }
          return;
        case 'w':
          // Starting needs study mode and an authored room; stopping is
          // always allowed.
          //
          // The drill owns the plate while it runs: a walk pins each step's
          // dot, which IS the answer it is asking for, and it claims the
          // arrows the crosshair needs. Entering the drill stops a walk
          // (`case 'd'`); this is the other half of that exclusion.
          if (now.walkIndex === null && now.dotsDrill) return;
          if (
            now.walkIndex === null &&
            (now.mode !== 'study' || !now.isVerified || !offers('walk'))
          )
            return;
          event.preventDefault();
          if (now.walkIndex === null) walkApi.current.startWalk();
          else walkApi.current.stopWalk();
          return;
        case 'n':
          // Nothing to read outside study mode, on an unverified plate, or
          // where the host does not offer the walk this rides on.
          if (now.mode !== 'study' || !now.isVerified || !offers('narrate')) return;
          // Narration rides the walk, so it inherits the walk's exclusion.
          if (!now.narrating && now.dotsDrill) return;
          event.preventDefault();
          setNarrating(!now.narrating);
          // Turning the voice on with nothing to read is a dead key: start
          // the walk it narrates, including after the done beat. Turning it
          // off leaves the walk alone.
          if (!now.narrating && now.walkIndex === null) {
            walkApi.current.startWalk();
          }
          return;
        case 'd':
          // The drill covers the plate; leaving it needs no preconditions.
          // Starting needs a plate whose dots were actually MEASURED — the
          // same test the drill itself applies, so the key cannot blank a
          // plate and then show nothing.
          if (
            !now.dotsDrill &&
            (now.mode !== 'study' ||
              !now.isVerified ||
              !offers('dots-drill') ||
              !memoryRoomDotsDrillReady(now.scene))
          )
            return;
          event.preventDefault();
          // A running walk pins each step's dot and claims the arrows in
          // capture phase — both of which would hand the drill its answers.
          if (!now.dotsDrill && now.walkIndex !== null) walkApi.current.stopWalk();
          setDotsDrill(!now.dotsDrill);
          return;
        case 'ArrowLeft':
        case 'ArrowRight': {
          // A scroller owns the arrows only while it holds focus itself. A
          // control inside one — the dialog rail's Walk button — does not
          // scroll it sideways, and yielding there let the dialog's own
          // pager turn → into "next problem" mid-walk.
          const inComposite =
            event.target instanceof Element &&
            (Boolean(
              event.target.closest(
                '[role="tablist"], [role="slider"], [role="radiogroup"], [role="listbox"], [role="menu"], [role="spinbutton"]',
              ),
            ) ||
              event.target.matches('[data-mroom-scroller]'));
          // The drill's crosshair rides the arrows. Focus can leave its field
          // (a click on the prompt text), and the house pager must not then
          // walk away and discard the round. Default only: the field's own
          // handler still has to see the key to nudge.
          if (now.dotsDrill) {
            if (!inComposite) event.preventDefault();
            return;
          }
          // Only while walking — otherwise the arrows keep walking the house
          // (the page's own listener, which yields to defaultPrevented).
          // The done beat is still the walk: Escape already consumes it, and
          // arrows must too or the next → pages to another door. Composite
          // widgets keep their own arrows in both cases.
          if (now.walkIndex === null) {
            if (now.walkDone && !inComposite) {
              event.preventDefault();
              event.stopPropagation();
            }
            return;
          }
          if (inComposite) return;
          event.preventDefault();
          event.stopPropagation();
          // A held key may ride the whole sentence, but never OFF it: past
          // the end the walk closes and the still-repeating key would fall
          // through to the house pager, relocating the learner doors away.
          // Finishing takes one deliberate press.
          if (event.repeat && key === 'ArrowRight' && now.walkIndex === now.walkLength - 1) return;
          walkApi.current.stepWalk(key === 'ArrowRight' ? 1 : -1);
          return;
        }
        case 'Escape':
          if (now.immersive) return;
          if (now.dotsDrill) {
            // One keystroke, one layer — the drill is the topmost thing the
            // learner is standing in.
            event.preventDefault();
            event.stopPropagation();
            setDotsDrill(false);
            return;
          }
          if (now.walkIndex !== null || now.walkDone) {
            // Consumed here so the host dialog's trap sees the NEXT Escape:
            // one keystroke, one layer. A done beat dismisses the same way.
            event.preventDefault();
            event.stopPropagation();
            walkApi.current.stopWalk();
            return;
          }
          if (now.pinnedFocus) {
            event.preventDefault();
            event.stopPropagation();
            clearFocus();
            return;
          }
          // A hover-preview is transient — clear it, but let the Escape
          // travel on: a keyboard user closing the dialog never chose the
          // preview under their pointer and must not pay a keystroke for it.
          if (now.activeFocus) clearFocus();
          return;
        default: {
          // 1–9 pin the dot with that number — the read order on the plate.
          // On a clean plate (annotations off) the pin still lands: the scene
          // draws that one dot as a ghost, the way pointing at a clue does.
          const canPin =
            now.markersVisible || (now.hasDots && now.mode === 'study' && !now.dotsDrill);
          if (!/^[1-9]$/.test(key) || !canPin) return;
          const hotspot = now.hotspots[Number(key) - 1];
          if (!hotspot) return;
          event.preventDefault();
          // Pinning an arbitrary dot steps outside the guided sequence —
          // leaving the walk's index frozen would desync the strip's
          // position indicator from whatever this just pinned.
          if (now.walkIndex !== null) walkApi.current.stopWalk();
          pinFocus({
            hotspotId: hotspot.id,
            ...(hotspot.characterId ? { characterId: hotspot.characterId } : {}),
            ...(hotspot.factId ? { factId: hotspot.factId } : {}),
          });
          return;
        }
      }
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [
    active,
    clearFocus,
    focusSolution,
    onFocusSolution,
    pinFocus,
    setAnnotations,
    setDotsDrill,
    setMode,
    toggleImmersive,
  ]);

  // A dot under the pointer can unmount without a pointerleave — the dialog
  // closing, the full plate opening — and would stay lit.
  useEffect(() => {
    previewFocus(null);
  }, [active, immersive, previewFocus]);

  // A closed host (the dialog, between openings) must not keep a full-plate
  // layer, a walk or a cheat sheet alive either.
  useEffect(() => {
    if (active) return;
    setImmersive(false);
    setWalkState(null);
    setHelpOpen(false);
    setNarrating(false);
    setDotsDrill(false);
    // The URL quiz goes with the room (`memroom` clears `quiz`); an inactive
    // host must not touch a quiz another host is showing.
    setLanguageQuizPrompted(false);
  }, [active, setDotsDrill]);

  const value = useMemo<MemoryRoomStudyContextValue>(
    () => ({
      subject,
      rooms,
      room,
      roomIndex,
      scene,
      onStepRoom,
      annotations,
      setAnnotations,
      immersive,
      setImmersive: toggleImmersive,
      codeOpen,
      setCodeOpen,
      solution,
      retrySolution,
      variant,
      languages,
      lang: variant?.lang?.toLowerCase() ?? lang,
      setLang: setStoredLang,
      insight,
      cueLines,
      codeCues,
      codeCuePreview,
      previewCodeCue,
      requestSolution,
      revealLine,
      registerCodePane,
      pageHref,
      controls,
      helpOpen,
      setHelpOpen,
      languageQuizOpen,
      setLanguageQuizOpen,
      focusSolution,
      focusesSolution: Boolean(onFocusSolution),
    }),
    [
      annotations,
      codeOpen,
      controls,
      cueLines,
      codeCues,
      codeCuePreview,
      previewCodeCue,
      focusSolution,
      helpOpen,
      languageQuizOpen,
      setLanguageQuizOpen,
      onFocusSolution,
      immersive,
      insight,
      lang,
      languages,
      onStepRoom,
      pageHref,
      registerCodePane,
      requestSolution,
      revealLine,
      room,
      roomIndex,
      rooms,
      scene,
      setAnnotations,
      setStoredLang,
      solution,
      retrySolution,
      subject,
      toggleImmersive,
      variant,
    ],
  );

  // Split from `value`: walk and recall-grading change on every step/grade,
  // and folding them into the main value re-rendered every consumer (the
  // code pane's syntax highlighter included) on every arrow key or grade
  // click, even the ones that show neither.
  const activityValue = useMemo<MemoryRoomStudyActivityContextValue>(
    () => ({
      walk,
      walkDone,
      startWalk,
      stepWalk,
      stopWalk,
      recallGrades,
      gradeRecall,
      recallRefusal: recallReview.refusal,
      narrating,
      setNarrating,
      narrationSpeaking,
      dotsDrill,
      setDotsDrill,
    }),
    [
      walk,
      walkDone,
      startWalk,
      stepWalk,
      stopWalk,
      recallGrades,
      gradeRecall,
      recallReview.refusal,
      narrating,
      narrationSpeaking,
      dotsDrill,
      setDotsDrill,
    ],
  );

  return (
    <MemoryRoomStudyContext.Provider value={value}>
      <MemoryRoomStudyActivityContext.Provider value={activityValue}>
        {children}
        {immersive && active ? <MemoryRoomImmersive /> : null}
        {/* Over the immersive layer the sheet mounts INSIDE it (see
            MemoryRoomImmersive) — a body portal would sit invisible outside a
            native-fullscreened element. */}
        {helpOpen && active && !immersive ? <MemoryRoomStudyHelp /> : null}
        {languageQuizOpen && active ? (
          <Suspense fallback={null}>
            <MemoryLanguageQuizDialog
              onClose={() => setLanguageQuizOpen(false)}
              onHideToday={hideLanguageQuizToday}
            />
          </Suspense>
        ) : null}
      </MemoryRoomStudyActivityContext.Provider>
    </MemoryRoomStudyContext.Provider>
  );
}

export function MemoryRoomStudyProvider({
  subject,
  rooms,
  room,
  roomIndex,
  scene,
  onStepRoom = null,
  withSolution = 'eager',
  pageHref = null,
  active = true,
  controls = DEFAULT_CONTROLS,
  autoOpenLanguageQuiz = false,
  defaultCodeOpen = false,
  onFocusSolution = null,
  annotationsOnOpen = 'remembered',
  children,
}: Readonly<{
  subject: MemoryRoomStudySubject;
  rooms: readonly ProblemMemoryRoom[];
  room: ProblemMemoryRoom | null;
  roomIndex: number;
  scene: MemoryRoomSceneSpec;
  onStepRoom?: ((delta: number) => void) | null;
  withSolution?: MemoryRoomSolutionPolicy;
  /** Link to this room on `/learn/memory-rooms`, for hosts that are not it. */
  pageHref?: string | null;
  /** False while the host is closed: no study keys, no full-plate layer. */
  active?: boolean;
  /**
   * Which controls this host offers right now. The keys follow: `r` does
   * nothing where there is no Recall panel to answer in, `f` nothing while a
   * comparison holds the body. Defaults to everything.
   */
  controls?: readonly MemoryRoomStudyControl[];
  /**
   * Whether offering Spatial also opens the City Decoder on mount. Rooms stay
   * on the painting; Spatial opens the quiz on demand. A host that still
   * wants the arrival prompt opts in here.
   */
  autoOpenLanguageQuiz?: boolean;
  /**
   * Whether the solution starts expanded. The page passes true — its code
   * pane is the layout's second column; the dialog and full-plate drawer keep
   * the closed default so `c` opens them on request.
   */
  defaultCodeOpen?: boolean;
  /** When set, `c` and clue jumps land here instead of toggling a code pane. */
  onFocusSolution?: (() => void) | null;
  /**
   * `hidden` opens the painting clean: the dots stay off until the learner
   * asks for them, and the plate signals that they are there instead. What
   * they choose lasts while this host is mounted (paging paintings or doors
   * keeps it) and is also saved as their preference, so a view that reads the
   * preference — a comparison, which has no toggle of its own — follows the
   * learner's last explicit choice. `remembered` reads and writes only the
   * preference, for hosts that open on the learner's last setting.
   */
  annotationsOnOpen?: 'remembered' | 'hidden';
  children: ReactNode;
}>) {
  const [rememberedAnnotations, setRememberedAnnotations] = useAnnotationsPref();
  const [sessionAnnotations, setSessionAnnotations] = useState(false);
  const annotations = annotationsOnOpen === 'hidden' ? sessionAnnotations : rememberedAnnotations;
  const setHiddenFirstAnnotations = useCallback(
    (on: boolean) => {
      setSessionAnnotations(on);
      setRememberedAnnotations(on);
    },
    [setRememberedAnnotations],
  );
  const setAnnotations =
    annotationsOnOpen === 'hidden' ? setHiddenFirstAnnotations : setRememberedAnnotations;
  // Narration off takes `n` and its help row with it, not just the button.
  const narrationEnabled = useNarrationEnabled();
  const offered = useMemo(
    () => (narrationEnabled ? controls : controls.filter((control) => control !== 'narrate')),
    [controls, narrationEnabled],
  );

  // `theme.css` holds every `.highlighted-code` rule and the `--ink`/`--panel`
  // aliases the decoder overlay reads. It is deferred, and its only other
  // caller is the workspace — a study opened from anywhere else has to ask,
  // but only once it is actually on screen: a closed dialog must not fetch
  // the studio stylesheet for every lesson page that carries its button.
  useEffect(() => {
    if (active) void ensureThemeShellCssLoaded();
  }, [active]);

  // Lives here rather than in the study context because the dots it hides are
  // governed one level up, at the scene provider.
  const [dotsDrill, setDotsDrill] = useState(false);

  return (
    <MemoryRoomSceneProvider
      spec={scene}
      cluesVisible={annotations}
      onCluesVisibleChange={setAnnotations}
      // The drill's whole question is where the dots go, so it SEALS them
      // rather than turning them off: off still ghosts whatever the learner
      // points at, and the rail lists every cue by name. The stored preference
      // is untouched and comes straight back on exit — hiding the dots is the
      // drill's doing, not a setting anyone chose.
      dotsSealed={dotsDrill}
    >
      <StudyContext
        subject={subject}
        rooms={rooms}
        room={room}
        roomIndex={roomIndex}
        scene={scene}
        onStepRoom={onStepRoom}
        annotations={annotations}
        setAnnotations={setAnnotations}
        withSolution={withSolution}
        pageHref={pageHref}
        active={active}
        controls={offered}
        autoOpenLanguageQuiz={autoOpenLanguageQuiz}
        defaultCodeOpen={defaultCodeOpen}
        dotsDrill={dotsDrill}
        setDotsDrill={setDotsDrill}
        onFocusSolution={onFocusSolution}
      >
        {children}
      </StudyContext>
    </MemoryRoomSceneProvider>
  );
}
