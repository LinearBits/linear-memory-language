import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { withRoomHookCopy } from '@/lib/memory/roomHookCopy';
import type { MemoryRoomPayload } from '@/lib/memory/roomSpec';
import type { AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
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

type MemoryRoomFetchResult = Omit<MemoryRoomPayloadState, 'loading'>;

async function fetchMemoryRoomPayload(
  itemId: string,
  pluginId: string | undefined,
  signal: AbortSignal,
  runtime: AppRuntime,
): Promise<MemoryRoomFetchResult> {
  try {
    let result = await pullMemoryRoom(itemId, signal, runtime);
    if (!result.ok && result.status === 404 && pluginId && pluginId !== itemId) {
      result = await pullMemoryRoom(pluginId, signal, runtime);
    }
    if (result.ok && result.data) {
      return {
        // One house style for the hook line, whichever author wrote it.
        payload: withRoomHookCopy(result.data),
        status: result.status,
        error: null,
      };
    }
    return {
      payload: null,
      status: result.status,
      error: result.ok ? 'memory room unavailable' : result.error,
    };
  } catch {
    return {
      payload: null,
      status: 0,
      error: 'memory room unavailable',
    };
  }
}

export function useMemoryRoomPayload(
  itemId: string,
  pluginId?: string,
  enabled = true,
): MemoryRoomPayloadState {
  const runtime = useAppRuntime();
  const auth = useAuthOptional();
  const authReady = auth?.loading !== true;
  const [epoch, setEpoch] = useState(0);
  const audienceKey = memoryRoomCacheAudience(runtime);

  useEffect(() => subscribeMemoryRoomCacheInvalidation(() => setEpoch((value) => value + 1)), []);

  const canFetch = enabled && authReady;
  const query = useQuery<MemoryRoomFetchResult>(
    {
      queryKey: ['memory-language', 'room-payload', audienceKey, itemId, pluginId ?? '', epoch],
      queryFn: ({ signal }) => fetchMemoryRoomPayload(itemId, pluginId, signal, runtime),
      enabled: canFetch,
      staleTime: 0,
      gcTime: 0,
      retry: false,
    },
    runtime.queryClient,
  );

  if (!canFetch) {
    return { payload: null, loading: enabled, status: null, error: null };
  }
  if (query.isPending || !query.data) {
    return { payload: null, loading: true, status: null, error: null };
  }
  return { ...query.data, loading: false };
}
