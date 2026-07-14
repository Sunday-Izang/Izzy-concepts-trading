import Link from "next/link";
import type { Metadata } from "next";
import { getAllLessons } from "@/lib/lessons";
import { TIERS, tierMeta, type Tier } from "@/lib/tiers";
import { TierBadge } from "@/components/TierBadge";
import { LessonList } from "@/components/academy/LessonList";
import { AcademyProgress } from "@/components/progress/AcademyProgress";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trading Academy",
  description:
    "A free, structured trading curriculum: 12 lessons from complete beginner to Smart Money Concepts, ordered so you never meet a concept before its prerequisites.",
  alternates: { canonical: `${site.url}/academy` },
  openGraph: {
    title: "Trading Academy — Izzy Concepts",
    description:
      "12 lessons from complete beginner to Smart Money Concepts, in the right order.",
    url: `${site.url}/academy`,
  },
};

export default function AcademyPage() {
  const lessons = getAllLessons();
  const titles = Object.fromEntries(lessons.map((l) => [l.slug, l.title]));
  const tierSlugs = Object.fromEntries(
    TIERS.map((t) => [t, lessons.filter((l) => l.tier === t).map((l) => l.slug)])
  ) as Record<Tier, string[]>;

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Izzy Concepts Trading Academy",
    description: metadata.description,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    isAccessibleForFree: true,
    inLanguage: "en",
    hasPart: lessons.map((l) => ({
      "@type": "LearningResource",
      name: l.title,
      url: `${site.url}/academy/${l.slug}`,
      educationalLevel: l.tier,
      position: l.order,
    })),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          The Academy
        </p>
        <h1
          className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
          style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
        >
          The curriculum
        </h1>
        <p className="mt-4 leading-relaxed text-muted">
          Twelve lessons, three tiers, strictly ordered from simple to complex.
          Every lesson lists what it builds on, and you can&apos;t mark a lesson
          complete until you&apos;ve finished its prerequisites. Work top to
          bottom and nothing will be over your head.
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
        <div className="space-y-12 lg:order-1">
          {TIERS.map((tier) => {
            const tierLessons = lessons.filter((l) => l.tier === tier);
            return (
              <section key={tier} aria-labelledby={`tier-${tier}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <TierBadge tier={tier} />
                    <h2
                      id={`tier-${tier}`}
                      className="text-xl font-semibold tracking-tight text-ink"
                      style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
                    >
                      {tierMeta[tier].label}
                    </h2>
                  </div>
                  <a
                    href={`/cheatsheets/${tier}.pdf`}
                    download
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline hover:underline-offset-4"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                    </svg>
                    Cheat sheet (PDF)
                  </a>
                </div>
                <p className="mt-2 text-sm text-muted">{tierMeta[tier].blurb}</p>
                <div className="mt-4">
                  <LessonList lessons={tierLessons} titles={titles} />
                </div>
              </section>
            );
          })}

          <section aria-labelledby="glossary-heading">
            <h2
              id="glossary-heading"
              className="text-xl font-semibold tracking-tight text-ink"
              style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
            >
              Reference
            </h2>
            <Link
              href="/academy/glossary"
              className="group mt-4 block rounded-xl border border-line bg-surface px-5 py-4 transition-colors hover:border-faint"
            >
              <span className="font-medium text-ink group-hover:underline group-hover:underline-offset-4">
                Trading glossary
              </span>
              <span className="mt-1 block text-sm text-muted">
                40+ terms, searchable and filterable — from pip to fair value gap.
              </span>
            </Link>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24">
          <AcademyProgress tierSlugs={tierSlugs} />
        </aside>
      </div>
    </div>
  );
}
