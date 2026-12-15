/**
 * Assembles the decoder spec for one room: the authored sentence from its
 * entitled payload, the operator's dot placements from the annotation mirror, and the
 * plate identity from the catalog manifest.
 *
 * Kept out of the components so the dialog and the Memory Rooms page build
 * scenes the same way — a room that decodes one way in a corner dialog and
 * another way on its own page is two rooms as far as memory is concerned.
 *
 * The decode module is reached through `import()` so the workspace does not
 * pay for decoder code until a room opens. Authored data itself is never part
 * of that chunk: the caller passes the entitlement-checked server payload.
 */
import { useEffect, useMemo, useState } from 'react';
import { memoryRoomPlacements } from '@/lib/memory/memoryRoomAnnotations';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import { useMemoryRoomOverlayVersion } from '@/lib/memory/memoryRoomOverlayStore';
// Leaf modules, not the decoder barrel: this hook is re-exported by the
// memory-room barrel, and the decoder barrel's components and stylesheet would
// follow it into every dialog host that only wants the shell.
import { applyAuthoredHotspots } from '@/surfaces/learning/learn/memory-room/decoder/hotspotPlacement';
import { buildMemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/roomDecodeRegistry';
import type {
  MemoryRoomSceneBase,
  MemoryRoomSceneSpec,
} from '@/surfaces/learning/learn/memory-room/decoder/types';

export type MemoryRoomSceneInput = Readonly<{
  base: MemoryRoomSceneBase;
  itemId: string;
  roomId: string;
  payload: MemoryRoomPayload | null;
  /**
   * False skips the decode (the catalog scene stands in), for a view held
   * mounted only because hooks cannot be conditional — the page's compare side.
   */
  enabled?: boolean | undefined;
}>;

/**
 * Decode a problem's authored room, or null when it has none — a normal state:
 * a quiz or an ordinary reading has no room sentence.
 */
function useAuthoredScene(
  base: MemoryRoomSceneBase,
  payload: MemoryRoomPayload | null,
  enabled: boolean,
): MemoryRoomSceneSpec | null {
  const [decoded, setDecoded] = useState<{
    payload: MemoryRoomPayload;
    scene: MemoryRoomSceneSpec | null;
  } | null>(null);

  useEffect(() => {
    if (!enabled || !payload) {
      setDecoded(null);
      return;
    }
    let cancelled = false;
    void import('@/surfaces/learning/learn/memory-room/decoder/specDecode')
      .then((module) =>
        // A room closed before the decoder chunk arrived must not process its
        // old payload. No published plate means there is nothing
        // for the dots to be right or wrong ABOUT — `legacy` would claim a
        // painting exists and is merely out of date. The stage renders its own
        // "no painting yet" state from the same signal.
        cancelled
          ? null
          : module.memoryRoomSceneSpecFromRoomSpec(
              payload.spec,
              base,
              base.assetKey ? 'legacy' : 'unknown',
              payload.referencedLexicon,
            ),
      )
      .then((scene) => {
        if (!cancelled) setDecoded({ payload, scene });
      })
      .catch(() => {
        // A failed chunk fetch leaves the catalog passport, which is a usable
        // room card rather than an error state.
        if (!cancelled) setDecoded({ payload, scene: null });
      });
    return () => {
      cancelled = true;
    };
    // Keyed on what the decode keeps, not the whole object: `buildMemoryRoomSceneSpec`
    // re-overlays the live `base` on every render, so only the fields that survive
    // that overlay (the room name, the measured-dot plate, the route, the optional
    // labels) can go stale — and `base` re-mints when the payload's turn lands,
    // which must not decode the same plate twice.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- see above.
  }, [
    enabled,
    payload,
    base.key,
    base.assetKey,
    base.roomName,
    base.route,
    base.variantLabel,
    base.difficulty,
  ]);

  // A prior audience or plate must not show its scene while the new payload decodes.
  return decoded?.payload === payload && decoded.scene?.key === base.key ? decoded.scene : null;
}

export function useMemoryRoomSceneSpec({
  base,
  itemId,
  roomId,
  payload,
  enabled = true,
}: MemoryRoomSceneInput): MemoryRoomSceneSpec {
  const authored = useAuthoredScene(base, payload, enabled);
  // Placements are read live from a module map seeded by a fire-and-forget boot
  // fetch. Without this dependency the memo below is computed once, before the
  // mirror lands, and an operator's dots never appear on an already-open page.
  const overlays = useMemoryRoomOverlayVersion();

  return useMemo(() => {
    void overlays;
    const scene = buildMemoryRoomSceneSpec(base, authored);
    return applyAuthoredHotspots(scene, memoryRoomPlacements(itemId, roomId, base.assetKey));
  }, [authored, base, itemId, roomId, overlays]);
}
