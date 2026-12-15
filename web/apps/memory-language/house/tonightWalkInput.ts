import { useMemo } from 'react';
import {
  MEMORY_ROOM_HOUSE_SCORE_ID,
  drillWeakness,
  useDrillLog,
  useRecallLog,
} from '../rooms/house';

/**
 * The two bands `buildTonightsWalk` needs, derived from the same logs the
 * planner already reads. Shared so the foyer queue and the House drawer plan
 * cannot disagree about who is shaky or who has been visited.
 */
export function useTonightWalkInput(): {
  weakness: ReadonlyMap<string, number>;
  visited: ReadonlySet<string>;
} {
  const recallLog = useRecallLog();
  const drillLog = useDrillLog();
  return useMemo(() => {
    const weak = new Map<string, number>();
    for (const [itemId, scores] of Object.entries(drillLog)) {
      if (itemId === MEMORY_ROOM_HOUSE_SCORE_ID) continue;
      const shaky = drillWeakness(scores);
      if (shaky !== null) weak.set(itemId, shaky);
    }
    const seen = new Set<string>([...weak.keys()]);
    for (const [itemId, attempts] of Object.entries(recallLog)) {
      if (attempts.length) seen.add(itemId);
    }
    return { weakness: weak, visited: seen };
  }, [drillLog, recallLog]);
}
