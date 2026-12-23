/**
 * The guided walk, read aloud — so the learner can keep their eyes on the
 * painting while the room sentence goes by, instead of on the strip.
 *
 * The voice follows the walk, it never leads it: every cue it speaks is
 * already on screen as a chip in the sentence strip, so this adds a channel
 * and replaces none. Nothing here is announced through `aria-live` as well;
 * doubling the page's own text into the synthesiser is how a screen-reader
 * user ends up hearing each cue twice.
 */
import { useCallback, useRef } from 'react';
import { useSpokenLine } from '@/shell/memoryLanguageHostSeam';
import { useReducedMotion } from '@/lib/utils/useReducedMotion';

export function useNarratedWalk({
  enabled,
  line,
  advance,
  walking,
}: Readonly<{
  enabled: boolean;
  /** The cue line to speak — the current walk step's text, or undefined when not walking. */
  line: string | undefined;
  /** Advance the walk. */
  advance: () => void;
  /** A walk step is on screen. */
  walking: boolean;
}>): { speaking: boolean } {
  const reduceMotion = useReducedMotion();
  // The caller holds `advance` steady, but this hook must not depend on that:
  // a re-bound callback reaching the utterance would restart the cue.
  const advanceRef = useRef(advance);
  advanceRef.current = advance;
  const stepOn = useCallback(() => advanceRef.current(), []);

  return useSpokenLine({
    // A walk that has ended — stopped, finished, covered by recall — takes its
    // voice with it in the same render, before the leftover line can be read.
    enabled: enabled && walking,
    line: walking ? line : undefined,
    /**
     * Under reduced motion the voice reads the cue it is standing on and
     * stops. Narration that advances itself is motion by another name: it
     * takes the pace out of the learner's hands, which is the whole of what
     * that setting asks not to happen. The arrows still work; it stays a walk.
     */
    onSpoken: reduceMotion ? undefined : stepOn,
  });
}
