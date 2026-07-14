import type { Metadata } from "next";
import { glossary, glossaryCategories } from "@/lib/glossary";
import { GlossaryList } from "@/components/academy/GlossaryList";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trading Glossary",
  description:
    "Plain-English definitions of 40+ trading terms — pips, lots, leverage, order types, candlesticks, order blocks, fair value gaps and more.",
  alternates: { canonical: `${site.url}/academy/glossary` },
  openGraph: {
    title: "Trading Glossary — Izzy Concepts",
    description: "Plain-English definitions of 40+ trading terms.",
    url: `${site.url}/academy/glossary`,
  },
};

export default function GlossaryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Izzy Concepts Trading Glossary",
    url: `${site.url}/academy/glossary`,
    hasDefinedTerm: glossary.map((e) => ({
      "@type": "DefinedTerm",
      name: e.term,
      description: e.definition,
    })),
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          The Academy
        </p>
        <h1
          className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
        >
          Glossary
        </h1>
        <p className="mt-3 leading-relaxed text-muted">
          Every term used in the curriculum, defined in plain English. Search,
          or filter by category.
        </p>
      </header>
      <div className="mt-8">
        <GlossaryList entries={glossary} categories={glossaryCategories} />
      </div>
    </div>
  );
}
