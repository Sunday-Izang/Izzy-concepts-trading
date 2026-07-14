import type { Tier } from "@/lib/tiers";
import { tierMeta } from "@/lib/tiers";

const styles: Record<Tier, string> = {
  beginner: "bg-tier-green-bg text-tier-green",
  intermediate: "bg-tier-blue-bg text-tier-blue",
  advanced: "bg-tier-gold-bg text-tier-gold",
};

export function TierBadge({ tier, className = "" }: { tier: Tier; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide uppercase ${styles[tier]} ${className}`}
    >
      {tierMeta[tier].label}
    </span>
  );
}
