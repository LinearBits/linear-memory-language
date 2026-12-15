import {
  buildMemoryRoomSceneSpec,
  MemoryRoomSceneExplorer,
  MemoryRoomSceneProvider,
} from './decoder';
import type { MemoryRoomKeySpec } from '@/lib/memory/memoryRoomHost';

export function MemoryRoomExpandedKeyExplorer({ spec }: { spec: MemoryRoomKeySpec }) {
  const scene = buildMemoryRoomSceneSpec({
    key: spec.key,
    assetPath: spec.assetPath ?? spec.key,
    ...(spec.assetKey ? { assetKey: spec.assetKey } : {}),
    title: spec.title,
    roomName: spec.roomName,
    kindLabel: spec.kindLabel,
    encoding: spec.encoding,
    ...(spec.route ? { route: spec.route } : {}),
    ...(spec.variantLabel ? { variantLabel: spec.variantLabel } : {}),
    ...(spec.ordinal ? { ordinal: spec.ordinal } : {}),
    ...(spec.total ? { total: spec.total } : {}),
    ...(spec.difficulty ? { difficulty: spec.difficulty } : {}),
    ...(spec.hasMotion !== undefined ? { hasMotion: spec.hasMotion } : {}),
    ...(spec.imageWidth !== undefined ? { imageWidth: spec.imageWidth } : {}),
    ...(spec.imageHeight !== undefined ? { imageHeight: spec.imageHeight } : {}),
  });

  return (
    <MemoryRoomSceneProvider spec={scene}>
      <MemoryRoomSceneExplorer />
    </MemoryRoomSceneProvider>
  );
}
