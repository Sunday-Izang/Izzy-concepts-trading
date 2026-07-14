export type Tier = "beginner" | "intermediate" | "advanced";

export const TIERS: Tier[] = ["beginner", "intermediate", "advanced"];

export const tierMeta: Record<
  Tier,
  { label: string; blurb: string }
> = {
  beginner: {
    label: "Beginner",
    blurb: "What markets are, how to get started, and the tools of the trade.",
  },
  intermediate: {
    label: "Intermediate",
    blurb: "The mechanics: sessions, spreads, order types and timeframes.",
  },
  advanced: {
    label: "Advanced",
    blurb: "Risk, technical and fundamental analysis, and Smart Money Concepts.",
  },
};
