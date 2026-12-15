/** @vitest-environment happy-dom */
import { cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import { useMemoryRoomPayload } from './useMemoryRoomPayload';

const pullMemoryRoom = vi.hoisted(() => vi.fn());
const auth = vi.hoisted(() => ({ loading: false }));
vi.mock('@/platform/api/memoryRoomsApi', () => ({
  memoryRoomCacheAudience: () => 'test-audience',
  pullMemoryRoom,
  subscribeMemoryRoomCacheInvalidation: () => () => {},
}));
vi.mock('@/platform/session/authContext', () => ({
  useAuthOptional: () => auth,
}));

beforeEach(() => {
  auth.loading = false;
  pullMemoryRoom
    .mockReset()
    .mockImplementation((itemId: string) =>
      Promise.resolve({ ok: true, status: 200, data: { itemId } as MemoryRoomPayload }),
    );
});

afterEach(() => cleanup());

it('masks the previous room payload before the next request effect runs', async () => {
  const renders: ReturnType<typeof useMemoryRoomPayload>[] = [];
  const view = renderHook(
    ({ itemId }: { itemId: string }) => {
      const state = useMemoryRoomPayload(itemId);
      renders.push(state);
      return state;
    },
    { initialProps: { itemId: 'first-room' } },
  );
  await waitFor(() => expect(view.result.current.payload?.itemId).toBe('first-room'));

  const beforeSwitch = renders.length;
  view.rerender({ itemId: 'second-room' });
  expect(renders[beforeSwitch]?.payload).toBeNull();
  expect(renders[beforeSwitch]?.loading).toBe(true);
  await waitFor(() => expect(view.result.current.payload?.itemId).toBe('second-room'));
  expect(pullMemoryRoom).toHaveBeenCalledTimes(2);
});

it('does not open a memory room GET until auth identity is applied', async () => {
  auth.loading = true;
  const view = renderHook(() => useMemoryRoomPayload('two-sum'));
  await Promise.resolve();
  expect(pullMemoryRoom).not.toHaveBeenCalled();

  auth.loading = false;
  view.rerender();
  await waitFor(() => expect(pullMemoryRoom).toHaveBeenCalledTimes(1));
});
