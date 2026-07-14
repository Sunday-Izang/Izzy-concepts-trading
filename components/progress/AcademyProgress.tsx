"use client";

import { useProgress } from "./ProgressProvider";
import { ProgressBar } from "./ProgressBar";
import { tierMeta, TIERS, type Tier } from "@/lib/tiers";

const tierColor: Record<Tier, string> = {
  beginner: "bg-tier-green",
  intermediate: "bg-tier-blue",
  advanced: "bg-tier-gold",
};

export function AcademyProgress({
  tierSlugs,
}: {
  /** Lesson slugs grouped by tier, in curriculum order */
  tierSlugs: Record<Tier, string[]>;
}) {
  const { completed, ready, reset } = useProgress();

  const allSlugs = TIERS.flatMap((t) => tierSlugs[t]);
  const doneOverall = allSlugs.filter((s) => completed.includes(s)).length;

  return (
    <section
      aria-label="Your progress"
      className="rounded-xl border border-line bg-surface p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
          Your progress
        </h2>
        {ready && doneOverall > 0 && (
          <button
            type="button"
            onClick={reset}
            className="text-xs text-faint underline underline-offset-2 hover:text-muted"
          >
            Reset
          </button>
        )}
      </div>

      <div className="mt-4 space-y-4">
        <ProgressBar
          value={ready ? doneOverall : 0}
          max={allSlugs.length}
          label="Overall"
        />
        {TIERS.map((tier) => {
          const slugs = tierSlugs[tier];
          const done = ready ? slugs.filter((s) => completed.includes(s)).length : 0;
          return (
            <ProgressBar
              key={tier}
              value={done}
              max={slugs.length}
              label={tierMeta[tier].label}
              colorClass={tierColor[tier]}
            />
          );
        })}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-faint">
        Progress is saved in this browser only. Clearing site data resets it.
      </p>
    </section>
  );
}
