"use client";
import { useEffect, useState } from "react";
import { Timer } from "lucide-react";
import { cx } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "Starts in 02d 01h 28m" (a row of the card's date/time list) for the next-up event. Counts in minutes, not seconds: a ticking
 * seconds digit is constant motion beside the deck, and minutes are all anyone needs to plan.
 * Renders placeholders until mounted (static export, so no hydration mismatch) and hides once the event starts.
 */
export function Countdown({ start, onFilled = false }: { start: string; onFilled?: boolean }) {
  const target = +new Date(start);
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  if (now !== null && target <= now) return null;

  const mins = now === null ? null : Math.floor((target - now) / 60_000);
  const parts: [string, string, string][] = [
    [mins === null ? "--" : pad(Math.floor(mins / 1440)), "d", "days"],
    [mins === null ? "--" : pad(Math.floor((mins % 1440) / 60)), "h", "hours"],
    [mins === null ? "--" : pad(mins % 60), "m", "minutes"],
  ];
  const spoken = mins === null ? "" : parts.map(([v, , w]) => `${Number(v)} ${Number(v) === 1 ? w.slice(0, -1) : w}`).join(", ");

  return (
    <li className="flex items-center gap-2">
      <Timer aria-hidden className="size-[18px] shrink-0" />
      <span>Starts in</span>
      <span className="sr-only">{spoken}</span>
      <span aria-hidden className="flex items-center gap-1 font-mono text-sm font-semibold">
        {parts.map(([v, u]) => (
          <span
            key={u}
            className={cx(
              "rounded-md border-2 px-1.5 leading-5 tabular-nums",
              onFilled ? "border-[var(--a-on)]" : "border-line-soft",
            )}
          >
            {v}
            <span className="ml-0.5 text-xs opacity-80">{u}</span>
          </span>
        ))}
      </span>
    </li>
  );
}
