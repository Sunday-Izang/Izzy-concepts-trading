"use client";

import { useEffect, useState } from "react";

interface Session {
  name: string;
  city: string;
  /** Opening and closing hour in UTC (approximate; DST shifts these ±1h) */
  openUtc: number;
  closeUtc: number;
}

const SESSIONS: Session[] = [
  { name: "Sydney", city: "Australia", openUtc: 22, closeUtc: 7 },
  { name: "Tokyo", city: "Japan", openUtc: 0, closeUtc: 9 },
  { name: "London", city: "United Kingdom", openUtc: 8, closeUtc: 17 },
  { name: "New York", city: "United States", openUtc: 13, closeUtc: 22 },
];

function isOpen(s: Session, utcHour: number): boolean {
  return s.openUtc < s.closeUtc
    ? utcHour >= s.openUtc && utcHour < s.closeUtc
    : utcHour >= s.openUtc || utcHour < s.closeUtc; // wraps midnight (Sydney)
}

function hoursUntil(from: number, to: number): number {
  return (to - from + 24) % 24 || 24;
}

function utcHourToLocal(utcHour: number, now: Date): string {
  const d = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), utcHour, 0)
  );
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function SessionClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);

  if (!now) {
    return (
      <div className="my-8 rounded-xl border border-line bg-surface p-6 text-sm text-muted">
        Loading session clock…
      </div>
    );
  }

  const utcHour = now.getUTCHours() + now.getUTCMinutes() / 60;
  const overlapOpen = utcHour >= 13 && utcHour < 17;
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return (
    <div className="my-8 rounded-xl border border-line bg-surface p-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
          Trading sessions — live
        </h3>
        <p className="text-xs text-faint">
          Your time zone: <span className="font-medium text-muted">{tz}</span>
        </p>
      </div>

      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {SESSIONS.map((s) => {
          const open = isOpen(s, utcHour);
          const untilChange = open
            ? hoursUntil(utcHour, s.closeUtc)
            : hoursUntil(utcHour, s.openUtc);
          const h = Math.floor(untilChange);
          const m = Math.round((untilChange - h) * 60);
          return (
            <li
              key={s.name}
              className={`rounded-lg border px-4 py-3 ${
                open ? "border-tier-green/50 bg-tier-green-bg/40" : "border-line"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold text-ink">{s.name}</span>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide ${
                    open ? "text-tier-green" : "text-faint"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${open ? "bg-tier-green" : "bg-faint"}`}
                    aria-hidden="true"
                  />
                  {open ? "Open" : "Closed"}
                </span>
              </div>
              <p className="mt-1 text-sm tabular-nums text-muted">
                {utcHourToLocal(s.openUtc, now)} – {utcHourToLocal(s.closeUtc, now)}{" "}
                <span className="text-faint">your time</span>
              </p>
              <p className="mt-0.5 text-xs text-faint">
                {open ? "Closes" : "Opens"} in {h}h {m.toString().padStart(2, "0")}m
              </p>
            </li>
          );
        })}
      </ul>

      <p
        className={`mt-3 rounded-lg px-4 py-2.5 text-sm ${
          overlapOpen
            ? "bg-tier-gold-bg/70 font-medium text-ink"
            : "bg-raised text-muted"
        }`}
      >
        {overlapOpen
          ? "The London/New York overlap is live right now — typically the deepest liquidity and biggest moves of the day."
          : `The London/New York overlap (${utcHourToLocal(13, now)}–${utcHourToLocal(17, now)} your time) is currently closed.`}
      </p>

      <p className="mt-3 text-xs leading-relaxed text-faint">
        Session times are approximate and shift by an hour around daylight-saving
        changes in each region.
      </p>
    </div>
  );
}
