import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Tier } from "./tiers";

export interface LessonMeta {
  slug: string;
  title: string;
  description: string;
  tier: Tier;
  order: number;
  prerequisites: string[]; // slugs of earlier lessons this one builds on
  readingTime: number; // minutes
}

export interface Lesson extends LessonMeta {
  content: string; // raw MDX body
}

const LESSONS_DIR = path.join(process.cwd(), "content", "lessons");

function readingTimeMinutes(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function parseLesson(filename: string): Lesson {
  const raw = fs.readFileSync(path.join(LESSONS_DIR, filename), "utf8");
  const { data, content } = matter(raw);
  const slug = filename.replace(/\.mdx$/, "");

  for (const field of ["title", "description", "tier", "order"]) {
    if (data[field] === undefined) {
      throw new Error(`Lesson "${filename}" is missing frontmatter field "${field}"`);
    }
  }

  return {
    slug,
    title: data.title,
    description: data.description,
    tier: data.tier,
    order: data.order,
    prerequisites: data.prerequisites ?? [],
    readingTime: readingTimeMinutes(content),
    content,
  };
}

let cache: Lesson[] | null = null;

/**
 * All lessons, sorted by curriculum order.
 *
 * Enforces the core curriculum rule at build time: every prerequisite
 * must come EARLIER in the curriculum than the lesson that requires it.
 * A violation fails the build rather than shipping an out-of-order syllabus.
 */
export function getAllLessons(): Lesson[] {
  if (cache) return cache;

  const lessons = fs
    .readdirSync(LESSONS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map(parseLesson)
    .sort((a, b) => a.order - b.order);

  const bySlug = new Map(lessons.map((l) => [l.slug, l]));
  for (const lesson of lessons) {
    for (const prereq of lesson.prerequisites) {
      const p = bySlug.get(prereq);
      if (!p) {
        throw new Error(
          `Lesson "${lesson.slug}" lists unknown prerequisite "${prereq}"`
        );
      }
      if (p.order >= lesson.order) {
        throw new Error(
          `Curriculum order violation: "${lesson.slug}" (order ${lesson.order}) requires "${prereq}" (order ${p.order}), which does not come before it`
        );
      }
    }
  }

  cache = lessons;
  return lessons;
}

export function getLesson(slug: string): Lesson | undefined {
  return getAllLessons().find((l) => l.slug === slug);
}

export function getAdjacentLessons(slug: string): {
  prev: LessonMeta | null;
  next: LessonMeta | null;
} {
  const lessons = getAllLessons();
  const i = lessons.findIndex((l) => l.slug === slug);
  return {
    prev: i > 0 ? lessons[i - 1] : null,
    next: i >= 0 && i < lessons.length - 1 ? lessons[i + 1] : null,
  };
}

export function getLessonsByTier(tier: Tier): Lesson[] {
  return getAllLessons().filter((l) => l.tier === tier);
}
