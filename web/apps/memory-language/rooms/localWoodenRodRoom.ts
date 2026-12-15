import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';

export const WOODEN_ROD_ROOM_ID = 'problem-alternate-wooden-rods-v2-2026-10-25';
export const WOODEN_ROD_TURN =
  'The longer rod shadows overhang the nine-unit channel, so Ness holds the left jaw fixed and draws the right jaw inward until the two- and seven-unit shadows fit exactly.';

export function localWoodenRodRoom(itemId: string, label: string): ProblemMemoryRoom | null {
  if (!import.meta.env.DEV || import.meta.env.MODE === 'test' || itemId !== 'two-sum-sorted')
    return null;
  const imagePath = '/assets/memory-scene-previews/two-sum-sorted-wooden-rods-v2-2026-10-25.webp';
  return {
    id: WOODEN_ROD_ROOM_ID,
    kind: 'problem',
    sceneId: 'problem',
    name: label,
    variant: 'Wooden Rods Preview',
    blurb: WOODEN_ROD_TURN,
    imageLogicalPath: imagePath,
    imageAssetKey: imagePath,
    imageWidth: 1376,
    imageHeight: 768,
    imageUrl: imagePath,
    gifUrl: null,
    videoUrl: null,
  };
}
