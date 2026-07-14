"use client";

import { useState } from "react";

type PartId = "body" | "upper-wick" | "lower-wick" | "open" | "close" | "high" | "low";

const parts: Record<
  PartId,
  { label: string; bullish: string; bearish: string }
> = {
  body: {
    label: "Body",
    bullish:
      "The thick rectangle between the open and the close. A green (bullish) body means the close is above the open — buyers won the period. A tall body signals conviction; a tiny body signals indecision.",
    bearish:
      "The thick rectangle between the open and the close. A red (bearish) body means the close is below the open — sellers won the period. A tall body signals conviction; a tiny body signals indecision.",
  },
  "upper-wick": {
    label: "Upper wick",
    bullish:
      "The thin line above the body, from the top of the body to the period's highest price. A long upper wick means buyers pushed price up but sellers forced it back down — rejection of higher prices.",
    bearish:
      "The thin line above the body, up to the period's highest price. A long upper wick on a red candle shows a failed rally: price went up, got sold, and closed weak.",
  },
  "lower-wick": {
    label: "Lower wick",
    bullish:
      "The thin line below the body, down to the period's lowest price. A long lower wick means sellers pushed price down but buyers absorbed the selling — rejection of lower prices.",
    bearish:
      "The thin line below the body, down to the period's lowest price. Even on a red candle, a long lower wick shows buyers stepped in below — the sell-off didn't fully hold.",
  },
  open: {
    label: "Open",
    bullish:
      "The first traded price of the period. On a bullish (green) candle the open is at the BOTTOM of the body, because price closed higher than it started.",
    bearish:
      "The first traded price of the period. On a bearish (red) candle the open is at the TOP of the body, because price closed lower than it started.",
  },
  close: {
    label: "Close",
    bullish:
      "The last traded price of the period — the most watched of the four prices. On a bullish (green) candle the close sits at the TOP of the body.",
    bearish:
      "The last traded price of the period — the most watched of the four prices. On a bearish (red) candle the close sits at the BOTTOM of the body.",
  },
  high: {
    label: "High",
    bullish: "The single highest price traded during the period — the tip of the upper wick.",
    bearish: "The single highest price traded during the period — the tip of the upper wick.",
  },
  low: {
    label: "Low",
    bullish: "The single lowest price traded during the period — the tip of the lower wick.",
    bearish: "The single lowest price traded during the period — the tip of the lower wick.",
  },
};

const partOrder: PartId[] = ["body", "upper-wick", "lower-wick", "open", "close", "high", "low"];

export function CandlestickDiagram() {
  const [active, setActive] = useState<PartId>("body");
  const [bearish, setBearish] = useState(false);

  const color = bearish ? "var(--down)" : "var(--up)";
  // Geometry (viewBox 0 0 300 300). Body between y=95 and y=205.
  const bodyTop = 95;
  const bodyBottom = 205;
  const highY = 35;
  const lowY = 265;
  const cx = 110;
  const bodyW = 52;

  const openY = bearish ? bodyTop : bodyBottom;
  const closeY = bearish ? bodyBottom : bodyTop;

  const hotspot = (id: PartId) => ({
    onMouseEnter: () => setActive(id),
    onFocus: () => setActive(id),
    onClick: () => setActive(id),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setActive(id);
      }
    },
    tabIndex: 0,
    role: "button",
    "aria-label": `${parts[id].label}: show explanation`,
    "aria-pressed": active === id,
    style: { cursor: "pointer", outline: "none" } as React.CSSProperties,
  });

  const hl = (id: PartId) => (active === id ? 1 : 0);

  return (
    <figure className="my-8 rounded-xl border border-line bg-surface p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <figcaption className="text-sm font-semibold uppercase tracking-wider text-muted">
          Anatomy of a candlestick
        </figcaption>
        <div className="flex rounded-lg border border-line p-0.5" role="group" aria-label="Candle direction">
          <button
            type="button"
            onClick={() => setBearish(false)}
            aria-pressed={!bearish}
            className={`rounded-md px-3 py-1 text-xs font-semibold ${!bearish ? "bg-tier-green-bg text-tier-green" : "text-muted"}`}
          >
            Bullish
          </button>
          <button
            type="button"
            onClick={() => setBearish(true)}
            aria-pressed={bearish}
            className={`rounded-md px-3 py-1 text-xs font-semibold ${bearish ? "bg-tier-gold-bg text-down" : "text-muted"}`}
          >
            Bearish
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
        <svg
          viewBox="0 0 300 300"
          width="230"
          className="mx-auto h-auto max-w-full"
          aria-hidden="true"
        >
          {/* wicks */}
          <g {...hotspot("upper-wick")}>
            <rect x={cx - 12} y={highY} width="24" height={bodyTop - highY} fill="transparent" />
            <line x1={cx} y1={highY} x2={cx} y2={bodyTop} stroke={color} strokeWidth={hl("upper-wick") ? 5 : 3} />
          </g>
          <g {...hotspot("lower-wick")}>
            <rect x={cx - 12} y={bodyBottom} width="24" height={lowY - bodyBottom} fill="transparent" />
            <line x1={cx} y1={bodyBottom} x2={cx} y2={lowY} stroke={color} strokeWidth={hl("lower-wick") ? 5 : 3} />
          </g>
          {/* body */}
          <g {...hotspot("body")}>
            <rect
              x={cx - bodyW / 2}
              y={bodyTop}
              width={bodyW}
              height={bodyBottom - bodyTop}
              fill={color}
              rx="3"
              opacity={hl("body") ? 1 : 0.85}
              stroke={hl("body") ? "var(--accent)" : "none"}
              strokeWidth="2.5"
            />
          </g>
          {/* price level markers */}
          {(
            [
              ["high", highY, "High"],
              ["close", closeY, bearish ? "Close" : "Close"],
              ["open", openY, "Open"],
              ["low", lowY, "Low"],
            ] as [PartId, number, string][]
          ).map(([id, y, label]) => (
            <g key={id} {...hotspot(id)}>
              <line
                x1={cx + bodyW / 2 + 8}
                y1={y}
                x2={215}
                y2={y}
                stroke={active === id ? "var(--accent)" : "var(--line)"}
                strokeWidth={active === id ? 2 : 1.5}
                strokeDasharray="4 3"
              />
              <text
                x={222}
                y={y + 4}
                fontSize="14"
                fontWeight={active === id ? 700 : 500}
                fill={active === id ? "var(--accent)" : "var(--muted)"}
                fontFamily="inherit"
              >
                {label}
              </text>
            </g>
          ))}
        </svg>

        <div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Candle parts">
            {partOrder.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setActive(id)}
                aria-pressed={active === id}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active === id
                    ? "border-accent bg-accent text-bg"
                    : "border-line text-muted hover:text-ink"
                }`}
              >
                {parts[id].label}
              </button>
            ))}
          </div>
          <p
            className="mt-3 min-h-[5.5rem] text-sm leading-relaxed text-ink"
            aria-live="polite"
          >
            <strong>{parts[active].label}.</strong>{" "}
            {bearish ? parts[active].bearish : parts[active].bullish}
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs text-faint">
        Hover, tap or use the buttons to explore each part of the candle.
      </p>
    </figure>
  );
}
