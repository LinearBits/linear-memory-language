/** @vitest-environment happy-dom */
import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import type { MemoryRoomSceneBase } from './decoder';
import { useMemoryRoomSceneSpec } from './useMemoryRoomSceneSpec';

const decodeSpec = vi.hoisted(() => vi.fn());
vi.mock('@/surfaces/learning/learn/memory-room/decoder/specDecode', () => ({
  memoryRoomSceneSpecFromRoomSpec: decodeSpec,
}));

function roomPayload(itemId: string): MemoryRoomPayload {
  return {
    itemId,
    spec: { id: itemId } as MemoryRoomPayload['spec'],
    summary: {} as MemoryRoomPayload['summary'],
    referencedLexicon: { version: 'v2.0', settings: [], beacons: [], props: [], characters: [] },
  };
}

function base(itemId: string): MemoryRoomSceneBase {
  return {
    key: `${itemId}:no-plate`,
    assetPath: '',
    title: itemId,
    roomName: itemId,
    kindLabel: 'Problem room',
    encoding: 'Authored room cues are loading.',
  };
}

beforeEach(() => {
  decodeSpec.mockReset().mockReturnValue(null);
});

describe('useMemoryRoomSceneSpec', () => {
  it('skips the decode for a disabled view and serves the catalog scene', async () => {
    const disabledBase = base('held-open');
    const disabled = renderHook(() =>
      useMemoryRoomSceneSpec({
        base: disabledBase,
        itemId: 'held-open',
        roomId: 'problem',
        payload: roomPayload('held-open'),
        enabled: false,
      }),
    );
    // A live view mounted after it proves the decode chunk has resolved by the
    // time the assertion runs, so "not called" is not just "not yet".
    const liveBase = base('open-door');
    const livePayload = roomPayload('open-door');
    renderHook(() =>
      useMemoryRoomSceneSpec({
        base: liveBase,
        itemId: 'open-door',
        roomId: 'problem',
        payload: livePayload,
      }),
    );
    await waitFor(() =>
      expect(decodeSpec).toHaveBeenCalledWith(
        livePayload.spec,
        liveBase,
        'unknown',
        livePayload.referencedLexicon,
      ),
    );
    expect(decodeSpec.mock.calls.map(([spec]) => spec.id)).toEqual(['open-door']);
    expect(disabled.result.current.key).toBe(disabledBase.key);
  });

  it('waits for the already-fetched payload before decoding', async () => {
    const roomBase = base('waiting-door');
    const payload = roomPayload('waiting-door');
    const initialProps: { current: MemoryRoomPayload | null } = { current: null };
    const view = renderHook(
      ({ current }: { current: MemoryRoomPayload | null }) =>
        useMemoryRoomSceneSpec({
          base: roomBase,
          itemId: 'waiting-door',
          roomId: 'problem',
          payload: current,
        }),
      { initialProps },
    );
    await act(() => new Promise<void>((resolve) => setTimeout(resolve, 0)));
    expect(decodeSpec).not.toHaveBeenCalled();
    view.rerender({ current: payload });
    await waitFor(() => expect(decodeSpec).toHaveBeenCalledTimes(1));
  });

  it('never decodes a view that closed before the decoder arrived', async () => {
    const closedBase = base('browsed-past');
    const closed = renderHook(() =>
      useMemoryRoomSceneSpec({
        base: closedBase,
        itemId: 'browsed-past',
        roomId: 'problem',
        payload: roomPayload('browsed-past'),
      }),
    );
    closed.unmount();
    // Let the closed view's decoder import settle before the next view starts
    // its own: two first imports in flight at once can reach the real module.
    await act(() => new Promise<void>((resolve) => setTimeout(resolve, 0)));
    // A live view mounted afterwards proves the chunk resolved before asserting.
    const liveBase = base('still-open');
    const livePayload = roomPayload('still-open');
    renderHook(() =>
      useMemoryRoomSceneSpec({
        base: liveBase,
        itemId: 'still-open',
        roomId: 'problem',
        payload: livePayload,
      }),
    );
    await waitFor(() => expect(decodeSpec).toHaveBeenCalledTimes(1));
    expect(decodeSpec.mock.calls.map(([spec]) => spec.id)).toEqual(['still-open']);
  });

  it('decodes a plate once, not again when the payload turn re-mints the base', async () => {
    const loading = base('door');
    const payload = roomPayload('door');
    const view = renderHook(
      ({ base: current }: { base: MemoryRoomSceneBase }) =>
        useMemoryRoomSceneSpec({ base: current, itemId: 'door', roomId: 'problem', payload }),
      { initialProps: { base: loading } },
    );
    await waitFor(() => expect(decodeSpec).toHaveBeenCalledTimes(1));

    view.rerender({ base: { ...loading, encoding: 'Dash laps Buffer on a looping track.' } });
    await act(() => new Promise<void>((resolve) => setTimeout(resolve, 0)));
    expect(decodeSpec).toHaveBeenCalledTimes(1);

    view.rerender({ base: { ...loading, key: 'door:plate-2', assetKey: 'plate-2' } });
    await waitFor(() => expect(decodeSpec).toHaveBeenCalledTimes(2));
  });
});
