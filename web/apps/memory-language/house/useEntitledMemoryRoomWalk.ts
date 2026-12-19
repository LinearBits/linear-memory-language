/**
 * The walk, narrowed to the rooms this viewer may actually open.
 *
 * A memory room is the picture of a problem, so it follows that problem's
 * access — not a second, unrelated policy. Three audiences, one rule:
 *
 *  - `problem_scenes` holders (Pro, admins) walk the whole house.
 *  - A free account walks the curated free set — 24 doors at time of writing.
 *  - A signed-out visitor walks the same guest taste window as problem
 *    practice (the first 10 curated doors). Rooms past that window stay on
 *    the map as sign-in locks; the painting-only preview is only for a
 *    viewer with no open door.
 *
 * This replaced a blanket Pro wall on `/learn/memory-rooms`. The wall sold the
 * feature to the two audiences who could never sample it, which is the wrong
 * way round: the rooms are the pitch.
 *
 * The catalog verdict is the same one every other surface consults, so a room
 * is withheld here exactly when its problem is withheld elsewhere. The server
 * re-checks per room on `GET /api/learn/memory-rooms/:id`; this is the map, not
 * the lock.
 *
 * The READ tier does not widen this walk. A read verdict is still `locked`, and
 * a room is a full-spec interactive space rather than a body of prose — being
 * able to read a problem is not being able to walk its room. So the walk stays
 * the set of OPENABLE doors, which is also what the pager, the due queue, the
 * session plan and the confusion drills each need it to be. Seeing the withheld
 * doors is the job of the surfaces that draw the house: `HouseMinimap`,
 * `JumpPalette` and `SimilarRooms` all keep them on the map, labelled and
 * locked, and `ProblemMemoryRoomButton` keeps its chip on a locked problem.
 */
import { useMemo } from 'react';
import { useCatalog } from '@/content/catalogLive';
import type { CatalogAccessVerdict } from '@/content/catalogLock';
import { useAuthOptional } from '@/platform/session/authContext';
import { useCatalogItemVerdict } from '@/surfaces/learning/learn/premium/CatalogItemGate';
import {
  PREMIUM_CONTENT,
  PROBLEM_SCENES,
  usePremiumFeature,
} from '@/surfaces/learning/learn/premium/premiumFeatures';
import {
  buildMemoryRoomWalk,
  useMemoryRoomWalk,
  type HouseMemoryRoomWalk,
  type MemoryRoomDoor,
  type MemoryRoomWalk,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

/**
 * Why the walk is short: nothing withheld, an account would widen it, or the
 * remaining rooms come with problems this viewer has not opened. It says what
 * the notice should EXPLAIN, never which CTA to offer — a signed-in learner
 * holding an allowance buys the room rather than a subscription.
 */
export type MemoryRoomWalkLimit = 'none' | 'sign-in' | 'plan';

/**
 * Rooms a signed-in free account may walk — and therefore the only paintings
 * a guest may preview. Positive inclusion, not "anything that is not Pro":
 * an unknown lock reason must not reopen a public gallery of the house.
 */
export function isFreeAccountMemoryRoom(verdict: CatalogAccessVerdict): boolean {
  return !verdict.locked || verdict.reason === 'sign-in';
}

export type EntitledMemoryRoomWalk = MemoryRoomWalk &
  Readonly<{
    /** Rooms in the whole house, entitled or not. */
    total: number;
    /** Rooms withheld from this viewer. */
    withheld: number;
    /**
     * How many rooms a signed-in FREE account walks. Equal to `doors.length`
     * for anyone already signed in; for a guest it is the honest number to put
     * in front of them, since the account costs nothing.
     */
    freeAccountRooms: number;
    /**
     * Those doors, in house order, with house ordinals. The guest preview
     * walks this list — never the whole catalog of published plates.
     */
    freeAccountDoors: readonly MemoryRoomDoor[];
    limit: MemoryRoomWalkLimit;
    /** The house may still gain doors — see `HouseMemoryRoomWalk.settling`. Absent once settled. */
    settling?: boolean;
  }>;

export function useEntitledMemoryRoomWalk(): EntitledMemoryRoomWalk {
  return useEntitledMemoryRoomWalkFrom(useMemoryRoomWalk());
}

/**
 * Narrow an existing house walk without mounting a second `useMemoryRoomWalk`
 * (avoids duplicate preview fetches and walk state inside dialogs).
 */
export function useEntitledMemoryRoomWalkFrom(walk: HouseMemoryRoomWalk): EntitledMemoryRoomWalk {
  const { catalog } = useCatalog();
  const { allowed: scenesAllowed } = usePremiumFeature(PROBLEM_SCENES);
  const { allowed: libraryAllowed } = usePremiumFeature(PREMIUM_CONTENT);
  const auth = useAuthOptional();
  // Both flags now sit on the Free plan, so `freePlanIncludes` makes them true
  // before sign-in too. Mirror `CatalogItemGate`: a signed-out visitor still
  // walks door by door so `requires_auth` rooms stay withheld instead of 401ing.
  const everyRoom = scenesAllowed && libraryAllowed && auth?.isAnonymous !== true;
  const verdictFor = useCatalogItemVerdict();

  return useMemo(() => {
    const total = walk.doors.length;
    if (everyRoom || !total) {
      return {
        ...walk,
        total,
        withheld: 0,
        freeAccountRooms: total,
        freeAccountDoors: walk.doors,
        limit: 'none',
      };
    }

    const open: MemoryRoomDoor[] = [];
    const freeAccount: MemoryRoomDoor[] = [];
    // Whether the ACCOUNT alone widens the walk. Every withheld door reports
    // its own reason, and the free set is the only one that answers 'sign-in',
    // so a visitor whose whole remainder must be bought is not promised rooms
    // an account would not open. It does not decide the ASK — that is the
    // sign-in / token / plan precedence, resolved per door by `useUnlockOffer`.
    let signInOpens = 0;
    for (const door of walk.doors) {
      if (import.meta.env.DEV && import.meta.env.MODE !== 'test' && door.localPreviewOnly) {
        freeAccount.push(door);
        open.push(door);
        continue;
      }
      // The catalog verdict opens an id it does not know, so a door off the
      // catalog — a bundled depth preview — stays shut short of every room.
      if (door.localPreviewOnly || !catalog.getItem(door.itemId)) continue;
      const verdict = verdictFor(door.itemId);
      if (!isFreeAccountMemoryRoom(verdict)) continue;
      freeAccount.push(door);
      if (!verdict.locked && verdict.reason === undefined) {
        open.push(door);
      } else {
        signInOpens += 1;
      }
    }

    const withheld = total - open.length;
    if (!withheld) {
      return {
        ...walk,
        total,
        withheld: 0,
        freeAccountRooms: freeAccount.length,
        freeAccountDoors: freeAccount,
        limit: 'none',
      };
    }
    return {
      ...buildMemoryRoomWalk(open),
      settling: walk.settling,
      total,
      withheld,
      freeAccountRooms: freeAccount.length,
      freeAccountDoors: freeAccount,
      limit: signInOpens > 0 ? 'sign-in' : 'plan',
    };
  }, [catalog, everyRoom, verdictFor, walk]);
}
