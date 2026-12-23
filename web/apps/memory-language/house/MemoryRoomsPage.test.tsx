// @vitest-environment happy-dom

import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setLiveCatalog } from '@/content/catalogStore';
import { staticCatalog } from '@/content/staticCatalog';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';

const entitlementsState = {
  allowed: false,
  loading: false,
  /** Billing catalog plans; empty means unread, so the bundled Free row decides. */
  catalog: [] as { id: string; features: string[] }[],
};
const backendStatus = { health: 'ok' as 'ok' | 'down' | 'offline' };
const appHeader = vi.fn();

vi.mock('@/lib/network/useBackendStatus', () => ({
  useBackendStatus: () => backendStatus,
}));

vi.mock('@/hooks/useEntitlements', () => ({
  useEntitlements: () => ({
    planId: 'free',
    effectivePlanId: 'free',
    subscriptionStatus: 'none',
    hasAdminAccess: false,
    isAdmin: false,
    catalog: entitlementsState.catalog,
    billingEnabled: true,
    loading: entitlementsState.loading,
    entitlements: {},
    can: () => entitlementsState.allowed,
    minPlan: () => 'pro' as const,
    ensureCatalog: vi.fn(),
  }),
}));

vi.mock('@/platform/session/authContext', () => ({
  useAuthOptional: () => ({ loading: false, isAnonymous: true, profile: null }),
}));

vi.mock('@/shell/AppHeaderContext', () => ({
  useAppHeader: (config: unknown) => appHeader(config),
}));

vi.mock('@/store/workspace', () => ({
  useWorkspaceNavigation: () => ({ enterProfile: vi.fn(), enterPricing: vi.fn() }),
}));

vi.mock('@/styles/ensureThemeCss', () => ({
  ensureThemeShellCssLoaded: vi.fn(),
}));

vi.mock('@/shell/config/loadMemoryRoomOverrides', () => ({
  ensureMemoryRoomMirrorsLoaded: vi.fn(),
}));

import { MemoryRoomsPage } from './MemoryRoomsPage';

describe('MemoryRoomsPage', () => {
  beforeEach(() => {
    entitlementsState.allowed = false;
    entitlementsState.loading = false;
    entitlementsState.catalog = [];
    backendStatus.health = 'ok';
    appHeader.mockClear();
  });

  it('opens the house to a viewer without the scene entitlement', async () => {
    render(<MemoryRoomsPage />);

    // The whole published house opens without a plan.
    expect(screen.queryByText('Memory rooms are a Pro feature')).toBeNull();
    expect(screen.queryByTestId('memory-rooms-gate-preview')).toBeNull();
    expect(screen.getByTestId('memory-rooms-chunk-loading')).toBeTruthy();
    expect(appHeader).toHaveBeenCalledWith({ title: 'Memory House' });
    expect(await screen.findByText('No rooms yet', {}, { timeout: 15_000 })).toBeTruthy();
  }, 20_000);

  it('does not wait on entitlements while the Free plan includes scenes', async () => {
    entitlementsState.loading = true;
    render(<MemoryRoomsPage />);
    expect(await screen.findByText('No rooms yet', {}, { timeout: 15_000 })).toBeTruthy();
  });

  it('opens the house once entitlements settle when scenes are off Free', async () => {
    // The admin moved problem_scenes off Free: the page holds rather than
    // flashing a walk it may have to withdraw.
    entitlementsState.catalog = [{ id: 'free', features: ['learn'] }];
    entitlementsState.loading = true;
    const view = render(<MemoryRoomsPage />);
    expect(screen.getByTestId('memory-rooms-chunk-loading')).toBeTruthy();
    entitlementsState.loading = false;
    view.rerender(<MemoryRoomsPage />);
    expect(await screen.findByText('No rooms yet', {}, { timeout: 15_000 })).toBeTruthy();
  });

  it.each(['down', 'offline'] as const)(
    'opens the public house when the backend is %s',
    async (health) => {
      const runtime = createTestRuntime();
      entitlementsState.loading = true;
      backendStatus.health = health;
      setLiveCatalog(staticCatalog, 'static', runtime);
      render(
        <RuntimeProvider runtime={runtime}>
          <MemoryRoomsPage />
        </RuntimeProvider>,
      );

      expect(
        await screen.findByRole('heading', { name: /Every algorithm lives in a room/i }),
      ).toBeTruthy();
      expect(screen.queryByText('Memory rooms are a Pro feature')).toBeNull();
    },
  );
});
