/**
 * @vitest-environment happy-dom
 */
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetMemoryRoomOverridesForTests } from '@/lib/memory/memoryRoomOverrides';
import { rawProblemMemoryRooms } from '@/surfaces/learning/learn/memory-room/problemMemoryRooms';
import { MemoryRoomsGuestPreview } from './MemoryRoomsGuestPreview';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

const openUpgrade = vi.hoisted(() => vi.fn());
const billing = vi.hoisted(() => ({
  meError: false,
  refresh: vi.fn(async () => undefined),
  includeMe: false,
  me: null as { plan_id: string } | null,
}));
vi.mock('@linearbits/shared/billing/EntitlementsProvider', () => ({
  useOptionalEntitlements: () =>
    billing.includeMe
      ? { meError: billing.meError, refresh: billing.refresh, me: billing.me }
      : { meError: billing.meError, refresh: billing.refresh },
}));
const reloadTokens = vi.hoisted(() => vi.fn(async () => undefined));
const wallet = vi.hoisted(() => ({
  ask: 'sign-in' as 'sign-in' | 'token' | 'plan',
  signedIn: false,
  pending: false,
  known: true,
  cost: 1 as number | null,
  balance: 0,
}));

vi.mock('@/store/billing/tokensStore', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/store/billing/tokensStore')>();
  return { ...actual, refreshTokens: () => reloadTokens() };
});

const priceOverride = vi.hoisted(() => ({
  unlimited: false,
  live: false,
  cost: null as number | null,
}));
vi.mock('@/hooks/tokenPriceSheet', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/hooks/tokenPriceSheet')>();
  return {
    ...actual,
    useTokenPriceSheet: () => {
      const sheet = actual.useTokenPriceSheet();
      if (!priceOverride.live && !priceOverride.unlimited) return sheet;
      return {
        ...sheet,
        unlimited: priceOverride.unlimited,
        live: true,
        rows:
          priceOverride.cost == null
            ? sheet.rows
            : [
                ...sheet.rows.filter((row) => row.actionKey !== 'problem_unlock'),
                { actionKey: 'problem_unlock', label: '', detail: '', cost: priceOverride.cost },
              ],
      };
    },
  };
});

vi.mock('@/store/billing/premiumUpgradeContext', () => ({
  useOptionalPremiumUpgrade: () => ({ open: openUpgrade, close: vi.fn() }),
}));

vi.mock('@/surfaces/learning/learn/premium/unlockOutcome', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@/surfaces/learning/learn/premium/unlockOutcome')>();
  return {
    ...actual,
    useUnlockOffer: (target: unknown) => ({
      outcome: wallet.ask,
      ask: wallet.ask,
      signedIn: wallet.signedIn,
      unlimited: false,
      cost: wallet.cost,
      balance: wallet.balance,
      periodEnd: null,
      target,
      walletPending: wallet.pending,
      walletKnown: wallet.known,
    }),
  };
});

afterEach(() => {
  vi.unstubAllEnvs();
  resetMemoryRoomOverridesForTests();
  openUpgrade.mockReset();
  wallet.ask = 'sign-in';
  wallet.signedIn = false;
  wallet.pending = false;
  wallet.known = true;
  wallet.cost = 1;
  wallet.balance = 0;
  billing.meError = false;
  billing.includeMe = false;
  billing.me = null;
  billing.refresh.mockClear();
  priceOverride.unlimited = false;
  priceOverride.live = false;
  priceOverride.cost = null;
});

function door(itemId: string, title: string, ordinal: number): MemoryRoomDoor {
  return {
    itemId,
    pluginId: itemId,
    title,
    difficulty: 'Easy',
    courseId: 'arrays',
    courseTitle: 'Arrays',
    topicId: 'two-pointers',
    topicTitle: 'Two pointers',
    ordinal,
    roomKey: itemId,
  };
}

function hideEveryRoom(itemId: string, title: string) {
  const rooms = rawProblemMemoryRooms(itemId, title);
  resetMemoryRoomOverridesForTests(
    rooms.map((room) => ({
      itemId,
      roomId: room.id,
      hidden: true,
      isDefault: false,
      sortOrder: null,
      publishStatus: 'unpublished' as const,
    })),
  );
}

describe('MemoryRoomsGuestPreview empty copy', () => {
  it('shows a published depth plate in the production guest preview', () => {
    vi.stubEnv('DEV', false);
    const reviewed = {
      ...door('reviewed-room', 'Reviewed room', 1),
      previewImageUrl: 'https://cdn.test/catalog/reviewed-room.png',
    };
    render(
      <MemoryRoomsGuestPreview doors={[reviewed]} total={1} freeAccountRooms={1} limit="none" />,
    );
    expect(screen.getByRole('img', { name: /Reviewed room/ }).getAttribute('src')).toBe(
      reviewed.previewImageUrl,
    );
  });

  it('asks a guest to sign in when signing in would open rooms', () => {
    render(<MemoryRoomsGuestPreview doors={[]} total={12} freeAccountRooms={6} limit="sign-in" />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'No rooms open to you yet' }),
    ).toBeTruthy();
    expect(screen.getByText(/then sign in free to walk them/)).toBeTruthy();
  });

  it('keeps the foyer’s h1 when the empty pitch is embedded', () => {
    render(
      <MemoryRoomsGuestPreview
        doors={[]}
        total={12}
        freeAccountRooms={6}
        limit="sign-in"
        captionHeadingLevel={3}
      />,
    );
    expect(screen.queryByRole('heading', { level: 1 })).toBeNull();
    expect(
      screen.getByRole('heading', { level: 3, name: 'No rooms open to you yet' }),
    ).toBeTruthy();
  });

  it('names no token or subscription for the remainder while nothing is priced', () => {
    render(<MemoryRoomsGuestPreview doors={[]} total={12} freeAccountRooms={0} limit="plan" />);
    const copy = screen.getByRole('status').textContent ?? '';
    expect(copy).toMatch(/Sign in free to walk these rooms\./);
    expect(copy).not.toMatch(/token|allowance/i);
    expect(copy).not.toMatch(/\bPro\b/);
    expect(screen.queryByText(/then sign in free to walk them/)).toBeNull();
  });

  it('quotes the server price when a room’s problem costs more than one token', () => {
    priceOverride.live = true;
    priceOverride.cost = 4;
    render(<MemoryRoomsGuestPreview doors={[]} total={12} freeAccountRooms={0} limit="plan" />);
    expect(screen.getByRole('status').textContent).toMatch(
      /4 tokens open the problem and its room/,
    );
  });

  it('drops the token price when the plan does not count tokens', () => {
    priceOverride.unlimited = true;
    priceOverride.live = true;
    render(<MemoryRoomsGuestPreview doors={[]} total={12} freeAccountRooms={0} limit="plan" />);
    const copy = screen.getByRole('status').textContent ?? '';
    expect(copy).not.toMatch(/token/i);
    expect(screen.queryByText(/then sign in free to walk them/)).toBeNull();
  });

  it('does not price the empty house while the plan has not loaded', () => {
    wallet.signedIn = true;
    wallet.ask = 'token';
    wallet.balance = 12;
    billing.includeMe = true;
    billing.me = null;
    render(<MemoryRoomsGuestPreview doors={[]} total={12} freeAccountRooms={0} limit="plan" />);
    const copy = screen.getByRole('status').textContent ?? '';
    expect(copy).toMatch(/Checking your plan/);
    expect(copy).not.toMatch(/token/i);
  });

  it('keeps other public doors when the current door’s rooms are unpublished', () => {
    hideEveryRoom('two-sum-sorted', 'Two sum II (sorted)');
    render(
      <MemoryRoomsGuestPreview
        doors={[door('two-sum-sorted', 'Two sum II (sorted)', 1), door('n-queens', 'N-Queens', 2)]}
        total={12}
        freeAccountRooms={6}
        limit="sign-in"
      />,
    );
    expect(screen.queryByRole('heading', { name: 'No rooms open to you yet' })).toBeNull();
    expect(screen.getByText('1 / 1')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'N-Queens' })).toBeTruthy();
  });

  it('clamps the pager when unpublished doors shrink the preview', () => {
    const { rerender } = render(
      <MemoryRoomsGuestPreview
        doors={[door('two-sum-sorted', 'Two sum II (sorted)', 1), door('n-queens', 'N-Queens', 2)]}
        total={12}
        freeAccountRooms={6}
        limit="sign-in"
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Next room' }));
    expect(screen.getByText('2 / 2')).toBeTruthy();

    hideEveryRoom('n-queens', 'N-Queens');
    act(() => {
      rerender(
        <MemoryRoomsGuestPreview
          doors={[
            door('two-sum-sorted', 'Two sum II (sorted)', 1),
            door('n-queens', 'N-Queens', 2),
          ]}
          total={12}
          freeAccountRooms={6}
          limit="sign-in"
        />,
      );
    });
    expect(screen.getByText('1 / 1')).toBeTruthy();
    expect(screen.queryByText(/\/ 2$/)).toBeNull();
  });

  it('keeps the arrows off the preview while a modal is open over it', () => {
    render(
      <MemoryRoomsGuestPreview
        doors={[door('two-sum-sorted', 'Two sum II (sorted)', 1), door('n-queens', 'N-Queens', 2)]}
        total={12}
        freeAccountRooms={6}
        limit="sign-in"
      />,
    );
    const modal = document.createElement('div');
    modal.setAttribute('aria-modal', 'true');
    document.body.append(modal);
    try {
      fireEvent.keyDown(document.body, { key: 'ArrowRight' });
      expect(screen.getByText('1 / 2')).toBeTruthy();
    } finally {
      modal.remove();
    }
    fireEvent.keyDown(document.body, { key: 'ArrowRight' });
    expect(screen.getByText('2 / 2')).toBeTruthy();
  });

  it('clears a failed plate when unpublished filtering lands on another door', () => {
    const { rerender } = render(
      <MemoryRoomsGuestPreview
        doors={[door('two-sum-sorted', 'Two sum II (sorted)', 1), door('n-queens', 'N-Queens', 2)]}
        total={12}
        freeAccountRooms={6}
        limit="sign-in"
      />,
    );
    fireEvent.error(screen.getByRole('img', { name: /Two sum II/ }));
    expect(screen.getByText(/This painting could not be loaded/)).toBeTruthy();

    hideEveryRoom('two-sum-sorted', 'Two sum II (sorted)');
    act(() => {
      rerender(
        <MemoryRoomsGuestPreview
          doors={[
            door('two-sum-sorted', 'Two sum II (sorted)', 1),
            door('n-queens', 'N-Queens', 2),
          ]}
          total={12}
          freeAccountRooms={6}
          limit="sign-in"
        />,
      );
    });
    expect(screen.queryByText(/This painting could not be loaded/)).toBeNull();
    expect(screen.getByRole('heading', { name: 'N-Queens' })).toBeTruthy();
    expect(screen.getByRole('img', { name: /N-Queens/ })).toBeTruthy();
  });

  it('quotes the server price when a spent allowance opens Pro', () => {
    wallet.ask = 'plan';
    wallet.signedIn = true;
    wallet.pending = false;
    wallet.known = true;
    wallet.cost = 4;
    render(
      <MemoryRoomsGuestPreview
        doors={[door('n-queens', 'N-Queens', 1)]}
        total={12}
        freeAccountRooms={0}
        limit="plan"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Go unlimited/ }));
    expect(openUpgrade).toHaveBeenCalledWith(
      expect.objectContaining({
        lede: expect.stringContaining('4 tokens open the problem and its room'),
      }),
    );
  });

  it('names a leftover that cannot cover the room price', () => {
    wallet.ask = 'plan';
    wallet.signedIn = true;
    wallet.pending = false;
    wallet.known = true;
    wallet.cost = 4;
    wallet.balance = 1;
    render(
      <MemoryRoomsGuestPreview
        doors={[door('n-queens', 'N-Queens', 1)]}
        total={12}
        freeAccountRooms={0}
        limit="plan"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Go unlimited/ }));
    expect(openUpgrade).toHaveBeenCalledWith(
      expect.objectContaining({
        lede: expect.stringContaining('1 token left cannot cover it'),
      }),
    );
  });

  it('waits for the wallet instead of opening Pro checkout', () => {
    wallet.ask = 'plan';
    wallet.signedIn = true;
    wallet.pending = true;
    wallet.known = false;
    render(
      <MemoryRoomsGuestPreview
        doors={[door('n-queens', 'N-Queens', 1)]}
        total={12}
        freeAccountRooms={0}
        limit="plan"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Checking your tokens…' }));
    expect(openUpgrade).not.toHaveBeenCalled();
    expect(reloadTokens).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: /Go unlimited/ })).toBeNull();
  });

  it('re-reads the wallet from the preview when the balance could not be read', () => {
    wallet.ask = 'plan';
    wallet.signedIn = true;
    wallet.pending = false;
    wallet.known = false;
    reloadTokens.mockClear();
    render(
      <MemoryRoomsGuestPreview
        doors={[door('n-queens', 'N-Queens', 1)]}
        total={12}
        freeAccountRooms={0}
        limit="plan"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Your token balance could not be read' }));
    expect(reloadTokens).toHaveBeenCalledOnce();
    expect(openUpgrade).not.toHaveBeenCalled();
  });

  it('does not price a room while the plan has not loaded', () => {
    wallet.ask = 'token';
    wallet.signedIn = true;
    wallet.pending = false;
    wallet.known = true;
    wallet.cost = 1;
    wallet.balance = 40;
    billing.includeMe = true;
    billing.me = null;
    render(
      <MemoryRoomsGuestPreview
        doors={[door('n-queens', 'N-Queens', 1)]}
        total={12}
        freeAccountRooms={0}
        limit="plan"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Checking your plan…' }));
    expect(openUpgrade).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: /Open for 1 token/ })).toBeNull();
    expect(screen.queryByText(/1 token opens this problem/)).toBeNull();
  });

  it('waits on the plan before selling unlimited rooms', () => {
    wallet.ask = 'plan';
    wallet.signedIn = true;
    wallet.pending = false;
    wallet.known = true;
    wallet.balance = 900;
    billing.includeMe = true;
    billing.me = null;
    render(
      <MemoryRoomsGuestPreview
        doors={[door('n-queens', 'N-Queens', 1)]}
        total={12}
        freeAccountRooms={0}
        limit="plan"
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Checking your plan…' }));
    expect(openUpgrade).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: /Go unlimited/ })).toBeNull();
  });

  it('checks the plan again when billing could not be read and the wallet has answered', () => {
    wallet.ask = 'plan';
    wallet.signedIn = true;
    wallet.pending = false;
    wallet.known = true;
    wallet.balance = 900;
    billing.meError = true;
    reloadTokens.mockClear();
    render(
      <MemoryRoomsGuestPreview
        doors={[door('n-queens', 'N-Queens', 1)]}
        total={12}
        freeAccountRooms={0}
        limit="plan"
      />,
    );

    expect(screen.getByText(/We could not confirm your plan/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Check again' }));
    expect(billing.refresh).toHaveBeenCalledOnce();
    expect(reloadTokens).not.toHaveBeenCalled();
    expect(openUpgrade).not.toHaveBeenCalled();
  });
});
