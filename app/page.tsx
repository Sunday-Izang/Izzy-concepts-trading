import Link from "next/link";
import type { Metadata } from "next";
import { getAllLessons } from "@/lib/lessons";
import { TIERS, tierMeta } from "@/lib/tiers";
import { TierBadge } from "@/components/TierBadge";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: site.url },
};

export default function HomePage() {
  const lessons = getAllLessons();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Hero */}
      <section className="border-b border-line py-16 sm:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Trading education, in the right order
        </p>
        <h1
          className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-6xl"
          style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
        >
          Learn to trade properly. No hype, no shortcuts.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          A structured curriculum for retail traders — forex, gold and indices —
          that starts from zero and never puts an advanced concept before its
          prerequisites. Free, plain-English, and honest about the risk.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/academy"
            className="inline-flex h-12 items-center rounded-lg bg-accent px-6 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
          >
            Start the Academy
          </Link>
          <Link
            href="/academy/glossary"
            className="inline-flex h-12 items-center rounded-lg border border-line px-6 text-sm font-semibold text-ink transition-colors hover:border-faint"
          >
            Browse the glossary
          </Link>
        </div>
      </section>

      {/* Curriculum overview */}
      <section className="py-16 sm:py-20" aria-labelledby="curriculum-heading">
        <h2
          id="curriculum-heading"
          className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
        >
          A curriculum, not a content dump
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          Twelve lessons in three tiers, ordered strictly simple → complex. Each
          lesson tells you what it builds on, and your progress is tracked as
          you go.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {TIERS.map((tier) => {
            const tierLessons = lessons.filter((l) => l.tier === tier);
            return (
              <div
                key={tier}
                className="rounded-xl border border-line bg-surface p-5 sm:p-6"
              >
                <TierBadge tier={tier} />
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {tierMeta[tier].blurb}
                </p>
                <ol className="mt-4 space-y-2 border-t border-line pt-4">
                  {tierLessons.map((l) => (
                    <li key={l.slug}>
                      <Link
                        href={`/academy/${l.slug}`}
                        className="group flex gap-2 text-sm"
                      >
                        <span className="tabular-nums text-faint">
                          {String(l.order).padStart(2, "0")}
                        </span>
                        <span className="text-ink group-hover:underline group-hover:underline-offset-4">
                          {l.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </section>

      {/* Coming soon */}
      <section className="border-t border-line py-16" aria-labelledby="coming-heading">
        <h2
          id="coming-heading"
          className="text-2xl font-semibold tracking-tight text-ink"
          style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
        >
          Coming next
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              href: "/brokers",
              title: "Broker reviews",
              body: "Regulated brokers compared on spreads, execution and withdrawal reliability — including options for Nigerian and EU traders.",
            },
            {
              href: "/prop-firms",
              title: "Prop firm guide",
              body: "Funded-account challenges explained: rules, realistic pass rates, and which firms actually pay out.",
            },
            {
              href: "/blog",
              title: "The blog",
              body: "Market structure notes, session recaps and deeper dives that don't fit the curriculum.",
            },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group rounded-xl border border-line bg-surface p-5 transition-colors hover:border-faint"
            >
              <h3 className="font-semibold text-ink group-hover:underline group-hover:underline-offset-4">
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.body}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-faint">
                In development
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
