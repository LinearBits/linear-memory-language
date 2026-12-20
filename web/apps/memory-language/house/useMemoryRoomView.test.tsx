/** @vitest-environment happy-dom */
import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { MemoryRoomDoor } from "@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk";

const viewer = { everyRoom: false, depthRooms: true };

vi.mock("@/surfaces/learning/learn/premium/premiumFeatures", () => ({
  DEPTH_ROOMS: "depth_rooms",
  PREMIUM_CONTENT: "premium_content",
  PROBLEM_SCENES: "problem_scenes",
  usePremiumFeature: (feature: string) => ({
    allowed:
      viewer.everyRoom && (feature !== "depth_rooms" || viewer.depthRooms),
    loading: false,
    resolved: true,
    minPlan: "pro",
    sessionExpired: false,
  }),
}));

vi.mock("@/surfaces/learning/learn/premium/CatalogItemGate", () => ({
  useCatalogItemVerdict: () => () => ({
    locked: false,
    read: true,
    practice: true,
  }),
}));

vi.mock("../rooms/house", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../rooms/house")>()),
  useMemoryRoomPayload: () => ({
    payload: null,
    loading: false,
    status: null,
    error: null,
  }),
}));

// The Pro depth rooms: production asks the entitlement-checked API, and the
// authoring modules (which carry every spec) are never touched.
const depth = {
  fetch: vi.fn(async (_url: string) => ({
    ok: false,
    status: 404,
    error: "unknown depth room",
  })),
  authoring: vi.fn((_itemId: string) => null),
};

vi.mock("@/platform/api/platformClient", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/platform/api/platformClient")>()),
  platformFetchResult: (url: string) => depth.fetch(url),
}));

vi.mock("@/surfaces/learning/learn/memory-room/localDepthRoomLookup", () => ({
  depthRoomLookup: (itemId: string) => depth.authoring(itemId),
}));

import { useMemoryRoomView } from "./useMemoryRoomView";

const door: MemoryRoomDoor = {
  itemId: "lc-327-count-of-range-sum",
  pluginId: undefined,
  title: "Count of Range Sum",
  difficulty: "Hard",
  courseId: "author-beast",
  courseTitle: "Author Beast rooms",
  topicId: "prefix-sums",
  topicTitle: "Prefix sums",
  ordinal: 1,
  roomKey: "lc-327-count-of-range-sum",
};

describe("useMemoryRoomView in a production build", () => {
  beforeEach(() => {
    depth.fetch.mockClear();
    depth.authoring.mockClear();
    vi.stubEnv("MODE", "production");
    vi.stubEnv("DEV", false);
  });
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("never asks for the Pro depth rooms for a free viewer", async () => {
    viewer.everyRoom = false;
    renderHook(() => useMemoryRoomView(door));
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(depth.fetch).not.toHaveBeenCalled();
    expect(depth.authoring).not.toHaveBeenCalled();
  });

  it("never asks for depth rooms when the plan has every room but not those", async () => {
    viewer.everyRoom = true;
    viewer.depthRooms = false;
    renderHook(() => useMemoryRoomView(door));
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    viewer.depthRooms = true;

    expect(depth.fetch).not.toHaveBeenCalled();
  });

  it("asks the API, never the authoring modules, for a viewer who walks every room", async () => {
    viewer.everyRoom = true;
    renderHook(() => useMemoryRoomView(door));

    await waitFor(() =>
      expect(depth.fetch).toHaveBeenCalledWith(
        `/api/learn/depth-rooms/${door.itemId}`,
      ),
    );
    expect(depth.authoring).not.toHaveBeenCalled();
  });
});
