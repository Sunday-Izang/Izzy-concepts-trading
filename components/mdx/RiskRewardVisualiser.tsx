"use client";

import { useId, useState } from "react";

function parse(v: string): number | null {
  const n = Number(v);
  return Number.isFinite(n) && v.trim() !== "" ? n : null;
}

export function RiskRewardVisualiser() {
  const id = useId();
  const [entryStr, setEntryStr] = useState("2400");
  const [stopStr, setStopStr] = useState("2390");
  const [targetStr, setTargetStr] = useState("2430");

  const entry = parse(entryStr);
  const stop = parse(stopStr);
  const target = parse(targetStr);

  let error: string | null = null;
  let direction: "Long" | "Short" | null = null;
  let risk = 0;
  let reward = 0;

  if (entry === null || stop === null || target === null) {
    error = "Enter a number in all three fields.";
  } else if (target === entry || stop === entry) {
    error = "Stop and target must be different from your entry.";
  } else {
    direction = target > entry ? "Long" : "Short";
    if (direction === "Long" && stop >= entry) {
      error = "For a long trade (target above entry), the stop loss must be below the entry.";
    } else if (direction === "Short" && stop <= entry) {
      error = "For a short trade (target below entry), the stop loss must be above the entry.";
    } else {
      risk = Math.abs(entry - stop);
      reward = Math.abs(target - entry);
    }
  }

  const rrr = risk > 0 ? reward / risk : 0;
  const breakevenWinRate = risk > 0 ? (risk / (risk + reward)) * 100 : 0;
  const total = risk + reward;
  const riskPct = total > 0 ? (risk / total) * 100 : 50;

  const field = (
    label: string,
    value: string,
    set: (v: string) => void,
    suffix: string
  ) => (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted">
        {label}
      </span>
      <input
        type="number"
        inputMode="decimal"
        step="any"
        value={value}
        onChange={(e) => set(e.target.value)}
        className="mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-base tabular-nums text-ink focus:border-accent focus:outline-none"
        aria-describedby={`${id}-result`}
        aria-label={`${label} price`}
        placeholder={suffix}
      />
    </label>
  );

  return (
    <div className="my-8 rounded-xl border border-line bg-surface p-4 sm:p-6">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
        Risk-to-reward calculator
      </h3>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {field("Entry", entryStr, setEntryStr, "e.g. 2400")}
        {field("Stop loss", stopStr, setStopStr, "e.g. 2390")}
        {field("Take profit", targetStr, setTargetStr, "e.g. 2430")}
      </div>

      <div id={`${id}-result`} aria-live="polite" className="mt-5">
        {error ? (
          <p className="rounded-lg border border-tier-gold/50 bg-tier-gold-bg/60 px-4 py-3 text-sm text-ink">
            {error}
          </p>
        ) : (
          <>
            {/* Price bar: stop → entry → target */}
            <div
              className="flex h-9 w-full overflow-hidden rounded-lg text-[11px] font-semibold"
              role="img"
              aria-label={`Risk ${risk.toFixed(2)} points, reward ${reward.toFixed(2)} points`}
            >
              <div
                className="flex items-center justify-center gap-1 bg-down/80 text-white"
                style={{ width: `${riskPct}%`, minWidth: "3.5rem" }}
              >
                risk {risk % 1 === 0 ? risk : risk.toFixed(2)}
              </div>
              <div
                className="flex items-center justify-center gap-1 bg-up/80 text-white"
                style={{ width: `${100 - riskPct}%`, minWidth: "3.5rem" }}
              >
                reward {reward % 1 === 0 ? reward : reward.toFixed(2)}
              </div>
            </div>
            <div className="mt-1 flex justify-between text-[11px] tabular-nums text-faint">
              <span>SL {stop}</span>
              <span>entry {entry}</span>
              <span>TP {target}</span>
            </div>

            <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg bg-raised px-2 py-3">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-faint">
                  Direction
                </dt>
                <dd className={`mt-1 text-lg font-semibold ${direction === "Long" ? "text-up" : "text-down"}`}>
                  {direction}
                </dd>
              </div>
              <div className="rounded-lg bg-raised px-2 py-3">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-faint">
                  Risk : reward
                </dt>
                <dd className="mt-1 text-lg font-semibold tabular-nums text-ink">
                  1 : {rrr.toFixed(2)}
                </dd>
              </div>
              <div className="rounded-lg bg-raised px-2 py-3">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-faint">
                  Break-even win rate
                </dt>
                <dd className="mt-1 text-lg font-semibold tabular-nums text-ink">
                  {breakevenWinRate.toFixed(1)}%
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              At 1&nbsp;:&nbsp;{rrr.toFixed(2)}, you need to win more than{" "}
              <strong className="text-ink">{breakevenWinRate.toFixed(1)}%</strong> of
              your trades just to break even (before spread and commission).{" "}
              {rrr >= 2
                ? "A ratio like this lets you be wrong most of the time and still come out ahead."
                : rrr >= 1
                  ? "Workable — but the higher the ratio, the more forgiving your system becomes."
                  : "Risking more than you stand to gain means you must win most of your trades. Most consistent traders avoid this."}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
