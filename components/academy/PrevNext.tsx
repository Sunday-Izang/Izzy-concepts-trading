import Link from "next/link";
import type { LessonMeta } from "@/lib/lessons";

export function PrevNext({
  prev,
  next,
}: {
  prev: LessonMeta | null;
  next: LessonMeta | null;
}) {
  return (
    <nav
      aria-label="Lesson navigation"
      className="grid gap-3 sm:grid-cols-2"
    >
      {prev ? (
        <Link
          href={`/academy/${prev.slug}`}
          className="group rounded-xl border border-line bg-surface p-4 transition-colors hover:border-faint"
        >
          <span className="text-xs font-medium uppercase tracking-wider text-faint">
            ← Previous
          </span>
          <span className="mt-1 block font-medium text-ink group-hover:underline group-hover:underline-offset-4">
            {prev.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}
      {next ? (
        <Link
          href={`/academy/${next.slug}`}
          className="group rounded-xl border border-line bg-surface p-4 text-right transition-colors hover:border-faint"
        >
          <span className="text-xs font-medium uppercase tracking-wider text-faint">
            Next →
          </span>
          <span className="mt-1 block font-medium text-ink group-hover:underline group-hover:underline-offset-4">
            {next.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}
    </nav>
  );
}
