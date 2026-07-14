import glossaryData from "@/content/glossary.json";

export interface GlossaryEntry {
  term: string;
  category: string;
  definition: string;
}

export const glossary: GlossaryEntry[] = (glossaryData as GlossaryEntry[]).sort(
  (a, b) => a.term.localeCompare(b.term)
);

export const glossaryCategories: string[] = [
  ...new Set(glossary.map((e) => e.category)),
].sort();
