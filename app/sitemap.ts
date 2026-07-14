import type { MetadataRoute } from "next";
import { getAllLessons } from "@/lib/lessons";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lessons = getAllLessons().map((l) => ({
    url: `${site.url}/academy/${l.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/academy`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/academy/glossary`, changeFrequency: "monthly", priority: 0.7 },
    ...lessons,
  ];
}
