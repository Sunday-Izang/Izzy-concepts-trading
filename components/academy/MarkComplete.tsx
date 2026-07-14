"use client";

import { useProgress } from "@/components/progress/ProgressProvider";
import type { PrereqRef } from "./PrereqBanner";

/**
 * Completion is gated on prerequisites: you can read ahead, but you can't
 * mark a lesson complete until everything it builds on is complete. This is
 * the hard "simple before complex" enforcement in the UI.
 */
export function MarkComplete({
  slug,
  prereqs,
}: {
  slug: string;
  prereqs: PrereqRef[];
}) {
  const { isComplete, toggle, ready } = useProgress();

  if (!ready) {
    return <div className="h-11" aria-hidden="true" />;
  }

  const done = isComplete(slug);
  const missing = prereqs.filter((p) => !isComplete(p.slug));
  const blocked = !done && missing.length > 0;

  return (
    <div>
      <button
        type="button"
        onClick={() => toggle(slug)}
        disabled={blocked}
        className={`inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors ${
          done
            ? "bg-tier-green-bg text-tier-green hover:opacity-80"
            : blocked
              ? "cursor-not-allowed border border-line text-faint"
              : "bg-accent text-bg hover:opacity-90"
        }`}
      >
        {done ? (
          <>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Completed — tap to undo
          </>
        ) : (
          "Mark lesson complete"
        )}
      </button>
      {blocked && (
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Complete {missing.map((p) => p.title).join(" and ")} first — this
          lesson builds directly on {missing.length === 1 ? "it" : "them"}.
        </p>
      )}
    </div>
  );
}
