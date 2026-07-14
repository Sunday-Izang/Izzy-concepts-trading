import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Broker Reviews",
  description:
    "Independent reviews of regulated forex and CFD brokers — spreads, execution, regulation and withdrawals. Coming soon.",
  robots: { index: false },
};

export default function BrokersPage() {
  return (
    <ComingSoon
      eyebrow="Coming in phase 2"
      title="Broker reviews"
      body="We're testing regulated brokers on the things that actually matter: real spreads during London and New York, execution quality, regulation, and whether withdrawals arrive. Reviews will cover options for UK, EU, Nigerian and other emerging-market traders. Until then, the Academy will teach you exactly what to look for in a broker."
    />
  );
}
