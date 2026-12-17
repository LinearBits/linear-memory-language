import { lazy, Suspense, useEffect } from 'react';
import { MemorySystemStrip } from '@memory/chrome/MemorySystemStrip';
import { useSeoRoute } from '@/hooks/useSeoRoute';
import { breadcrumbNode, learningResourceNode, webPageNode } from '@/lib/seo';
import { useAppHeader } from '@/shell/AppHeaderContext';
import {
  PROBLEM_SCENES,
  usePremiumFeature,
} from '@/surfaces/learning/learn/premium/premiumFeatures';
import { useBackendStatus } from '@/lib/network/useBackendStatus';
import { ensureMemoryRoomMirrorsLoaded } from '@/shell/config/loadMemoryRoomOverrides';
import { useAuthOptional } from '@/platform/session/authContext';
import { ensureThemeShellCssLoaded } from '@/styles/ensureThemeCss';
import './memory-rooms-page.css';

// `theme.css` carries two things this page needs and main.tsx does not ship:
// the `--ink` / `--panel` aliases the decoder overlay resolves against, and
// every rule for `.highlighted-code` used by the solution comparison. Its only
// other caller is WorkspaceRoot, so a route outside the Workspace has to ask
// for it or it renders unstyled code and mismatched ink in the light theme.
void ensureThemeShellCssLoaded();

/**
 * `/learn/memory-rooms` — the Memory House, walkable.
 *
 * The per-problem dialog shows one painting at a time and nothing around it.
 * This is the same rooms with everything the dialog had no room for: the walk
 * from door to door in route order, the sentence decoded onto the plate as
 * numbered dots, the rooms a learner might confuse this one with, and the two
 * comparisons the grammar's own QA depends on — plate beside plate (§13's
 * two-cue test) and solution beside solution.
 *
 * The heavy half is a separate chunk because the spec shards are 200 KB gzip if
 * you load them all.
 *
 * The page itself is NOT behind the scene entitlement. It used to be, and that
 * put a Pro wall in front of the two audiences the rooms are meant to convince:
 * a guest walks the same 10 taste-window rooms they can practice, a free
 * account walks the curated 24, and Pro walks the whole house.
 * `useEntitledMemoryRoomWalk` narrows the walk; the server re-checks every
 * room it serves.
 */
const MemoryRoomsContent = lazy(() =>
  import('./MemoryRoomsContent').then((m) => ({ default: m.MemoryRoomsContent })),
);

function MemoryRoomsChunkFallback() {
  return (
    <div
      className="memory-rooms-page__loading"
      data-testid="memory-rooms-chunk-loading"
      role="status"
      aria-live="polite"
    >
      <p>Opening Memory House…</p>
    </div>
  );
}
/**
 * The walk without the page's own head and header: also mounted at
 * `/learn/problems/{id}`, where a curated problem's room is that URL's page
 * (see PublicProblemRoom) rather than a redirect to `#p/{id}` here.
 */
export function MemoryRoomsSurface() {
  const authReady = useAuthOptional()?.loading !== true;
  useEffect(() => {
    if (!authReady) return;
    ensureMemoryRoomMirrorsLoaded();
  }, [authReady]);

  // Hold the walk until entitlements settle rather than flashing a free-tier
  // house. During a confirmed outage, the access hooks fail closed to the
  // guest walk, which can still render from the bundled catalog.
  const { loading, resolved } = usePremiumFeature(PROBLEM_SCENES);
  const backend = useBackendStatus();
  return (
    <div className="memory-rooms-page" data-testid="memory-rooms-page">
      {(loading || !resolved) &&
      backend.health === 'ok' &&
      !(import.meta.env.DEV && import.meta.env.MODE !== 'test') ? (
        <MemoryRoomsChunkFallback />
      ) : (
        <Suspense fallback={<MemoryRoomsChunkFallback />}>
          <MemoryRoomsContent />
        </Suspense>
      )}
    </div>
  );
}

export function MemoryRoomsPage() {
  useSeoRoute('learn-memory-rooms', ({ origin, route }) => [
    webPageNode(origin, {
      path: route.path,
      name: route.title,
      description: route.description,
      breadcrumb: [{ name: 'Memory House', path: route.path }],
    }),
    breadcrumbNode(origin, route.path, [{ name: 'Memory House', path: route.path }]),
    learningResourceNode(origin, {
      path: route.path,
      name: 'Memory House',
      description: route.description,
      teaches:
        'Spatial memory palace method for data structures and algorithms, memory rooms, invariant contracts, and cost pegs',
      accessibleForFree: true,
    }),
  ]);
  // Published outside the gate so the tab strip keeps a label while the chunk
  // loads or the gate withholds the content.
  useAppHeader({ title: 'Memory House' });
  return (
    <div className="flex h-full min-h-0 flex-1 flex-col bg-studio">
      <MemorySystemStrip activeHref="/learn/memory-rooms" />
      <div className="min-h-0 flex-1">
        <MemoryRoomsSurface />
      </div>
    </div>
  );
}
