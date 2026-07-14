export const site = {
  name: "Izzy Concepts",
  tagline: "Trading education without the hype",
  description:
    "A structured, plain-English trading academy for retail traders. Forex, gold and indices — from first principles to advanced concepts, in the right order.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://izzyconceptstrading.com",
  twitter: "@izzyconcepts",
};

export const nav = [
  { href: "/academy", label: "Academy" },
  { href: "/brokers", label: "Brokers" },
  { href: "/prop-firms", label: "Prop Firms" },
  { href: "/blog", label: "Blog" },
] as const;

export const riskWarning =
  "Trading CFDs and other leveraged products carries a high risk of losing money rapidly. A majority of retail investor accounts lose money when trading leveraged products. You should consider whether you understand how these products work and whether you can afford to take the high risk of losing your money. Nothing on this site is investment advice.";
