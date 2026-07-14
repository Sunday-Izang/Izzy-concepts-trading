import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Prop Firm Guide",
  description:
    "Funded-account challenges explained: rules, drawdown limits, realistic pass rates and payout reliability. Coming soon.",
  robots: { index: false },
};

export default function PropFirmsPage() {
  return (
    <ComingSoon
      eyebrow="Coming in phase 3"
      title="Prop firm guide"
      body="Funded accounts let you trade a firm's capital instead of your own — but the challenge rules, drawdown limits and payout terms decide whether that's an opportunity or an expensive lottery ticket. We're building an honest guide to how these firms work and which ones reliably pay. The risk management lesson in the Academy is the best preparation you can do now."
    />
  );
}
