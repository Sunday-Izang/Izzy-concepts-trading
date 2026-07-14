"use client";

import { useMemo, useState } from "react";
import type { GlossaryEntry } from "@/lib/glossary";
import { slugify } from "@/lib/slugify";

export function GlossaryList({
  entries,
  categories,
}: {
  entries: GlossaryEntry[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((e) => {
      if (category !== "All" && e.category !== category) return false;
      if (!q) return true;
      return (
        e.term.toLowerCase().includes(q) ||
        e.definition.toLowerCase().includes(q)
      );
    });
  }, [entries, query, category]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search glossary terms</span>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search terms…"
            className="w-full rounded-lg border border-line bg-surface py-2.5 pl-10 pr-4 text-base text-ink placeholder:text-faint focus:border-accent focus:outline-none"
          />
        </label>
      </div>

      <div
        className="mt-3 flex flex-wrap gap-1.5"
        role="group"
        aria-label="Filter by category"
      >
        {["All", ...categories].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              category === c
                ? "border-accent bg-accent text-bg"
                : "border-line text-muted hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs text-faint" aria-live="polite">
        {filtered.length} of {entries.length} terms
      </p>

      <dl className="mt-4 divide-y divide-line rounded-xl border border-line bg-surface">
        {filtered.map((e) => (
          <div
            key={e.term}
            id={slugify(e.term)}
            className="scroll-mt-24 px-4 py-4 target:bg-raised sm:px-5"
          >
            <dt className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-ink">{e.term}</span>
              <span className="rounded-full bg-raised px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-faint">
                {e.category}
              </span>
            </dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-muted">
              {e.definition}
            </dd>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="px-4 py-8 text-center text-sm text-muted">
            No terms match “{query}”.
          </p>
        )}
      </dl>
    </div>
  );
}
