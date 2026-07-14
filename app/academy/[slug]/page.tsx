import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllLessons, getLesson, getAdjacentLessons } from "@/lib/lessons";
import { TierBadge } from "@/components/TierBadge";
import { PrereqBanner } from "@/components/academy/PrereqBanner";
import { MarkComplete } from "@/components/academy/MarkComplete";
import { PrevNext } from "@/components/academy/PrevNext";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllLessons().map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return {};
  return {
    title: lesson.title,
    description: lesson.description,
    alternates: { canonical: `${site.url}/academy/${lesson.slug}` },
    openGraph: {
      type: "article",
      title: `${lesson.title} — ${site.name}`,
      description: lesson.description,
      url: `${site.url}/academy/${lesson.slug}`,
    },
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  const { prev, next } = getAdjacentLessons(slug);
  const prereqs = lesson.prerequisites.map((p) => {
    const l = getLesson(p)!;
    return { slug: l.slug, title: l.title };
  });

  const { content } = await compileMDX({
    source: lesson.content,
    components: mdxComponents,
    options: {
      mdxOptions: { remarkPlugins: [remarkGfm] },
    },
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: lesson.title,
    description: lesson.description,
    url: `${site.url}/academy/${lesson.slug}`,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    isPartOf: {
      "@type": "Course",
      name: "Izzy Concepts Trading Academy",
      url: `${site.url}/academy`,
    },
    timeRequired: `PT${lesson.readingTime}M`,
    educationalLevel: lesson.tier,
    inLanguage: "en",
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <TierBadge tier={lesson.tier} />
          <span>Lesson {lesson.order} of {getAllLessons().length}</span>
          <span aria-hidden="true">·</span>
          <span>{lesson.readingTime} min read</span>
        </div>
        <h1
          className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl"
          style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
        >
          {lesson.title}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          {lesson.description}
        </p>
        <div className="mt-6">
          <PrereqBanner prereqs={prereqs} />
        </div>
      </header>

      <div className="article mt-4">{content}</div>

      <div className="mt-10 border-t border-line pt-8">
        <MarkComplete slug={lesson.slug} prereqs={prereqs} />
      </div>

      <div className="mt-8">
        <PrevNext prev={prev} next={next} />
      </div>
    </article>
  );
}
