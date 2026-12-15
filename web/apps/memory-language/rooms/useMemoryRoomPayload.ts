import { useEffect, useState } from 'react';
import { withRoomHookCopy } from '@/lib/memory/roomHookCopy';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import { useAuthOptional } from '@/platform/session/authContext';
import {
  memoryRoomCacheAudience,
  pullMemoryRoom,
  subscribeMemoryRoomCacheInvalidation,
} from '@/platform/api/memoryRoomsApi';

export type MemoryRoomPayloadState = Readonly<{
  payload: MemoryRoomPayload | null;
  loading: boolean;
  status: number | null;
  error: string | null;
}>;

export function useMemoryRoomPayload(
  itemId: string,
  pluginId?: string,
  enabled = true,
): MemoryRoomPayloadState {
  const auth = useAuthOptional();
  const authReady = auth?.loading !== true;
  const [epoch, setEpoch] = useState(0);
  const audienceKey = memoryRoomCacheAudience();
  const [state, setState] = useState<
    MemoryRoomPayloadState & {
      audienceKey: string;
      itemId: string;
      pluginId: string | undefined;
    }
  >({
    audienceKey,
    itemId,
    pluginId,
    payload: null,
    loading: true,
    status: null,
    error: null,
  });

  useEffect(() => subscribeMemoryRoomCacheInvalidation(() => setEpoch((value) => value + 1)), []);

  useEffect(() => {
    const request = { audienceKey, itemId, pluginId };
    if (!enabled || !authReady) {
      setState({
        ...request,
        payload: null,
        loading: enabled,
        status: null,
        error: null,
      });
      return;
    }
    let cancelled = false;
    const controller = new AbortController();
    setState({ ...request, payload: null, loading: true, status: null, error: null });

    void pullMemoryRoom(itemId, controller.signal)
      .then(async (result) => {
        if (!result.ok && result.status === 404 && pluginId && pluginId !== itemId) {
          return pullMemoryRoom(pluginId, controller.signal);
        }
        return result;
      })
      .then((result) => {
        if (cancelled) return;
        if (result.ok && result.data) {
          setState({
            ...request,
            // One house style for the hook line, whichever author wrote it.
            payload: withRoomHookCopy(result.data),
            loading: false,
            status: result.status,
            error: null,
          });
          return;
        }
        setState({
          ...request,
          payload: null,
          loading: false,
          status: result.status,
          error: result.ok ? 'memory room unavailable' : result.error,
        });
      })
      .catch(() => {
        if (cancelled) return;
        setState({
          ...request,
          payload: null,
          loading: false,
          status: 0,
          error: 'memory room unavailable',
        });
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [audienceKey, authReady, enabled, epoch, itemId, pluginId]);

  if (state.audienceKey !== audienceKey || state.itemId !== itemId || state.pluginId !== pluginId) {
    return { payload: null, loading: enabled, status: null, error: null };
  }
  return state;
}
