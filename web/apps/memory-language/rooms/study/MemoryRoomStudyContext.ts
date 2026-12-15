import { createContext, useContext } from 'react';
import type { CodeVariant } from '@/domain/learn/codeVariants';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import type {
  MemoryRoomHotspot,
  MemoryRoomSceneFact,
  MemoryRoomSceneSpec,
} from '@/surfaces/learning/learn/memory-room/decoder/types';
import type { CueLineMatch } from '@/surfaces/learning/learn/memory-room/study/inferredCode';
import type { MemoryRoomSolution } from '@/surfaces/learning/learn/memory-room/study/memoryRoomSolutions';
import type { MemoryRoomRecallGrade } from '@/surfaces/learning/learn/memory-room/study/recallGrades';
import type { RoomCodeCue } from '@/surfaces/learning/learn/memory-room/study/roomCodeCues';

export type MemoryRoomStudyControl =
  | 'annotations'
  | 'recall'
  | 'immersive'
  | 'code'
  | 'page'
  | 'walk'
  | 'clues'
  | 'language'
  | 'narrate'
  | 'dots-drill';

/**
 * The guided walk: the room sentence read one cue at a time.
 *
 * `index` points into the walkable facts (grammar read order); the provider
 * pins each step's dot so the popover, the rail and the code lines follow.
 */
export type MemoryRoomStudyWalk = Readonly<{
  index: number;
  length: number;
}>;

export type MemoryRoomStudySubject = Readonly<{
  itemId: string;
  pluginId?: string | undefined;
  title: string;
  difficulty?: string | undefined;
  courseTitle?: string | undefined;
  topicTitle?: string | undefined;
  turn?: string | undefined;
}>;

export type MemoryRoomSolutionPolicy = 'eager' | 'on-demand' | 'never';

export type MemoryRoomCueInsight = Readonly<{
  fact: MemoryRoomSceneFact | null;
  hotspot: MemoryRoomHotspot | null;
  code: string | null;
  match: CueLineMatch;
}>;

export type MemoryRoomStudyContextValue = Readonly<{
  subject: MemoryRoomStudySubject;
  rooms: readonly ProblemMemoryRoom[];
  room: ProblemMemoryRoom | null;
  roomIndex: number;
  scene: MemoryRoomSceneSpec;
  onStepRoom: ((delta: number) => void) | null;
  annotations: boolean;
  setAnnotations: (on: boolean) => void;
  immersive: boolean;
  setImmersive: (on: boolean) => void;
  codeOpen: boolean;
  setCodeOpen: (open: boolean) => void;
  solution: MemoryRoomSolution | null;
  /** Re-run a solution read that failed (see `MemoryRoomSolution.unreachable`). */
  retrySolution: () => void;
  variant: CodeVariant | undefined;
  languages: readonly string[];
  lang: string | undefined;
  setLang: (lang: string) => void;
  insight: MemoryRoomCueInsight;
  /**
   * Where each cue's identifiers appear in the current solution, by fact id —
   * computed once per solution text, so pointing at a cue is a lookup.
   */
  cueLines: ReadonlyMap<string, CueLineMatch>;
  codeCues: ReadonlyMap<number, RoomCodeCue>;
  codeCuePreview: RoomCodeCue | null;
  previewCodeCue: (line: number | null) => void;
  requestSolution: () => void;
  revealLine: (line: number) => void;
  registerCodePane: (id: symbol, reveal: ((line: number) => void) | null) => void;
  controls: readonly MemoryRoomStudyControl[];
  pageHref: string | null;
  /** The keyboard cheat-sheet layer. */
  helpOpen: boolean;
  setHelpOpen: (open: boolean) => void;
  /** The City Decoder quiz layered over this study surface. */
  languageQuizOpen: boolean;
  setLanguageQuizOpen: (open: boolean) => void;
  /** Host hook for `c` and "show in solution" — the page lands on Code. */
  focusSolution: () => void;
  /** True when `c` selects Code instead of folding a code pane. */
  focusesSolution: boolean;
}>;

export const MemoryRoomStudyContext = createContext<MemoryRoomStudyContextValue | null>(null);

export function useMemoryRoomStudy(): MemoryRoomStudyContextValue {
  const context = useContext(MemoryRoomStudyContext);
  if (!context) {
    throw new Error('Memory room study components must be inside MemoryRoomStudyProvider.');
  }
  return context;
}

/**
 * The walk and recall-grading state, split from the main context on purpose:
 * both change on every step/grade, and folding them into the main value
 * re-rendered every consumer (the code pane's syntax highlighter included)
 * on every arrow-key press or grade click, even the ones that show neither.
 */
export type MemoryRoomStudyActivityContextValue = Readonly<{
  /** The guided walk through the room sentence; null while not walking. */
  walk: MemoryRoomStudyWalk | null;
  /** The beat after the last cue: sentence read, recall handoff on offer. */
  walkDone: boolean;
  startWalk: (index?: number) => void;
  /** Step the walk; past either end it stops. */
  stepWalk: (delta: number) => void;
  stopWalk: () => void;
  /**
   * This recall session's verdicts, one per probe prompt. Owned here, not by
   * the Recall tab — the tab unmounts on a tab switch and a session must not.
   */
  recallGrades: readonly (MemoryRoomRecallGrade | null)[];
  gradeRecall: (index: number, verdict: MemoryRoomRecallGrade) => void;
  /** Why the server refused this room's last recall rating (it was not saved), or null. */
  recallRefusal: string | null;
  /**
   * Reading the room sentence aloud while the walk steps itself. Session
   * state, deliberately not persisted: a study surface that starts talking on
   * load is one nobody opens twice.
   */
  narrating: boolean;
  setNarrating: (on: boolean) => void;
  /** A cue is being spoken right now. */
  narrationSpeaking: boolean;
  /**
   * The place-the-dots drill, which hides every dot and asks the learner to
   * put them back. Lives beside the walk because it is the same kind of
   * state — a mode over the plate, cleared by all the same events.
   */
  dotsDrill: boolean;
  setDotsDrill: (on: boolean) => void;
}>;

export const MemoryRoomStudyActivityContext =
  createContext<MemoryRoomStudyActivityContextValue | null>(null);

export function useMemoryRoomStudyActivity(): MemoryRoomStudyActivityContextValue {
  const context = useContext(MemoryRoomStudyActivityContext);
  if (!context) {
    throw new Error('Memory room study components must be inside MemoryRoomStudyProvider.');
  }
  return context;
}
