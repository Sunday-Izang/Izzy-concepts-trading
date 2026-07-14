/**
 * Build-time asset generation, run automatically before `next build`
 * (see the "prebuild" script) or manually via `npm run assets`.
 *
 *  1. public/search-index.json  — full-text index of lessons + glossary
 *  2. public/cheatsheets/*.pdf  — one downloadable cheat sheet per tier
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const root = process.cwd();
const lessonsDir = path.join(root, "content", "lessons");
const publicDir = path.join(root, "public");
fs.mkdirSync(publicDir, { recursive: true });

// ---------------------------------------------------------------- helpers

const slugify = (t) =>
  t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Strip MDX/JSX/markdown down to searchable plain text. */
function mdxToText(source) {
  return (
    source
      // JSX self-closing + opening/closing component tags
      .replace(/<[A-Za-z][^>]*\/>/g, " ")
      .replace(/<\/?[A-Za-z][^>]*>/g, " ")
      // markdown tables: drop separator rows, keep cell text
      .replace(/^\|[-\s|:]+\|$/gm, " ")
      .replace(/\|/g, " ")
      // headings, emphasis, links
      .replace(/^#+\s*/gm, "")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[`>]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

// ---------------------------------------------------------------- search index

const lessons = fs
  .readdirSync(lessonsDir)
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => {
    const { data, content } = matter(
      fs.readFileSync(path.join(lessonsDir, f), "utf8")
    );
    return {
      slug: f.replace(/\.mdx$/, ""),
      title: data.title,
      description: data.description,
      tier: data.tier,
      order: data.order,
      text: mdxToText(content),
    };
  })
  .sort((a, b) => a.order - b.order);

const glossary = JSON.parse(
  fs.readFileSync(path.join(root, "content", "glossary.json"), "utf8")
);

fs.writeFileSync(
  path.join(publicDir, "search-index.json"),
  JSON.stringify({
    lessons,
    terms: glossary.map((g) => ({ ...g, anchor: slugify(g.term) })),
  })
);
console.log(`search-index.json: ${lessons.length} lessons, ${glossary.length} terms`);

// ---------------------------------------------------------------- cheat sheets

const RISK_LINE =
  "Risk warning: trading CFDs and leveraged products carries a high risk of loss; a majority of retail accounts lose money. Educational content only - not investment advice.";

const sheets = {
  beginner: {
    label: "Beginner",
    color: rgb(0.08, 0.45, 0.29),
    subtitle: "Lessons 1-4 - the foundations",
    sections: [
      {
        heading: "1. Introduction to trading",
        bullets: [
          "A market is an auction: price moves because buyers or sellers get more aggressive.",
          "Long = profit if price rises. Short = profit if price falls. Forex trades both ways natively.",
          "Retail traders access forex, gold and indices via leveraged CFDs - leverage multiplies losses too.",
          "Most retail traders lose money. Treat trading as a trainable skill with strict risk control.",
        ],
      },
      {
        heading: "2. Getting started roadmap",
        bullets: [
          "Four phases in order: education -> demo -> small live -> scaling. Never skip one.",
          "Exit each phase on evidence of DISCIPLINE, not profit. Demo profits prove little.",
          "First live account = emotional training at survivable size. Its income is irrelevant.",
          "Journal every trade from day one. The journal is how mistakes stop repeating.",
        ],
      },
      {
        heading: "3. Trading platforms",
        bullets: [
          "TradingView: best charts and analysis. MT5: near-universal execution standard.",
          "MT4: legacy workhorse with a huge EA ecosystem. cTrader: modern, transparent, fewer brokers.",
          "Sensible setup: TradingView (free) for analysis + MT5 demo for order practice.",
          "Drill the order ticket until automatic - 0.10 vs 1.0 lots is one keystroke and 10x the risk.",
        ],
      },
      {
        heading: "4. Currency pairs & metals",
        bullets: [
          "Base/quote: GBP/USD = dollars per pound. Buying the pair = long base, short quote.",
          "Pip = 0.0001 (0.01 on JPY pairs). Lots: standard 100k, mini 10k, micro 1k. ~$10/pip per standard lot.",
          "Majors = tightest spreads, deepest liquidity. Exotics = structurally expensive, gap-prone.",
          "Gold (XAU/USD) trends hard but swings big in dollar terms - size it smaller.",
        ],
      },
    ],
  },
  intermediate: {
    label: "Intermediate",
    color: rgb(0.11, 0.37, 0.84),
    subtitle: "Lessons 5-8 - the mechanics",
    sections: [
      {
        heading: "5. Trading sessions (approx. UTC)",
        bullets: [
          "Sydney 22-07 (thin) | Tokyo 00-09 (ranges) | London 08-17 (biggest) | New York 13-22.",
          "London/NY overlap 13-17 UTC: deepest liquidity, tightest spreads, biggest moves.",
          "Avoid rollover ~21-22 UTC (spreads balloon) and thin Friday afternoons; beware weekend gaps.",
          "Trade the same session daily and match the instrument to its active hours.",
        ],
      },
      {
        heading: "6. Bid, ask & spread",
        bullets: [
          "Two prices always: buy at the ask, sell at the bid. The gap (spread) is paid on every trade.",
          "Spreads widen when liquidity falls: news seconds, rollover, weekends, exotic pairs.",
          "Cost is relative: 1.2 pips is 2% of a 60-pip target but 40% of a 3-pip scalp.",
          "Compare brokers on all-in cost (spread + commission). Sudden widening = warning light.",
        ],
      },
      {
        heading: "7. Order types",
        bullets: [
          "Market = fill now, price uncertain. Limit = your price or better, fill uncertain.",
          "Buy limit below price / sell limit above (trade pullbacks). Buy stop above / sell stop below (trade breakouts).",
          "Stop loss converts unlimited risk into a chosen number. It goes in WITH the trade, always.",
          "Place stops where the idea is wrong, never where the loss feels comfortable. Never widen a stop.",
        ],
      },
      {
        heading: "8. Timeframes & top-down analysis",
        bullets: [
          "Higher timeframes = more weight, less noise. Lower = frequent but flaky signals.",
          "Top-down: bias on D1 -> setup zone on H4/H1 -> entry trigger on M15/M5. Ideas never flow upward.",
          "Best trades happen when timeframes align. When they conflict: wait. Flat is a position.",
          "Beginners: start on H4/D1 and keep the same combination for months.",
        ],
      },
    ],
  },
  advanced: {
    label: "Advanced",
    color: rgb(0.49, 0.35, 0.05),
    subtitle: "Lessons 9-12 - the edge",
    sections: [
      {
        heading: "9. Risk management",
        bullets: [
          "Risk 1-2% of equity per trade (the loss if the stop is hit). Streaks of 5-7 losses are normal.",
          "Drawdown maths: lose 50%, need +100% back. Capital preservation beats everything.",
          "Break-even win rates: 1:1 needs 50% | 1:2 needs 33.4% | 1:3 needs 25%. Structure beats accuracy.",
          "Size = (account x risk%) / (stop pips x pip value). Size is always calculated, never guessed.",
          "Procedures beat willpower: fixed risk, stop in with the order, hard daily loss limit, journal everything.",
        ],
      },
      {
        heading: "10. Technical analysis",
        bullets: [
          "Candles: body = conviction, wick = rejection. Meaningful only at significant levels.",
          "Support/resistance are ZONES from the daily chart; broken levels reverse roles.",
          "Identify the market state first (trend or range) - it dictates which tactics can work.",
          "Few indicators with distinct jobs (trend, momentum, ATR for stops). Overbought is not a sell signal.",
        ],
      },
      {
        heading: "11. Fundamental analysis",
        bullets: [
          "Currencies follow interest-rate expectations; hawkish = stronger, dovish = weaker.",
          "Markets move on ACTUAL vs FORECAST. Priced-in news barely moves anything.",
          "Gold: up on falling real rates, fear, weak dollar. Indices: love cuts and growth.",
          "Check the economic calendar every session. Don't hold tight stops through CPI/NFP/rate decisions.",
        ],
      },
      {
        heading: "12. Smart Money Concepts",
        bullets: [
          "Liquidity = stops clustered beyond obvious highs/lows. Price is often drawn to these pools.",
          "Sweep (spike + sharp reversal) = warning about stop placement and a reversal fingerprint.",
          "BOS confirms trend; CHoCH is the first structural crack. Mechanical trend rules.",
          "Playbook: HTF bias -> liquidity sweep -> CHoCH confirm -> order block / FVG entry -> opposing liquidity target.",
          "SMC changes nothing about risk: 1% sizing and hard invalidation still rule.",
        ],
      },
    ],
  },
};

const A4 = [595.28, 841.89];
const MARGIN = 48;

async function buildSheet(key, sheet) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  let page = doc.addPage(A4);
  let y = A4[1] - MARGIN;
  const width = A4[0] - MARGIN * 2;

  const wrap = (text, f, size, maxWidth) => {
    const words = text.split(" ");
    const lines = [];
    let line = "";
    for (const w of words) {
      const test = line ? line + " " + w : w;
      if (f.widthOfTextAtSize(test, size) > maxWidth && line) {
        lines.push(line);
        line = w;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  };

  const footer = (p) => {
    const lines = wrap(RISK_LINE, font, 7, width);
    let fy = MARGIN - 14;
    p.drawLine({
      start: { x: MARGIN, y: MARGIN + 2 },
      end: { x: A4[0] - MARGIN, y: MARGIN + 2 },
      thickness: 0.5,
      color: rgb(0.8, 0.8, 0.8),
    });
    fy = MARGIN - 8;
    for (const l of lines) {
      p.drawText(l, { x: MARGIN, y: fy, size: 7, font, color: rgb(0.45, 0.45, 0.45) });
      fy -= 9;
    }
  };

  const ensure = (needed) => {
    if (y - needed < MARGIN + 20) {
      footer(page);
      page = doc.addPage(A4);
      y = A4[1] - MARGIN;
    }
  };

  // Header
  page.drawText("IZZY CONCEPTS - TRADING ACADEMY", {
    x: MARGIN, y, size: 9, font: bold, color: rgb(0.45, 0.45, 0.45),
  });
  y -= 24;
  page.drawText(`${sheet.label} Cheat Sheet`, {
    x: MARGIN, y, size: 24, font: bold, color: rgb(0.1, 0.1, 0.12),
  });
  y -= 16;
  page.drawText(sheet.subtitle, {
    x: MARGIN, y, size: 11, font, color: sheet.color,
  });
  y -= 10;
  page.drawLine({
    start: { x: MARGIN, y },
    end: { x: A4[0] - MARGIN, y },
    thickness: 1.5,
    color: sheet.color,
  });
  y -= 24;

  for (const section of sheets[key].sections) {
    ensure(60);
    page.drawText(section.heading, {
      x: MARGIN, y, size: 12.5, font: bold, color: rgb(0.1, 0.1, 0.12),
    });
    y -= 17;
    for (const b of section.bullets) {
      const lines = wrap(b, font, 9.5, width - 14);
      ensure(lines.length * 12 + 6);
      page.drawText("-", { x: MARGIN, y, size: 9.5, font: bold, color: sheet.color });
      for (const l of lines) {
        page.drawText(l, { x: MARGIN + 14, y, size: 9.5, font, color: rgb(0.2, 0.2, 0.22) });
        y -= 12;
      }
      y -= 3;
    }
    y -= 12;
  }

  footer(page);
  const bytes = await doc.save();
  const out = path.join(publicDir, "cheatsheets", `${key}.pdf`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, bytes);
  console.log(`cheatsheets/${key}.pdf (${(bytes.length / 1024).toFixed(0)} KB)`);
}

for (const [key, sheet] of Object.entries(sheets)) {
  await buildSheet(key, sheet);
}
