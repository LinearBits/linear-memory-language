import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  hideMemoryLanguageQuizToday,
  isMemoryLanguageQuizHiddenToday,
} from '@/lib/memory/memoryLanguageQuizPrompt';
import {
  closeOverlay,
  openOverlay,
  readOverlayParam,
  useOverlayClaim,
} from '@/lib/navigation/overlayRoute';
import type { MemoryRoomSceneFocus } from '../decoder/MemoryRoomSceneProvider';
import type { MemoryRoomStudyControl, MemoryRoomStudyWalk } from './MemoryRoomStudyContext';

export function useHiddenFirstAnnotations(
  annotationsOnOpen: 'remembered' | 'hidden',
  rememberedAnnotations: boolean,
  setRememberedAnnotations: (on: boolean) => void,
) {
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
  return { annotations, setAnnotations };
}

export const DEFAULT_STUDY_CONTROLS: readonly MemoryRoomStudyControl[] = [
  'annotations',
  'walk',
  'narrate',
  'dots-drill',
  'recall',
  'immersive',
  'code',
  'page',
];

export const DEFAULT_UNGRADED_RECALL = [null, null, null, null] as const;

export function buildLanguageList(variants: readonly { lang?: string | null }[]): string[] {
  const set = new Set<string>();
  for (const candidate of variants) {
    const lang = (candidate.lang ?? '').toLowerCase();
    if (lang) set.add(lang);
  }
  return Array.from(set);
}
import { focusFor, focusMatches, humanizeSlot, orderedFacts, relatedHotspot } from './studyFocus';
import { useNarratedWalk } from './useNarratedWalk';

/** `?quiz=` value for the City Decoder opened over a room by its Spatial control. */
const SPATIAL_QUIZ = 'spatial';

export function useStudyLanguageQuiz(
  active: boolean,
  offersLanguage: boolean,
  autoOpenLanguageQuiz: boolean,
) {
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

  useEffect(() => {
    if (!active) setLanguageQuizPrompted(false);
  }, [active]);

  return { languageQuizOpen, setLanguageQuizOpen, hideLanguageQuizToday };
}

export function useCodePaneRegistry() {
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
  const clearPendingLine = useCallback(() => {
    pendingLineRef.current = null;
  }, []);

  return { registerCodePane, revealLine, clearPendingLine };
}

export function useCodeCuePreview<T>({
  active,
  mode,
  immersive,
  itemId,
  roomId,
  source,
  codeCues,
}: Readonly<{
  active: boolean;
  mode: 'study' | 'recall';
  immersive: boolean;
  itemId: string;
  roomId: string | undefined;
  source: string | undefined;
  codeCues: ReadonlyMap<number, T>;
}>) {
  const [codeCuePointer, setCodeCuePointer] = useState<{
    itemId: string;
    roomId: string;
    source: string;
    line: number;
  } | null>(null);
  const previewCodeCue = useCallback(
    (line: number | null) => {
      setCodeCuePointer((current) => {
        if (line === null || !roomId || !source) return null;
        if (
          current?.itemId === itemId &&
          current.roomId === roomId &&
          current.source === source &&
          current.line === line
        )
          return current;
        return { itemId, roomId, source, line };
      });
    },
    [itemId, roomId, source],
  );
  const codeCuePreview =
    active &&
    mode === 'study' &&
    !immersive &&
    codeCuePointer?.itemId === itemId &&
    codeCuePointer.roomId === roomId &&
    codeCuePointer.source === source
      ? (codeCues.get(codeCuePointer.line) ?? null)
      : null;
  useEffect(() => setCodeCuePointer(null), [active, immersive, mode, roomId, itemId, source]);
  return { codeCuePreview, previewCodeCue };
}

export function resolveStudyInsight<
  TFact extends { id: string; code?: string | undefined },
  THotspot extends {
    id: string;
    factId?: string | undefined;
    characterId?: string | undefined;
    code?: string | undefined;
  },
  TMatch extends { lines: readonly number[]; matched: readonly string[] },
>(
  scene: {
    hotspots: readonly THotspot[];
    facts: readonly TFact[];
    cueCodeLanguage?: string | undefined;
  },
  focus: MemoryRoomSceneFocus | null,
  source: string | undefined,
  cueLines: ReadonlyMap<string, TMatch>,
  fallbackMatch: (
    source: string | undefined,
    code: string | null,
    lang: string | undefined,
  ) => TMatch,
): { fact: TFact | null; hotspot: THotspot | null; code: string | null; match: TMatch } {
  if (!focus)
    return {
      fact: null,
      hotspot: null,
      code: null,
      match: { lines: [], matched: [] } as unknown as TMatch,
    };
  const hotspot =
    (focus.hotspotId && scene.hotspots.find((candidate) => candidate.id === focus.hotspotId)) ||
    (focus.factId && scene.hotspots.find((candidate) => candidate.factId === focus.factId)) ||
    (focus.characterId &&
      scene.hotspots.find((candidate) => candidate.characterId === focus.characterId)) ||
    null;
  const factId = focus.factId ?? hotspot?.factId;
  const fact = factId ? (scene.facts.find((candidate) => candidate.id === factId) ?? null) : null;
  const code = fact?.code ?? hotspot?.code ?? null;
  const match =
    (fact && cueLines.get(fact.id)) ?? fallbackMatch(source, code, scene.cueCodeLanguage);
  return { fact, hotspot, code, match };
}

export function useStudyWalk({
  scene,
  mode,
  setMode,
  dotsDrill,
  setDotsDrill,
  isVerified,
  walkOffered,
  codeOpen,
  pinnedFocus,
  pinFocus,
  clearFocus,
  cueLines,
  revealLine,
  narrating,
  setNarrating,
  clearPendingLine,
}: Readonly<{
  scene: Parameters<typeof orderedFacts>[0] &
    Parameters<typeof relatedHotspot>[0] & { key: string };
  mode: 'study' | 'recall';
  setMode: (mode: 'study' | 'recall') => void;
  dotsDrill: boolean;
  setDotsDrill: (on: boolean) => void;
  isVerified: boolean;
  walkOffered: boolean;
  codeOpen: boolean;
  pinnedFocus: MemoryRoomSceneFocus | null;
  pinFocus: (focus: MemoryRoomSceneFocus) => void;
  clearFocus: () => void;
  cueLines: ReadonlyMap<string, { lines: readonly number[] }>;
  revealLine: (line: number) => void;
  narrating: boolean;
  setNarrating: (on: boolean) => void;
  clearPendingLine: () => void;
}>) {
  const [walkState, setWalkState] = useState<
    { key: string; index: number } | { key: string; done: true } | null
  >(null);
  const sceneKey = scene.key;
  const walkIndex =
    walkState && 'index' in walkState && walkState.key === sceneKey ? walkState.index : null;
  const walkDone = Boolean(walkState && 'done' in walkState && walkState.key === sceneKey);
  const walkFacts = useMemo(() => orderedFacts(scene), [scene]);

  const startWalk = useCallback(
    (index = 0) => {
      if (dotsDrill) return;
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
        return next >= walkFacts.length
          ? { key: sceneKey, done: true }
          : { key: sceneKey, index: next };
      });
    },
    [sceneKey, walkFacts.length],
  );

  const wasWalkingRef = useRef(false);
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
    if (!focusMatches(pinnedFocus, focus)) pinFocus(focus);
    if (!codeOpen) return;
    const first = cueLines.get(fact.id)?.lines[0];
    if (first !== undefined) revealLine(first);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- pin on step, not on every focus echo.
  }, [walkIndex, walkFacts, scene, cueLines, codeOpen]);

  useEffect(() => {
    if (mode === 'study' && walkOffered && isVerified) return;
    setWalkState(null);
    setNarrating(false);
    setDotsDrill(false);
  }, [isVerified, mode, setDotsDrill, setNarrating, walkOffered]);

  useEffect(() => {
    setWalkState(null);
    setNarrating(false);
    setDotsDrill(false);
    clearPendingLine();
  }, [clearPendingLine, sceneKey, setDotsDrill, setNarrating]);

  const walk = useMemo<MemoryRoomStudyWalk | null>(
    () => (walkIndex === null ? null : { index: walkIndex, length: walkFacts.length }),
    [walkFacts.length, walkIndex],
  );

  const walkApi = useRef({ startWalk, stepWalk, stopWalk });
  walkApi.current = { startWalk, stepWalk, stopWalk };

  useEffect(() => {
    if (!dotsDrill) return;
    clearFocus();
  }, [clearFocus, dotsDrill]);

  const walkFact = walkIndex === null ? undefined : walkFacts[walkIndex];
  const walkLine = walkFact ? `${humanizeSlot(walkFact.slot)}: ${walkFact.value}` : undefined;
  const stepForward = useCallback(() => walkApi.current.stepWalk(1), []);
  const { speaking: narrationSpeaking } = useNarratedWalk({
    enabled: narrating,
    line: walkLine,
    advance: stepForward,
    walking: walkIndex !== null,
  });

  return {
    walk,
    walkIndex,
    walkDone,
    walkLength: walkFacts.length,
    walkApi,
    startWalk,
    stopWalk,
    stepWalk,
    narrationSpeaking,
  };
}
