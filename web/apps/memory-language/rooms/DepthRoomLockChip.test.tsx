/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const access = vi.hoisted(() => ({ allowed: false, resolved: true, minPlan: 'pro' }));
const open = vi.hoisted(() => vi.fn());
vi.mock('@/surfaces/learning/learn/premium/premiumFeatures', () => ({
  DEPTH_ROOMS: 'depth_rooms',
  usePremiumFeature: () => access,
}));
vi.mock('@/store/billing/premiumUpgradeContext', () => ({
  useOptionalPremiumUpgrade: () => ({ open }),
}));
vi.mock('@/surfaces/learning/learn/memory-room/depthRoomSummaries.generated', () => ({
  PUBLISHED_DEPTH_ROOM_SUMMARY_SOURCES: [{ itemId: 'has-room' }],
}));

import { DepthRoomLockChip } from './DepthRoomLockChip';

const settle = () => new Promise((resolve) => setTimeout(resolve, 20));

describe('DepthRoomLockChip', () => {
  beforeEach(() => {
    Object.assign(access, { allowed: false, resolved: true });
    open.mockReset();
  });
  afterEach(cleanup);

  it('opens the plan prompt for a problem that has a Depth Room', async () => {
    render(<DepthRoomLockChip itemId="other" pluginId="has-room" label="Two Sum" />);
    fireEvent.click(await screen.findByRole('button', { name: /Two Sum has a Depth Room/ }));
    expect(open).toHaveBeenCalledWith(
      expect.objectContaining({ source: 'locked-depth-room', planId: 'pro' }),
    );
  });

  it.each([
    ['the problem has no Depth Room', 'no-room', {}],
    ['the plan includes Depth Rooms', 'has-room', { allowed: true }],
    ['the plan is still being read', 'has-room', { resolved: false }],
  ])('draws nothing when %s', async (_name, itemId, state) => {
    Object.assign(access, state);
    render(<DepthRoomLockChip itemId={itemId} label="Two Sum" />);
    await settle();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
