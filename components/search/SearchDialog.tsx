"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { TierBadge } from "@/components/TierBadge";
import type { Tier } from "@/lib/tiers";

interface LessonDoc {
  slug: string;
  title: string;
  description: string;
  tier: Tier;
  order: number;
  text: string;
}

interface TermDoc {
  term: string;
  category: string;
  definition: string;
  anchor: string;
}

interface SearchIndex {
  lessons: LessonDoc[];
  terms: TermDoc[];
}

interface Result {
  key: string;
  href: string;
  title: string;
  kind: "lesson" | "term";
  tier?: Tier;
  snippet: string;
  score: number;
}

function makeSnippet(text: string, query: string, length = 130): string {
  const i = text.toLowerCase().indexOf(query.toLowerCase());
  if (i === -1) return text.slice(0, length) + (text.length > length ? "…" : "");
  const start = Math.max(0, i - 40);
  const slice = text.slice(start, start + length);
  return (start > 0 ? "…" : "") + slice + (start + length < text.length ? "…" : "");
}

function countOccurrences(haystack: string, needle: string): number {
  if (!needle) return 0;
  let count = 0;
  let i = haystack.indexOf(needle);
  while (i !== -1 && count < 50) {
    count++;
    i = haystack.indexOf(needle, i + needle.length);
  }
  return count;
}

function search(index: SearchIndex, query: string): Result[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const tokens = q.split(/\s+/).filter((t) => t.length > 1);

  const results: Result[] = [];

  for (const l of index.lessons) {
    const title = l.title.toLowerCase();
    const text = l.text.toLowerCase();
    let score = 0;
    if (title.includes(q)) score += 30;
    for (const t of tokens) {
      if (title.includes(t)) score += 10;
      score += Math.min(countOccurrences(text, t), 12);
    }
    if (score > 0) {
      results.push({
        key: `lesson-${l.slug}`,
        href: `/academy/${l.slug}`,
        title: l.title,
        kind: "lesson",
        tier: l.tier,
        snippet: makeSnippet(l.text, q),
        score,
      });
    }
  }

  for (const t of index.terms) {
    const term = t.term.toLowerCase();
    const def = t.definition.toLowerCase();
    let score = 0;
    if (term.includes(q)) score += 40;
    for (const tok of tokens) {
      if (term.includes(tok)) score += 12;
      score += Math.min(countOccurrences(def, tok), 8);
    }
    if (score > 0) {
      results.push({
        key: `term-${t.anchor}`,
        href: `/academy/glossary#${t.anchor}`,
        title: t.term,
        kind: "term",
        snippet: makeSnippet(t.definition, q),
        score,
      });
    }
  }

  return results.sort((a, b) => b.score - a.score).slice(0, 12);
}

export function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [index, setIndex] = useState<SearchIndex | null>(null);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && !index) {
      fetch("/search-index.json")
        .then((r) => r.json())
        .then(setIndex)
        .catch(() => setIndex({ lessons: [], terms: [] }));
    }
  }, [open, index]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(
    () => (index ? search(index, query) : []),
    [index, query]
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search lessons and glossary"
        className="w-full max-w-xl overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0 text-faint" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lessons and glossary…"
            className="w-full bg-transparent py-3.5 text-base text-ink placeholder:text-faint focus:outline-none"
            aria-label="Search lessons and glossary"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-line px-1.5 py-0.5 text-xs text-faint hover:text-ink"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto">
          {query.trim().length >= 2 && results.length === 0 && index && (
            <p className="px-4 py-8 text-center text-sm text-muted">
              No results for “{query}”.
            </p>
          )}
          {query.trim().length < 2 && (
            <p className="px-4 py-8 text-center text-sm text-muted">
              Type at least two characters to search all lessons and glossary terms.
            </p>
          )}
          <ul>
            {results.map((r) => (
              <li key={r.key} className="border-b border-line last:border-0">
                <Link
                  href={r.href}
                  onClick={onClose}
                  className="block px-4 py-3 transition-colors hover:bg-raised"
                >
                  <span className="flex items-center gap-2">
                    <span className="font-medium text-ink">{r.title}</span>
                    {r.kind === "lesson" && r.tier ? (
                      <TierBadge tier={r.tier} />
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-raised px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-muted">
                        Glossary
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">
                    {r.snippet}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
