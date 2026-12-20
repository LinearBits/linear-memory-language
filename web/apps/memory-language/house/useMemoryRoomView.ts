/**
 * Everything one open door needs: the paintings hanging in that room, which one
 * the learner picked, and the decoded scene for it.
 *
 * Split out of the components because the page holds two of these at once when
 * comparing, and a comparison is only honest if both sides were assembled the
 * same way.
 */
import { useMemo } from "react";
import { useMemoryRoomOverlayVersion } from "@/lib/memory/memoryRoomOverlayStore";
import { hasPublishedSceneBookMemoryRooms } from "@/content/memoryRooms/sceneBookMemoryRoomVariants";
import { roomHookLine } from "@/lib/memory/roomHookCopy";
import { useMemoryRoomChoice } from "@/store/persistence/memoryRoomChoices";
import { usePersonalizationAccess } from "@/hooks/usePersonalizationAccess";
import { useAuthOptional } from "@/platform/session/authContext";
import type { ProblemMemoryRoom } from "@/surfaces/learning/learn/memory-room/problemMemoryRooms";
import {
  problemMemoryRoomsForPayload,
  problemMemoryRoomsFromPublicArt,
  resolveEntitledProblemMemoryRoom,
} from "@/surfaces/learning/learn/memory-room/entitledProblemMemoryRooms";
import { useMemoryRoomSceneSpec } from "../rooms/useMemoryRoomSceneSpec";
import { withSceneBookMemoryRoom } from "@/surfaces/learning/learn/memory-room/localSceneBookMemoryRooms";
import {
  localLegacySortingLineupRoom,
  resolveLocalSortingLineupRooms,
  withLegacySortingLineupScene,
} from "../rooms/localLegacySortingLineupRooms";
import type { MemoryRoomSceneBase, MemoryRoomSceneSpec } from "../rooms";
import { useMemoryRoomPayload } from "../rooms/house";
import { useCatalogItemVerdict } from "@/surfaces/learning/learn/premium/CatalogItemGate";
import {
  DEPTH_ROOMS,
  PREMIUM_CONTENT,
  PROBLEM_SCENES,
  usePremiumFeature,
} from "@/surfaces/learning/learn/premium/premiumFeatures";
import type { MemoryRoomPayload } from "@/lib/memory/roomSpec";
import {
  loadsLocalDepthPreviews,
  type MemoryRoomDoor,
} from "@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk";
import {
  depthSceneOf,
  withDepthScene,
} from "@/surfaces/learning/learn/memory-room/depthRoomScene";
import { useDepthRooms } from "@/surfaces/learning/learn/memory-room/useDepthRooms";

export type MemoryRoomView = Readonly<{
  door: MemoryRoomDoor;
  rooms: readonly ProblemMemoryRoom[];
  room: ProblemMemoryRoom | null;
  roomIndex: number;
  scene: MemoryRoomSceneSpec;
  payload: MemoryRoomPayload | null;
  payloadLoading: boolean;
  payloadError: string | null;
}>;

function kindLabel(room: ProblemMemoryRoom | null): string {
  if (!room) return "Problem room";
  if (room.kind === "problem") return "Problem room";
  if (room.kind === "structure") return "Structure room";
  return "Technique room";
}

/**
 * Assemble the view for one door.
 *
 * `roomOverride` lets a comparison pin a specific painting without disturbing
 * the learner's saved pick — which side of a comparison you are looking at is
 * not a preference.
 */
export function useMemoryRoomView(
  door: MemoryRoomDoor,
  roomOverride?: string | null,
  enabled = true,
): MemoryRoomView {
  const { canMark } = usePersonalizationAccess();
  const storedChoice = useMemoryRoomChoice(door.itemId);
  const chosen = canMark ? storedChoice : undefined;
  const { allowed: scenesAllowed } = usePremiumFeature(PROBLEM_SCENES);
  const { allowed: libraryAllowed } = usePremiumFeature(PREMIUM_CONTENT);
  const { allowed: depthAllowed } = usePremiumFeature(DEPTH_ROOMS);
  const auth = useAuthOptional();
  const everyRoom = scenesAllowed && libraryAllowed && auth?.isAnonymous !== true;
  const hasPublishedReplacement = hasPublishedSceneBookMemoryRooms([
    door.itemId,
    door.pluginId,
  ]);
  const verdictFor = useCatalogItemVerdict();
  const depth = useDepthRooms(
    door.itemId,
    door.pluginId,
    door.title,
    loadsLocalDepthPreviews(everyRoom && depthAllowed),
  );
  const localPreview = hasPublishedReplacement ? null : depth.primary;
  const localSecondPreview = hasPublishedReplacement ? null : depth.second;
  const legacyLineupPreview = useMemo(
    () => (depth.loaded ? localLegacySortingLineupRoom(door.itemId) : null),
    [depth.loaded, door.itemId],
  );
  const devBypass = import.meta.env.DEV && import.meta.env.MODE !== "test";
  const verdict = verdictFor(door.itemId);
  const serverEntitled =
    !devBypass ||
    everyRoom ||
    (!verdict.locked && verdict.reason === undefined);
  const previewsReady = !devBypass || depth.loaded;
  const hasLocalPreview =
    Boolean(door.previewImageUrl) ||
    Boolean(localPreview) ||
    Boolean(localSecondPreview) ||
    Boolean(legacyLineupPreview);
  const payloadState = useMemoryRoomPayload(
    door.itemId,
    door.pluginId,
    enabled && previewsReady && !hasLocalPreview && serverEntitled,
  );
  // `problemMemoryRooms` applies admin publication overrides by reading a module
  // map live, so its result changes when that mirror lands — but a memo keyed
  // only on the door would keep the pre-fetch list, leaving an unpublished room
  // on screen for the life of the page.
  const overlays = useMemoryRoomOverlayVersion();

  const rooms = useMemo(() => {
    void overlays;
    const identity = {
      itemId: door.itemId,
      label: door.title,
      pluginId: door.pluginId,
      courseId: door.courseId,
    };
    const published = payloadState.payload
      ? problemMemoryRoomsForPayload(payloadState.payload, identity)
      : problemMemoryRoomsFromPublicArt(identity);
    const resolved = resolveLocalSortingLineupRooms(
      localPreview,
      legacyLineupPreview,
      published,
    );
    return localSecondPreview ? [...resolved, localSecondPreview] : resolved;
  }, [
    door.courseId,
    door.itemId,
    door.pluginId,
    door.title,
    localPreview,
    localSecondPreview,
    legacyLineupPreview,
    overlays,
    payloadState.payload,
  ]);

  const room = useMemo(() => {
    const pinned = roomOverride
      ? rooms.find((candidate) => candidate.id === roomOverride)
      : undefined;
    const selected = resolveEntitledProblemMemoryRoom(rooms, chosen);
    const selectedLocalPreview =
      selected &&
      (selected.id.startsWith("scene-book-memory-") ||
        [localPreview, localSecondPreview].some(
          (option) => option?.id === selected.id,
        ));
    return (
      pinned ??
      (payloadState.payload || payloadState.loading
        ? selected
        : selectedLocalPreview
          ? selected
          : (localPreview ?? localSecondPreview ?? selected)) ??
      null
    );
  }, [
    chosen,
    localPreview,
    localSecondPreview,
    payloadState.loading,
    payloadState.payload,
    roomOverride,
    rooms,
  ]);

  const roomIndex = useMemo(
    () =>
      room ? rooms.findIndex((candidate) => candidate.id === room.id) : -1,
    [room, rooms],
  );
  const sceneBookRoom = Boolean(room?.id.startsWith("scene-book-memory-"));
  const base = useMemo<MemoryRoomSceneBase>(
    () => ({
      // Keyed on the plate as well as the problem: the decoder resets its whole
      // study/recall state when this changes, which is right when you step to
      // another painting and wrong if it churned on every render.
      key: `${door.itemId}:${room?.imageAssetKey ?? "no-plate"}`,
      assetPath: room?.imageLogicalPath ?? "",
      assetKey: room?.imageAssetKey ?? "",
      title: door.title,
      roomName: room?.name ?? door.title,
      kindLabel: kindLabel(room),
      encoding:
        sceneBookRoom ||
        (localPreview && room?.id === localPreview.id) ||
        (localSecondPreview && room?.id === localSecondPreview.id) ||
        (legacyLineupPreview && room?.id === legacyLineupPreview.id)
          ? (room?.blurb ?? "")
          : (payloadState.payload?.summary.turn ??
            "Authored room cues are loading."),
      route: `${door.courseTitle} / ${door.previewDomain ?? door.topicTitle} / door ${door.ordinal}`,
      // Real arity, not a floor of 1: a room with no published plate reported
      // "1/1 plates", claiming a painting that does not exist.
      ordinal: roomIndex >= 0 ? roomIndex + 1 : 0,
      total: rooms.length,
      hasMotion: Boolean(room?.videoUrl),
      imageWidth: room?.imageWidth ?? null,
      imageHeight: room?.imageHeight ?? null,
      ...(room?.variant ? { variantLabel: room.variant } : {}),
      ...(door.difficulty ? { difficulty: door.difficulty } : {}),
    }),
    [
      door,
      localPreview,
      localSecondPreview,
      legacyLineupPreview,
      payloadState.payload?.summary.turn,
      room,
      roomIndex,
      rooms.length,
      sceneBookRoom,
    ],
  );

  const baseScene = useMemoryRoomSceneSpec({
    base,
    itemId: door.itemId,
    roomId: room?.id ?? "problem",
    payload:
      sceneBookRoom ||
      (localPreview && room?.id === localPreview.id) ||
      (localSecondPreview && room?.id === localSecondPreview.id) ||
      (legacyLineupPreview && room?.id === legacyLineupPreview.id)
        ? null
        : payloadState.payload,
    enabled,
  });

  const decoratedScene = useMemo(() => {
    if (!room) return baseScene;
    if (sceneBookRoom) {
      const authored = withSceneBookMemoryRoom(baseScene, door.itemId, room.id);
      return authored === baseScene && door.pluginId
        ? withSceneBookMemoryRoom(baseScene, door.pluginId, room.id)
        : authored;
    }
    if (legacyLineupPreview && room.id === legacyLineupPreview.id)
      return withLegacySortingLineupScene(baseScene, door.itemId);
    const showingDepth =
      (localPreview && room.id === localPreview.id) ||
      (localSecondPreview && room.id === localSecondPreview.id);
    const depthScene = showingDepth ? depthSceneOf(room) : null;
    return depthScene
      ? withDepthScene(baseScene, depthScene, room.name)
      : baseScene;
  }, [
    baseScene,
    door.itemId,
    door.pluginId,
    localPreview,
    localSecondPreview,
    legacyLineupPreview,
    room,
    sceneBookRoom,
  ]);
  // Every room source — the API spec, a bundled depth room, a legacy lineup —
  // reaches the page through here, so the hook line is put in house style once.
  const scene = useMemo(() => {
    const turn = roomHookLine(decoratedScene.turn);
    if (turn === undefined || turn === decoratedScene.turn)
      return decoratedScene;
    return { ...decoratedScene, turn };
  }, [decoratedScene]);

  const showingLocalPreview = Boolean(
    (localPreview && room?.id === localPreview.id) ||
    (localSecondPreview && room?.id === localSecondPreview.id) ||
    (legacyLineupPreview && room?.id === legacyLineupPreview.id),
  );

  return {
    door,
    rooms,
    room,
    roomIndex,
    scene,
    payload: showingLocalPreview ? null : payloadState.payload,
    payloadLoading: showingLocalPreview ? false : payloadState.loading,
    payloadError: showingLocalPreview ? null : payloadState.error,
  };
}
