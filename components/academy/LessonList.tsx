"use client";

import Link from "next/link";
import { useProgress } from "@/components/progress/ProgressProvider";
import { TierBadge } from "@/components/TierBadge";
import type { LessonMeta } from "@/lib/lessons";

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

/**
 * Curriculum-order enforcement, visible in the UI:
 * a lesson whose prerequisites aren't complete renders in a "locked"
 * state — dimmed, lock icon, and an explicit "complete X first" note.
 * The lesson stays readable (we never wall off content), but the visual
 * hierarchy pushes the learner along the simple → complex path.
 */
export function LessonList({
  lessons,
  titles,
}: {
  lessons: LessonMeta[];
  titles: Record<string, string>;
}) {
  const { isComplete, ready } = useProgress();

  return (
    <ol className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
      {lessons.map((lesson) => {
        const done = ready && isComplete(lesson.slug);
        const missing = ready
          ? lesson.prerequisites.filter((p) => !isComplete(p))
          : [];
        const locked = ready && !done && missing.length > 0;

        return (
          <li key={lesson.slug}>
            <Link
              href={`/academy/${lesson.slug}`}
              className={`group flex gap-4 px-4 py-4 transition-colors hover:bg-raised sm:px-5 ${
                locked ? "opacity-60" : ""
              }`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums ${
                  done
                    ? "border-transparent bg-tier-green-bg text-tier-green"
                    : "border-line text-muted"
                }`}
                aria-hidden="true"
              >
                {done ? <CheckIcon /> : lesson.order}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-medium text-ink group-hover:underline group-hover:underline-offset-4">
                    {lesson.title}
                  </span>
                  {done && <span className="sr-only">(completed)</span>}
                  {locked && (
                    <span className="inline-flex items-center gap-1 text-xs text-faint">
                      <LockIcon />
                      <span className="sr-only">Prerequisites incomplete.</span>
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">
                  {lesson.description}
                </span>
                {locked && (
                  <span className="mt-1.5 block text-xs text-faint">
                    Complete{" "}
                    {missing.map((slug, i) => (
                      <span key={slug}>
                        {i > 0 && (i === missing.length - 1 ? " and " : ", ")}
                        <span className="font-medium text-muted">
                          {titles[slug] ?? slug}
                        </span>
                      </span>
                    ))}{" "}
                    first.
                  </span>
                )}
                <span className="mt-1.5 flex items-center gap-2 text-xs text-faint">
                  <TierBadge tier={lesson.tier} />
                  <span>{lesson.readingTime} min read</span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
