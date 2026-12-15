/**
 * The Build steps in the learner's own solution language.
 *
 * Depth rooms author their steps in Go. For Java and Python the generator
 * (scripts/generators/build-depth-room-language-steps.mts) derives each room's
 * steps from that language's reference solution and commits them as lazy
 * shards; this module loads a room's shard off the boot path and decides, step
 * by step, which language the Build rung shows. Anything short of a complete,
 * checked translation keeps the authored Go steps — labelled as Go.
 */
import { useEffect, useState } from 'react';
import { DEPTH_ROOM_LANGUAGE_STEP_SHARDS } from '@/content/_generated/depthRoomLanguageSteps';
import { hasOwn } from '@/lib/runtime/hasOwn';
import {
  checkLanguageSteps,
  depthRoomStepShard,
  type StepLanguage,
} from '@/surfaces/learning/learn/memory-room/study/languageStepCheck';

/** One room's translated steps for one problem: language → fact id → snippet. */
export type DepthRoomLanguageSteps = Readonly<
  Partial<Record<StepLanguage, Readonly<Record<string, string>>>>
>;

function loadDepthRoomLanguageSteps(
  roomId: string,
  contentId: string,
): Promise<DepthRoomLanguageSteps | null> {
  const load = DEPTH_ROOM_LANGUAGE_STEP_SHARDS[depthRoomStepShard(roomId)];
  if (!load) return Promise.resolve(null);
  return load().then(({ DEPTH_ROOM_LANGUAGE_STEPS: rooms }) => {
    const room = hasOwn(rooms, roomId) ? rooms[roomId] : undefined;
    return room && hasOwn(room, contentId) ? (room[contentId] ?? null) : null;
  });
}

/**
 * A room's translated steps for the problem its solution pane loads, or null
 * while the shard loads and for a room with none.
 */
export function useDepthRoomLanguageSteps(
  roomId: string | null | undefined,
  contentId: string,
): DepthRoomLanguageSteps | null {
  const key = roomId ? `${roomId}\0${contentId}` : null;
  const [loaded, setLoaded] = useState<{ key: string; steps: DepthRoomLanguageSteps | null }>();
  useEffect(() => {
    if (!key || !roomId) return;
    let cancelled = false;
    loadDepthRoomLanguageSteps(roomId, contentId).then(
      (steps) => {
        if (!cancelled) setLoaded({ key, steps });
      },
      () => {
        // A shard that fails to load is the same as no translation: Go stays.
        if (!cancelled) setLoaded({ key, steps: null });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [contentId, key, roomId]);
  return loaded && loaded.key === key ? loaded.steps : null;
}

type ChoiceStep = Readonly<{ fact: Readonly<{ id: string }>; snippet: string | null }>;

export type BuildStepChoice = Readonly<{
  /** The language the steps are shown in; null for prose cues. */
  language: string | null;
  /** Fact id → snippet when the steps are translated; null keeps the authored code. */
  snippets: ReadonlyMap<string, string> | null;
}>;

/**
 * Which language the Build steps are shown in. The learner's language wins
 * only when every step that shows code has a translation, and — once the
 * solution has loaded in that language — every translated line is still in it,
 * in order. Otherwise the authored steps stay, in their own language.
 */
export function chooseBuildStepLanguage({
  steps,
  authored,
  wanted,
  translations,
  solution,
}: Readonly<{
  steps: readonly ChoiceStep[];
  /** The language the steps are authored in (`buildStepLanguage`). */
  authored: string | null;
  /** The learner's solution language. */
  wanted: string | undefined;
  translations: DepthRoomLanguageSteps | null;
  /** The solution text in the pane, once loaded. */
  solution: Readonly<{ lang?: string | undefined; text: string }> | undefined;
}>): BuildStepChoice {
  const fallback = { language: authored, snippets: null };
  const language = wanted?.toLowerCase();
  if (authored !== 'go' || (language !== 'java' && language !== 'python')) return fallback;
  const byFact = translations?.[language];
  if (!byFact) return fallback;
  const snippets = new Map<string, string>();
  for (const step of steps) {
    if (!step.snippet) continue;
    const translated = hasOwn(byFact, step.fact.id) ? byFact[step.fact.id] : undefined;
    if (!translated) return fallback;
    snippets.set(step.fact.id, translated);
  }
  if (!snippets.size) return fallback;
  if (solution && solution.lang?.toLowerCase() === language) {
    if (checkLanguageSteps([...snippets.values()], solution.text, language).length) return fallback;
  }
  return { language, snippets };
}
