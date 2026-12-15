import { useMemo } from 'react';
import { useLiveCatalog } from '@/content/catalogStore';
import type { Difficulty } from '@/content/types';
import { ProblemAnimationOpenButton } from '@/surfaces/learning/panels/problem/ProblemAnimationOpenButton';
import { ProblemDojoLaunchers } from '@/surfaces/learning/learn/problems/ProblemRecallDojo';

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'] as const satisfies readonly Difficulty[];

/** A door carries whatever the room spec wrote; only the catalog's own three ranks pass. */
function catalogDifficulty(value: string | undefined): Difficulty | undefined {
  return DIFFICULTIES.find((candidate) => candidate === value);
}

/**
 * Compact animation + dojo launchers for a memory-room door.
 * Hidden when the catalog has no item, no animation, and no dojo.
 */
export function MemoryRoomProblemLaunches({
  itemId,
  pluginId,
  title,
  difficulty,
  className = '',
}: Readonly<{
  itemId: string;
  pluginId?: string | undefined;
  title: string;
  difficulty?: string | undefined;
  className?: string;
}>) {
  const catalog = useLiveCatalog();
  const item = catalog.getItem(itemId) ?? (pluginId ? catalog.getItem(pluginId) : undefined);
  const dojoItem = useMemo(() => {
    if (item) return item;
    const rank = catalogDifficulty(difficulty);
    return {
      id: itemId,
      pluginId: pluginId ?? itemId,
      title,
      ...(rank ? { difficulty: rank } : {}),
    };
  }, [difficulty, item, itemId, pluginId, title]);

  return (
    <div className={`mroom-launches ${className}`.trim()}>
      {item ? <ProblemAnimationOpenButton item={item} className="mroom-launches__anim" /> : null}
      <ProblemDojoLaunchers item={dojoItem} />
    </div>
  );
}
