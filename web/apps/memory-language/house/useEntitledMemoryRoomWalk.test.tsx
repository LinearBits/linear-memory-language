/** @vitest-environment happy-dom */
import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { CatalogAccessVerdict } from '@/content/catalogLock';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

const OPEN: CatalogAccessVerdict = {
  locked: false,
  read: true,
  practice: true,
};
const walled = (reason: 'sign-in' | 'plan'): CatalogAccessVerdict => ({
  locked: true,
  read: false,
  practice: false,
  reason,
});

const viewer = {
  everyRoom: false,
  isAnonymous: false,
  verdict: (_itemId: string): CatalogAccessVerdict => OPEN,
};

vi.mock('@/platform/session/authContext', () => ({
  useAuthOptional: () => ({ isAnonymous: viewer.isAnonymous }),
}));

vi.mock('@/surfaces/learning/learn/premium/premiumFeatures', () => ({
  DEPTH_ROOMS: 'depth_rooms',
  PREMIUM_CONTENT: 'premium_content',
  PROBLEM_SCENES: 'problem_scenes',
  usePremiumFeature: () => ({
    allowed: viewer.everyRoom,
    loading: false,
    resolved: true,
    minPlan: 'pro',
    sessionExpired: false,
  }),
}));

vi.mock('@/surfaces/learning/learn/premium/CatalogItemGate', () => ({
  useCatalogItemVerdict: () => viewer.verdict,
}));

/** Doors the house gains on top of the catalog — what bundled depth previews add. */
const house = { extra: [] as MemoryRoomDoor[] };

vi.mock('@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk', async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import('@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk')
    >();
  return {
    ...actual,
    useMemoryRoomWalk: () => {
      const walk = actual.useMemoryRoomWalk();
      if (!house.extra.length) return walk;
      return {
        ...actual.buildMemoryRoomWalk([...walk.doors, ...house.extra]),
        settling: walk.settling,
      };
    },
  };
});

// The bundled Pro depth specs. The spy is what proves whether the chunk was
// pulled: the walk reads it the moment the import lands.
const depth = { summaries: vi.fn() };

vi.mock('@/surfaces/learning/learn/memory-room/localAuthorBeastDepthRooms', () => ({
  localAuthorBeastDepthRoomSummaries: () => depth.summaries(),
  localDesignDepthRoomSummaries: () => [],
  localCourseDepthRoomSummaries: () => [],
  localPracticeDepthRoomSummaries: () => [],
}));

vi.mock('@/surfaces/learning/learn/memory-room/localTopologicalDepthRoom', () => ({
  topologicalDepthImageUrl: () => '/depth/topological-sort.png',
}));

// The published depth-room cards a production build reads instead of the specs.
const cards = {
  read: vi.fn(),
  sources: [] as {
    itemId: string;
    canonicalName?: string;
    imagePath: string;
    collection: 'author-beast';
  }[],
};

vi.mock('@/surfaces/learning/learn/memory-room/depthRoomSummaries.generated', () => ({
  get PUBLISHED_DEPTH_ROOM_SUMMARY_SOURCES() {
    cards.read();
    return cards.sources;
  },
}));

vi.mock('@/surfaces/learning/learn/memory-room/depthRoomSummaries', () => ({
  resolveDepthRoomSummary: ({ imagePath, ...card }: { imagePath: string }) => ({
    ...card,
    imageUrl: imagePath,
  }),
}));

import { setLiveCatalog } from '@/content/catalogStore';
import { staticCatalog } from '@/content/staticCatalog';
import type { AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import type { ReactNode } from 'react';
import {
  loadsLocalDepthPreviews,
  useMemoryRoomWalk,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { isFreeAccountMemoryRoom, useEntitledMemoryRoomWalk } from './useEntitledMemoryRoomWalk';

let runtime: AppRuntime;
const wrapper = ({ children }: { children: ReactNode }) => (
  <RuntimeProvider runtime={runtime}>{children}</RuntimeProvider>
);

/**
 * Partition the real house into "open to this viewer" / "sign-in would open" /
 * "Pro only" by position, so the assertions do not depend on which problems the
 * bundled catalog happens to carry.
 */
function partition(openCount: number, signInCount: number) {
  const { result } = renderHook(() => useMemoryRoomWalk(), { wrapper });
  const ids = result.current.doors.map((door) => door.itemId);
  const open = new Set(ids.slice(0, openCount));
  const signIn = new Set(ids.slice(openCount, openCount + signInCount));
  viewer.verdict = (itemId: string) =>
    open.has(itemId) ? OPEN : walled(signIn.has(itemId) ? 'sign-in' : 'plan');
  return ids.length;
}

describe('isFreeAccountMemoryRoom', () => {
  it('includes an open door and a sign-in door, never a plan door', () => {
    expect(isFreeAccountMemoryRoom(OPEN)).toBe(true);
    expect(isFreeAccountMemoryRoom(walled('sign-in'))).toBe(true);
    expect(isFreeAccountMemoryRoom(walled('plan'))).toBe(false);
  });
});

describe('useEntitledMemoryRoomWalk', () => {
  beforeEach(() => {
    runtime = createTestRuntime();
    // Without a CatalogProvider the walk reads the live catalog store, which
    // boots empty — an empty house would make every assertion below vacuous.
    setLiveCatalog(staticCatalog, 'static', runtime);
    viewer.everyRoom = false;
    viewer.isAnonymous = false;
    viewer.verdict = () => OPEN;
    house.extra = [];
  });

  it('withholds sign-in-gated rooms for anonymous visitors even when both flags sit on the Free plan', () => {
    const total = partition(1, 5);
    viewer.everyRoom = true;
    viewer.isAnonymous = true;

    const { result } = renderHook(() => useEntitledMemoryRoomWalk(), { wrapper });
    expect(result.current.doors).toHaveLength(1);
    expect(result.current.total).toBe(total);
    expect(result.current.withheld).toBe(total - 1);
    expect(result.current.limit).toBe('sign-in');
  });

  it('walks the whole house for a problem_scenes holder', () => {
    const total = partition(1, 5);
    viewer.everyRoom = true;

    const { result } = renderHook(() => useEntitledMemoryRoomWalk(), { wrapper });
    expect(result.current.doors).toHaveLength(total);
    expect(result.current.total).toBe(total);
    expect(result.current.withheld).toBe(0);
    expect(result.current.limit).toBe('none');
  });

  it('keeps published room access gates in local development', () => {
    const total = partition(1, 5);
    vi.stubEnv('DEV', true);
    vi.stubEnv('MODE', 'development');
    try {
      const { result } = renderHook(() => useEntitledMemoryRoomWalk(), { wrapper });
      expect(result.current.doors).toHaveLength(1);
      expect(result.current.withheld).toBe(total - 1);
      expect(result.current.limit).toBe('sign-in');
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it('narrows a signed-out visitor to the taste room and offers an account', () => {
    const total = partition(1, 5);

    const { result } = renderHook(() => useEntitledMemoryRoomWalk(), { wrapper });
    expect(result.current.doors).toHaveLength(1);
    expect(result.current.total).toBe(total);
    expect(result.current.withheld).toBe(total - 1);
    // The account is what opens the other five, so that — not Pro — is the
    // honest offer.
    expect(result.current.limit).toBe('sign-in');
    expect(result.current.freeAccountRooms).toBe(6);
    expect(result.current.freeAccountDoors).toHaveLength(6);
    expect(result.current.doors.map((door) => door.itemId)).toEqual(
      result.current.freeAccountDoors.slice(0, 1).map((door) => door.itemId),
    );
  });

  it('narrows a free account to the curated set and offers Pro', () => {
    const total = partition(6, 0);

    const { result } = renderHook(() => useEntitledMemoryRoomWalk(), { wrapper });
    expect(result.current.doors).toHaveLength(6);
    expect(result.current.withheld).toBe(total - 6);
    expect(result.current.limit).toBe('plan');
    expect(result.current.freeAccountRooms).toBe(6);
    expect(result.current.freeAccountDoors.map((door) => door.itemId)).toEqual(
      result.current.doors.map((door) => door.itemId),
    );
  });

  it('renumbers the narrowed walk so the pager reads its own length', () => {
    partition(6, 0);

    const { result } = renderHook(() => useEntitledMemoryRoomWalk(), { wrapper });
    const { doors, step } = result.current;
    // "Door 143 of 6" is what house-wide ordinals would produce here.
    expect(doors.map((door) => door.ordinal)).toEqual([1, 2, 3, 4, 5, 6]);
    // And the loop closes over the SHORT walk: stepping back from the first
    // door must not land on a room this viewer cannot open.
    expect(step(doors[0]!.itemId, -1)?.itemId).toBe(doors[5]!.itemId);
    expect(step(doors[5]!.itemId, 1)?.itemId).toBe(doors[0]!.itemId);
  });

  it('leaves the walk whole when nothing is withheld', () => {
    const total = partition(Number.MAX_SAFE_INTEGER, 0);

    const { result } = renderHook(() => useEntitledMemoryRoomWalk(), { wrapper });
    expect(result.current.doors).toHaveLength(total);
    expect(result.current.limit).toBe('none');
  });

  it('withholds a door the catalog does not know from a free viewer', () => {
    const total = partition(6, 0);
    const known = viewer.verdict;
    // What the catalog verdict answers for an id it has never heard of — so a
    // bundled depth preview (Author Beast, practice) read as an open door.
    viewer.verdict = (itemId) => (staticCatalog.getItem(itemId) ? known(itemId) : OPEN);
    const proto = { ...staticDoor(), ordinal: total + 1 };
    house.extra = [
      {
        ...proto,
        itemId: 'lc-327-count-of-range-sum',
        roomKey: 'lc-327-count-of-range-sum',
        localPreviewOnly: true,
      },
      {
        ...proto,
        itemId: 'lc-410-split-array-largest-sum',
        roomKey: 'lc-410-split-array-largest-sum',
      },
    ];

    const { result } = renderHook(() => useEntitledMemoryRoomWalk(), { wrapper });
    expect(result.current.total).toBe(total + 2);
    expect(result.current.doors).toHaveLength(6);
    expect(result.current.withheld).toBe(total - 6 + 2);
    expect(result.current.door('lc-327-count-of-range-sum')).toBeUndefined();
    expect(result.current.door('lc-410-split-array-largest-sum')).toBeUndefined();
    expect(result.current.freeAccountDoors.map((door) => door.itemId)).not.toContain(
      'lc-327-count-of-range-sum',
    );
    expect(result.current.limit).toBe('plan');

    viewer.everyRoom = true;
    const pro = renderHook(() => useEntitledMemoryRoomWalk(), { wrapper });
    expect(pro.result.current.door('lc-327-count-of-range-sum')).toBeDefined();
    expect(pro.result.current.withheld).toBe(0);
  });
});

function staticDoor(): MemoryRoomDoor {
  const { result } = renderHook(() => useMemoryRoomWalk(), { wrapper });
  return result.current.doors[0]!;
}

describe('local depth previews in a production build', () => {
  beforeEach(() => {
    runtime = createTestRuntime();
    setLiveCatalog(staticCatalog, 'static', runtime);
    house.extra = [];
    depth.summaries.mockReset();
    depth.summaries.mockReturnValue([
      {
        itemId: 'lc-327-count-of-range-sum',
        imageUrl: '/depth/lc-327.png',
        collection: 'author-beast',
      },
    ]);
    cards.read.mockReset();
    cards.sources = [
      {
        itemId: 'lc-327-count-of-range-sum',
        imagePath: '/depth/lc-327.png',
        collection: 'author-beast',
      },
    ];
    vi.stubEnv('MODE', 'production');
    vi.stubEnv('DEV', false);
  });
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('gates the bundled specs on every-room access', () => {
    expect(loadsLocalDepthPreviews(false)).toBe(false);
    expect(loadsLocalDepthPreviews(true)).toBe(true);
  });

  it('never loads the Pro depth specs for a free viewer', async () => {
    viewer.everyRoom = false;
    const { result } = renderHook(() => useMemoryRoomWalk(), { wrapper });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(cards.read).not.toHaveBeenCalled();
    expect(depth.summaries).not.toHaveBeenCalled();
    expect(result.current.door('lc-327-count-of-range-sum')).toBeUndefined();
    expect(result.current.doors.some((door) => door.localPreviewOnly)).toBe(false);
    expect(result.current.settling).toBe(false);
  });

  it('reads the published cards, never the specs, for a viewer who walks every room', async () => {
    viewer.everyRoom = true;
    const { result } = renderHook(() => useMemoryRoomWalk(), { wrapper });
    expect(result.current.settling).toBe(true);

    await waitFor(() => expect(result.current.settling).toBe(false));
    expect(cards.read).toHaveBeenCalled();
    // The authoring module carries every room's code, facts and probes; a
    // production build never imports it for the walk.
    expect(depth.summaries).not.toHaveBeenCalled();
    // The standalone depth rooms are not in the published library: no catalog
    // problem, no sitemap URL. They must not join the house, its count, or
    // tonight's walk — Pro and admin viewers included.
    expect(result.current.door('lc-327-count-of-range-sum')).toBeUndefined();
    expect(result.current.doors.some((door) => door.localPreviewOnly)).toBe(false);
    expect(result.current.doors.some((door) => door.courseId === 'author-beast')).toBe(false);
  });

  it('titles a door by its catalog problem, not the depth painting', async () => {
    const itemId = 'imp-32-generate-binary-strings';
    const item = staticCatalog.getItem(itemId)!;
    cards.sources = [
      {
        itemId,
        canonicalName: `${item.title} — painting working title`,
        imagePath: '/depth/first.png',
        collection: 'author-beast',
      },
    ];
    viewer.everyRoom = true;
    const { result } = renderHook(() => useMemoryRoomWalk(), { wrapper });

    await waitFor(() => expect(result.current.settling).toBe(false));
    expect(result.current.door(itemId)?.previewImageUrl).toBeTruthy();
    expect(result.current.door(itemId)?.title).toBe(item.title);
  });

  it('walks the unpublished depth rooms only in a local authoring build', async () => {
    vi.stubEnv('MODE', 'development');
    vi.stubEnv('DEV', true);
    viewer.everyRoom = false;
    const { result } = renderHook(() => useMemoryRoomWalk(), { wrapper });

    await waitFor(() => expect(result.current.settling).toBe(false));
    expect(result.current.door('lc-327-count-of-range-sum')?.localPreviewOnly).toBe(true);
  });
});
