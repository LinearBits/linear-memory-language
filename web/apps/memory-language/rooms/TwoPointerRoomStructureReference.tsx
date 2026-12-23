import './two-pointer-room-structure-reference.css';

import {
  TWO_POINTER_SECOND_SOLUTION_STRUCTURES,
  type TwoPointerMemoryEntry,
} from '@/shell/memoryLanguageContentSeam';
import { palaceMemorySceneAssetPath } from '@/lib/memory/palaceMemorySceneAssets';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';

export function TwoPointerRoomStructureReference({
  family,
  room,
  compact = false,
  embedded = false,
}: Readonly<{
  family: TwoPointerMemoryEntry | undefined;
  room: ProblemMemoryRoom | null;
  compact?: boolean;
  embedded?: boolean;
}>) {
  if (!family || !room || room.kind !== 'problem') {
    return null;
  }
  const extra = room.approachId
    ? (TWO_POINTER_SECOND_SOLUTION_STRUCTURES[family.id]?.[room.approachId] ?? [])
    : [];
  const assets = [...new Set([...family.structures, ...extra])].flatMap((id) => {
    const src = palaceMemorySceneAssetPath(id);
    return src ? [{ id, src, extra: extra.includes(id) }] : [];
  });
  if (!assets.length) return null;
  return (
    <section
      className="mroom-structure-reference"
      aria-label={`Data structure references for ${family.title}`}
      data-compact={compact ? 'true' : 'false'}
      data-embedded={embedded ? 'true' : 'false'}
    >
      <span>Structure reference</span>
      {assets.map(({ id, src, extra: working }) => (
        <figure key={id}>
          <img
            src={src}
            alt={`${id.replaceAll('-', ' ')} structure`}
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            {id === 'binary-search-tree' && family.level === 0
              ? 'Tree parent links · ordering unused'
              : id.replaceAll('-', ' ')}
            {working ? ' · second-solution working structure' : ''}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
