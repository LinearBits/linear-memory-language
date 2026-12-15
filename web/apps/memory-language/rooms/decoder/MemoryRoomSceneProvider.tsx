import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
} from 'react';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';

export type MemoryRoomSceneMode = 'study' | 'recall';

export type MemoryRoomSceneFocus = Readonly<{
  hotspotId?: string;
  characterId?: string;
  factId?: string;
}>;

type MemoryRoomSceneContextValue = Readonly<{
  spec: MemoryRoomSceneSpec | null;
  mode: MemoryRoomSceneMode;
  setMode: (mode: MemoryRoomSceneMode) => void;
  cluesVisible: boolean;
  setCluesVisible: (visible: boolean) => void;
  recallSceneRevealed: boolean;
  revealScene: () => void;
  revealedAnswers: ReadonlySet<number>;
  revealAnswer: (index: number) => void;
  activeFocus: MemoryRoomSceneFocus | null;
  pinnedFocus: MemoryRoomSceneFocus | null;
  previewFocus: (focus: MemoryRoomSceneFocus | null) => void;
  pinFocus: (focus: MemoryRoomSceneFocus) => void;
  clearFocus: () => void;
  markersVisible: boolean;
  /**
   * Which dots the plate should draw right now.
   *
   * `all` when the markers are on. When annotations are OFF and a clue is being
   * hovered or pinned from the panel, `ghost` names that one hotspot only — so
   * pointing still works on a clean plate without the clutter coming back.
   * `none` otherwise.
   */
  visibleHotspots: Readonly<{ kind: 'all' } | { kind: 'ghost'; id: string } | { kind: 'none' }>;
  /**
   * Nothing may reveal where a cue SITS on the plate.
   *
   * Exposed and not merely applied internally, because the dots are not the
   * only thing that draws a position: the cue popover anchors itself to the
   * hotspot's coordinates too, and a seal that only reached `visibleHotspots`
   * left it painting the answer over a drill that was asking for it.
   */
  dotsSealed: boolean;
  isVerified: boolean;
  domId: (kind: 'hotspot' | 'character' | 'fact' | 'panel', id: string) => string;
}>;

type MemoryRoomSceneMetaValue = Omit<
  MemoryRoomSceneContextValue,
  'activeFocus' | 'pinnedFocus' | 'visibleHotspots'
>;

type MemoryRoomSceneFocusValue = Pick<
  MemoryRoomSceneContextValue,
  'activeFocus' | 'pinnedFocus' | 'visibleHotspots'
>;

const MemoryRoomSceneMetaContext = createContext<MemoryRoomSceneMetaValue | null>(null);
const MemoryRoomSceneFocusContext = createContext<MemoryRoomSceneFocusValue | null>(null);

function focusKey(focus: MemoryRoomSceneFocus | null): string {
  if (!focus) return '';
  return `${focus.hotspotId ?? ''}|${focus.characterId ?? ''}|${focus.factId ?? ''}`;
}

export function MemoryRoomSceneProvider({
  spec,
  children,
  cluesVisible: controlledClues,
  onCluesVisibleChange,
  dotsSealed = false,
}: Readonly<{
  spec: MemoryRoomSceneSpec | null;
  children: ReactNode;
  /**
   * Annotations as a controlled preference. A host that remembers the choice
   * across rooms passes both; left undefined the provider keeps its own state
   * and resets it to visible whenever the plate changes.
   */
  cluesVisible?: boolean;
  onCluesVisibleChange?: (visible: boolean) => void;
  /**
   * Nothing may paint a dot, whatever anything else says.
   *
   * `cluesVisible: false` is not enough on its own: a ghost is still drawn for
   * any pointed-at cue, and the rail lists every cue by name — so a host that
   * hides the dots to ASK where they go (the place-the-dots drill) hands the
   * answer back the moment the learner hovers the clue list. One flag, checked
   * before every other rule, is the only version of this that cannot leak.
   */
  dotsSealed?: boolean;
}>) {
  const [mode, setModeState] = useState<MemoryRoomSceneMode>('study');
  const [hoveredFocus, setHoveredFocus] = useState<MemoryRoomSceneFocus | null>(null);
  const [pinnedFocus, setPinnedFocus] = useState<MemoryRoomSceneFocus | null>(null);
  const [ownClues, setOwnClues] = useState(true);
  const controlled = controlledClues !== undefined;
  const cluesVisible = controlled ? controlledClues : ownClues;
  const setCluesVisible = useCallback(
    (visible: boolean) => {
      if (!controlled) setOwnClues(visible);
      onCluesVisibleChange?.(visible);
      // Hiding the dots unmounts the one under the pointer before its
      // pointerleave fires, which would leave it lit as a ghost for no reason.
      if (!visible) setHoveredFocus(null);
    },
    [controlled, onCluesVisibleChange],
  );
  const [recallSceneRevealed, setRecallSceneRevealed] = useState(false);
  const [revealedAnswers, setRevealedAnswers] = useState<ReadonlySet<number>>(new Set());
  const id = useId();
  // Stable for the provider's life: consumers key effects on it, and a fresh
  // closure per value re-ran them on any scene change — the decoder scrolled
  // the pinned card back into view each time the clues were toggled.
  const domId = useCallback<MemoryRoomSceneContextValue['domId']>(
    (kind, valueId) => `${id}-${kind}-${valueId}`,
    [id],
  );

  useEffect(() => {
    setModeState('study');
    if (!controlled) setOwnClues(true);
    setRecallSceneRevealed(false);
    setRevealedAnswers(new Set());
    setHoveredFocus(null);
    setPinnedFocus(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reset on plate change only.
  }, [spec?.key]);

  const setMode = useCallback((nextMode: MemoryRoomSceneMode) => {
    setModeState(nextMode);
    setHoveredFocus(null);
    setPinnedFocus(null);
    if (nextMode === 'recall') {
      setRecallSceneRevealed(false);
      setRevealedAnswers(new Set());
    }
  }, []);

  const revealAnswer = useCallback((index: number) => {
    setRevealedAnswers((current) => new Set([...current, index]));
  }, []);

  const revealScene = useCallback(() => {
    setRecallSceneRevealed(true);
    setRevealedAnswers(new Set([0, 1, 2, 3]));
  }, []);

  const pinFocus = useCallback((focus: MemoryRoomSceneFocus) => {
    setPinnedFocus((current) => (focusKey(current) === focusKey(focus) ? null : focus));
  }, []);

  const clearFocus = useCallback(() => {
    setHoveredFocus(null);
    setPinnedFocus(null);
  }, []);

  /*
   * While the dots are sealed, focusing a cue is refused at the SOURCE rather
   * than filtered at each of the several places that draw one. Every caller —
   * the rail's clue rows and character cards, the sentence strip, the guided
   * walk, the number keys — reaches a cue through these two, and each of them
   * is a way to say "put a marker on that spot" during a drill whose entire
   * question is where that spot is.
   */
  const sealedPreviewFocus = useCallback(
    (focus: MemoryRoomSceneFocus | null) => {
      if (dotsSealed && focus) return;
      setHoveredFocus(focus);
    },
    [dotsSealed],
  );

  const sealedPinFocus = useCallback(
    (focus: MemoryRoomSceneFocus) => {
      if (dotsSealed) return;
      pinFocus(focus);
    },
    [dotsSealed, pinFocus],
  );

  // Local Arrays drafts expose authored cues for review without approving their photo,
  // and so does a served room whose spec is still in test (its badge says unreviewed).
  const isVerified = Boolean(
    spec &&
    spec.verification === 'authored' &&
    (spec.status === 'verified' ||
      spec.publicationState === 'test' ||
      (import.meta.env.DEV &&
        spec.status === 'needs-review' &&
        (spec.assetPath.startsWith('memory-room-drafts/') ||
          spec.assetPath.startsWith('assets/scene-book/')))),
  );
  const markersVisible = Boolean(
    isVerified &&
    spec?.hotspots.length &&
    !dotsSealed &&
    (mode === 'study' ? cluesVisible : recallSceneRevealed),
  );
  const activeFocus = pinnedFocus ?? hoveredFocus;
  const visibleHotspots = useMemo<MemoryRoomSceneContextValue['visibleHotspots']>(() => {
    if (markersVisible) return { kind: 'all' };
    // Sealed outranks every courtesy below, ghosts included.
    if (dotsSealed) return { kind: 'none' };
    // A ghost dot is a study-mode courtesy: in recall the plate is meant to be
    // clean until the learner reveals it, and a pointed-at cue would leak the key.
    if (!isVerified || mode !== 'study' || !spec || !activeFocus) return { kind: 'none' };
    // Exact dot, then fact, then character — a person can perform several cues.
    const ghost =
      (activeFocus.hotspotId &&
        spec.hotspots.find((hotspot) => hotspot.id === activeFocus.hotspotId)) ||
      (activeFocus.factId &&
        spec.hotspots.find((hotspot) => hotspot.factId === activeFocus.factId)) ||
      (activeFocus.characterId &&
        spec.hotspots.find((hotspot) => hotspot.characterId === activeFocus.characterId)) ||
      undefined;
    return ghost ? { kind: 'ghost', id: ghost.id } : { kind: 'none' };
  }, [activeFocus, dotsSealed, isVerified, markersVisible, mode, spec]);

  const metaValue = useMemo<MemoryRoomSceneMetaValue>(
    () => ({
      spec,
      mode,
      setMode,
      cluesVisible,
      setCluesVisible,
      recallSceneRevealed,
      revealScene,
      revealedAnswers,
      revealAnswer,
      previewFocus: sealedPreviewFocus,
      pinFocus: sealedPinFocus,
      clearFocus,
      markersVisible,
      dotsSealed,
      isVerified,
      domId,
    }),
    [
      clearFocus,
      cluesVisible,
      domId,
      dotsSealed,
      isVerified,
      markersVisible,
      mode,
      sealedPinFocus,
      sealedPreviewFocus,
      recallSceneRevealed,
      revealAnswer,
      revealScene,
      revealedAnswers,
      setMode,
      setCluesVisible,
      spec,
    ],
  );

  const focusValue = useMemo<MemoryRoomSceneFocusValue>(
    () => ({
      activeFocus,
      pinnedFocus,
      visibleHotspots,
    }),
    [activeFocus, pinnedFocus, visibleHotspots],
  );

  return (
    <MemoryRoomSceneMetaContext.Provider value={metaValue}>
      <MemoryRoomSceneFocusContext.Provider value={focusValue}>
        {children}
      </MemoryRoomSceneFocusContext.Provider>
    </MemoryRoomSceneMetaContext.Provider>
  );
}

/**
 * Subscribe only to slow-changing room scene metadata and stable callbacks,
 * avoiding re-renders on high-frequency hotspot/card pointer hover.
 */
export function useMemoryRoomSceneMeta(): MemoryRoomSceneMetaValue {
  const meta = useContext(MemoryRoomSceneMetaContext);
  if (!meta) {
    throw new Error('Memory room scene components must be inside MemoryRoomSceneProvider.');
  }
  return meta;
}

export function useMemoryRoomScene(): MemoryRoomSceneContextValue {
  const meta = useContext(MemoryRoomSceneMetaContext);
  const focus = useContext(MemoryRoomSceneFocusContext);
  if (!meta || !focus) {
    throw new Error('Memory room scene components must be inside MemoryRoomSceneProvider.');
  }
  return useMemo(() => ({ ...meta, ...focus }), [meta, focus]);
}
