import { useQuery } from '@tanstack/react-query';
import { LayersIcon, LockIcon } from 'lucide-react';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import {
  DEPTH_ROOMS,
  publishedDepthRoomIds,
  useOptionalPremiumUpgrade,
  usePremiumFeature,
} from '@/shell/memoryLanguageDepthRoomSeam';

/**
 * Tells a member without Depth Rooms that this problem has one, and opens the
 * plan prompt. Draws nothing while the plan is still being read.
 */
export function DepthRoomLockChip({
  itemId,
  pluginId,
  label,
}: Readonly<{ itemId: string; pluginId?: string | undefined; label: string }>) {
  const runtime = useAppRuntime();
  const { allowed, resolved, minPlan } = usePremiumFeature(DEPTH_ROOMS);
  const upgrade = useOptionalPremiumUpgrade();
  const locked = resolved && !allowed && upgrade !== null;
  const idsQuery = useQuery(
    {
      queryKey: ['memory-language', 'published-depth-room-ids'],
      queryFn: () => publishedDepthRoomIds(),
      enabled: locked,
      staleTime: Infinity,
      retry: false,
    },
    runtime.queryClient,
  );
  const ids = idsQuery.data ?? null;

  if (!locked || !(ids?.has(itemId) || (pluginId && ids?.has(pluginId)))) return null;
  const title = `${label} has a Depth Room, included with Pro`;
  return (
    <button
      tabIndex={0}
      type="button"
      className="problem-memory-room-button problem-memory-room-button--locked nb-chip nb-chip--orange nb-chip--button"
      data-depth-room-locked=""
      aria-label={title}
      title={title}
      onClick={() =>
        upgrade?.open({
          source: 'locked-depth-room',
          planId: minPlan === 'free' ? 'pro' : minPlan,
          featureLabel: 'Depth Rooms',
          title: 'Open the Depth Room with Pro',
          lede: 'Depth Rooms add layered code, facts, and recall checks to the painting. Regular Memory Rooms stay free.',
        })
      }
    >
      <LayersIcon className="problem-memory-room-button__brain" aria-hidden="true" />
      <LockIcon className="problem-memory-room-button__lock" aria-hidden="true" />
    </button>
  );
}
