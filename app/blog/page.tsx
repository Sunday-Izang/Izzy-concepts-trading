import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Market structure notes, session recaps and deeper dives from Izzy Concepts. Coming soon.",
  robots: { index: false },
};

export default function BlogPage() {
  return (
    <ComingSoon
      eyebrow="Coming soon"
      title="The blog"
      body="Longer-form pieces that don't fit the curriculum: market structure notes, session recaps, and honest post-mortems. While it's in the works, the Academy has twelve full lessons ready to read."
    />
  );
}
