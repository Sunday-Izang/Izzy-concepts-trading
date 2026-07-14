"use client";

import Link from "next/link";
import { useProgress } from "@/components/progress/ProgressProvider";

export interface PrereqRef {
  slug: string;
  title: string;
}

/**
 * The "prerequisites note" at the top of every lesson.
 * Links back to the lessons this one builds on, and — once progress has
 * loaded — flags any that the reader hasn't completed yet.
 */
export function PrereqBanner({ prereqs }: { prereqs: PrereqRef[] }) {
  const { isComplete, ready } = useProgress();

  if (prereqs.length === 0) {
    return (
      <p className="rounded-lg border border-line bg-surface px-4 py-3 text-sm text-muted">
        <span className="font-medium text-ink">No prerequisites.</span> This is
        where the curriculum starts.
      </p>
    );
  }

  const missing = ready ? prereqs.filter((p) => !isComplete(p.slug)) : [];
  const warn = missing.length > 0;

  return (
    <div
      className={`rounded-lg border px-4 py-3 text-sm ${
        warn
          ? "border-tier-gold/40 bg-tier-gold-bg/60"
          : "border-line bg-surface"
      }`}
    >
      <p className="text-muted">
        <span className="font-medium text-ink">This lesson builds on:</span>{" "}
        {prereqs.map((p, i) => (
          <span key={p.slug}>
            {i > 0 && ", "}
            <Link
              href={`/academy/${p.slug}`}
              className="font-medium text-accent underline underline-offset-2"
            >
              {p.title}
            </Link>
            {ready && isComplete(p.slug) && (
              <span className="text-tier-green" aria-label="(completed)"> ✓</span>
            )}
          </span>
        ))}
      </p>
      {warn && (
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          You haven&apos;t completed{" "}
          {missing.map((p) => p.title).join(" and ")} yet. The concepts below
          assume you have — consider finishing {missing.length === 1 ? "it" : "them"} first.
        </p>
      )}
    </div>
  );
}
