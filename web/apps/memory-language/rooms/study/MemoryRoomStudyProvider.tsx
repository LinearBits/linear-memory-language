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
import { loadMemoryLanguageQuizDialog } from '@/lib/memory/memoryLanguageQuizHost';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import {
  useNarrationEnabled,
  usePersonalizationAccess,
  useProgrammingLanguage,
} from '@/shell/memoryLanguageHostSeam';
import { useFeatureFlag } from '@/platform/config/useSiteConfigFeatures';
import { MemoryRoomSceneProvider, useMemoryRoomScene } from '../decoder/MemoryRoomSceneProvider';
import type { MemoryRoomSceneSpec } from '@/shell/memoryLanguageRoomSeam';
import {
  comparableSolutionVariants,
  type CueLineMatch,
  cueTokens,
  matchCueLines,
  type MemoryRoomRecallGrade,
  pickComparableVariant,
  recordRecallAttempt,
  removeRecallAttempt,
  roomCodeCuesFor,
  useMemoryRoomRecallReview,
  useMemoryRoomSolution,
} from '@/shell/memoryLanguageStudySeam';
import { MemoryRoomImmersive } from './MemoryRoomImmersive';
import { MemoryRoomStudyHelp } from './MemoryRoomStudyHelp';
import { ensureThemeShellCssLoaded } from '@/shell/memoryLanguageUiSeam';
import {
  MemoryRoomStudyActivityContext,
  MemoryRoomStudyContext,
  type MemoryRoomCueInsight,
  type MemoryRoomSolutionPolicy,
  type MemoryRoomStudyActivityContextValue,
  type MemoryRoomStudyContextValue,
  type MemoryRoomStudyControl,
  type MemoryRoomStudySubject,
} from './MemoryRoomStudyContext';
import { useMemoryRoomStudyKeys } from './useMemoryRoomStudyKeys';
import { useAnnotationsPref, useCodeLanguagePref } from './studyPrefs';
import {
  DEFAULT_STUDY_CONTROLS,
  DEFAULT_UNGRADED_RECALL,
  buildLanguageList,
  resolveStudyInsight,
  useCodeCuePreview,
  useCodePaneRegistry,
  useHiddenFirstAnnotations,
  useStudyLanguageQuiz,
  useStudyWalk,
} from './useStudyWalk';

export {
  type MemoryRoomSolutionPolicy,
  type MemoryRoomStudyControl,
  type MemoryRoomStudySubject,
} from './MemoryRoomStudyContext';

type AppRuntime = ReturnType<typeof useAppRuntime>;

function createLazyQuizDialog(runtime: AppRuntime) {
  return lazy(() => loadMemoryLanguageQuizDialog(runtime));
}

type LazyQuizDialog = ReturnType<typeof createLazyQuizDialog>;

const lazyQuizDialogCache = new WeakMap<AppRuntime, LazyQuizDialog>();

function getLazyQuizDialog(runtime: AppRuntime): LazyQuizDialog {
  let cached = lazyQuizDialogCache.get(runtime);
  if (!cached) {
    cached = createLazyQuizDialog(runtime);
    lazyQuizDialogCache.set(runtime, cached);
  }
  return cached;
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
  const runtime = useAppRuntime();
  const MemoryLanguageQuizDialog = getLazyQuizDialog(runtime);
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
  const { languageQuizOpen, setLanguageQuizOpen, hideLanguageQuizToday } = useStudyLanguageQuiz(
    active,
    offersLanguage,
    autoOpenLanguageQuiz,
  );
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
  const languages = useMemo(
    () =>
      solution
        ? buildLanguageList(comparableSolutionVariants(solution.variants, room?.approachId))
        : [],
    [room?.approachId, solution],
  );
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
  const { codeCuePreview, previewCodeCue } = useCodeCuePreview({
    active,
    mode,
    immersive,
    itemId: subject.itemId,
    roomId: room?.id,
    source: variant?.text,
    codeCues,
  });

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

  const insight = useMemo<MemoryRoomCueInsight>(
    () =>
      resolveStudyInsight(scene, activeFocus, variant?.text, cueLines, (source, code, lang) =>
        matchCueLines(source, cueTokens(code, lang)),
      ),
    [activeFocus, cueLines, scene, variant?.text],
  );

  const { registerCodePane, revealLine, clearPendingLine } = useCodePaneRegistry();

  const hasDots = Boolean(isVerified && scene.hotspots.length);

  /**
   * The recall grades live HERE, not in the rail's Recall tab: the tab
   * unmounts whenever another tab is visited, and a grading session that
   * resets on remount splits one attempt into two log records and forgets
   * verdicts already given. One session, one start time, one record.
   */
  const [recallGrades, setRecallGrades] = useState<readonly (MemoryRoomRecallGrade | null)[]>(DEFAULT_UNGRADED_RECALL);
  const recallGradesRef = useRef<readonly (MemoryRoomRecallGrade | null)[]>(DEFAULT_UNGRADED_RECALL);
  const recallSessionAt = useRef(0);
  const recallReview = useMemoryRoomRecallReview(subject.itemId);
  useEffect(() => {
    if (mode !== 'recall') return;
    recallSessionAt.current = Date.now();
    recallGradesRef.current = DEFAULT_UNGRADED_RECALL;
    setRecallGrades(DEFAULT_UNGRADED_RECALL);
  }, [mode, subject.itemId]);
  const gradeRecall = useCallback(
    (index: number, verdict: MemoryRoomRecallGrade) => {
      if (recallSessionAt.current === 0) recallSessionAt.current = Date.now();
      const next = recallGradesRef.current.map((held, at) => (at === index ? (held === verdict ? null : verdict) : held));
      recallGradesRef.current = next;
      setRecallGrades(next);
      const attempt = { at: recallSessionAt.current, grades: next };
      if (next.some(Boolean)) {
        recordRecallAttempt(subject.itemId, attempt, savePersonalization);
        if (savePersonalization) recallReview.review(attempt); // Also the room's FSRS review.
      } else removeRecallAttempt(subject.itemId, recallSessionAt.current, savePersonalization);
    },
    [recallReview.review, savePersonalization, subject.itemId],
  );

  const {
    walk,
    walkIndex,
    walkDone,
    walkLength,
    walkApi,
    startWalk,
    stopWalk,
    stepWalk,
    narrationSpeaking,
  } = useStudyWalk({
    scene,
    mode,
    setMode,
    dotsDrill,
    setDotsDrill,
    isVerified,
    walkOffered: controls.includes('walk'),
    codeOpen,
    pinnedFocus,
    pinFocus,
    clearFocus,
    cueLines,
    revealLine,
    narrating,
    setNarrating,
    clearPendingLine,
  });

  useMemoryRoomStudyKeys({
    active,
    snapshot: {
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
      walkLength,
      narrating,
      dotsDrill,
      scene,
    },
    walkApi,
    clearFocus,
    focusSolution,
    hasFocusSolution: Boolean(onFocusSolution),
    pinFocus,
    setAnnotations,
    setCodeOpen,
    setDotsDrill,
    setHelpOpen,
    setMode,
    setNarrating,
    toggleImmersive,
  });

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
    stopWalk();
    setHelpOpen(false);
    setNarrating(false);
    setDotsDrill(false);
  }, [active, setDotsDrill, stopWalk]);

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
          <Suspense
            fallback={
              <span className="sr-only" role="status">
                Loading quiz…
              </span>
            }
          >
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
  controls = DEFAULT_STUDY_CONTROLS,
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
  const { annotations, setAnnotations } = useHiddenFirstAnnotations(
    annotationsOnOpen,
    rememberedAnnotations,
    setRememberedAnnotations,
  );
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
