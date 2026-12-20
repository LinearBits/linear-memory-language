import { useEffect, useState } from "react";
import { Layers, Lock } from "lucide-react";
import { useOptionalPremiumUpgrade } from "@/store/billing/premiumUpgradeContext";
import {
  DEPTH_ROOMS,
  usePremiumFeature,
} from "@/surfaces/learning/learn/premium/premiumFeatures";

/** Ids only: the rooms themselves stay behind the entitlement-checked API. */
async function publishedDepthRoomIds(): Promise<ReadonlySet<string>> {
  const { PUBLISHED_DEPTH_ROOM_SUMMARY_SOURCES } = await import(
    "@/surfaces/learning/learn/memory-room/depthRoomSummaries.generated"
  );
  return new Set(PUBLISHED_DEPTH_ROOM_SUMMARY_SOURCES.map((row) => row.itemId));
}

/**
 * Tells a member without Depth Rooms that this problem has one, and opens the
 * plan prompt. Draws nothing while the plan is still being read.
 */
export function DepthRoomLockChip({
  itemId,
  pluginId,
  label,
}: Readonly<{ itemId: string; pluginId?: string | undefined; label: string }>) {
  const { allowed, resolved, minPlan } = usePremiumFeature(DEPTH_ROOMS);
  const upgrade = useOptionalPremiumUpgrade();
  const locked = resolved && !allowed && upgrade !== null;
  const [ids, setIds] = useState<ReadonlySet<string> | null>(null);
  useEffect(() => {
    if (!locked) return;
    let active = true;
    void publishedDepthRoomIds()
      .then((next) => {
        if (active) setIds(next);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [locked]);

  if (!locked || !(ids?.has(itemId) || (pluginId && ids?.has(pluginId)))) return null;
  const title = `${label} has a Depth Room, included with Pro`;
  return (
    <button
      type="button"
      className="problem-memory-room-button problem-memory-room-button--locked nb-chip nb-chip--orange nb-chip--button"
      data-depth-room-locked=""
      aria-label={title}
      title={title}
      onClick={() =>
        upgrade?.open({
          source: "locked-depth-room",
          planId: minPlan === "free" ? "pro" : minPlan,
          featureLabel: "Depth Rooms",
          title: "Open the Depth Room with Pro",
          lede: "Depth Rooms add layered code, facts, and recall checks to the painting. Regular Memory Rooms stay free.",
        })
      }
    >
      <Layers className="problem-memory-room-button__brain" aria-hidden="true" />
      <Lock className="problem-memory-room-button__lock" aria-hidden="true" />
    </button>
  );
}
