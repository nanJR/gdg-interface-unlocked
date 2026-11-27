"use client";
import { Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { EventCard } from "./EventCard";
import { eventTypes, typeAccent, type EventType, type GdgEvent } from "@/lib/data";
import { cx } from "./ui";

export function EventsBrowser({ upcoming, past }: { upcoming: GdgEvent[]; past: GdgEvent[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<EventType | "All">("All");
  const [when, setWhen] = useState<"upcoming" | "past">("upcoming");

  // Allow deep links like /events?type=Workshop from the Home colour legend.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (t && (eventTypes as string[]).includes(t)) setType(t as EventType);
  }, []);

  const list = when === "upcoming" ? upcoming : past;
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return list.filter(
      (e) =>
        (type === "All" || e.type === type) &&
        (!q || [e.title, e.summary, e.type, e.venue, ...e.speakers.map((s) => s.name)].join(" ").toLowerCase().includes(q)),
    );
  }, [list, query, type]);

  const reset = () => { setQuery(""); setType("All"); };

  return (
    <>
      <div className="rounded-[20px] border-2 border-line bg-surface p-4 shadow-soft md:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <label htmlFor="event-search" className="sr-only">Search events</label>
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              id="event-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, topic or speaker"
              className="h-12 w-full rounded-full border-2 border-line bg-bg pl-12 pr-12 text-ink placeholder:text-muted focus-visible:outline-offset-2"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-0 top-0 inline-flex size-12 items-center justify-center rounded-full">
                <X aria-hidden className="size-5" />
              </button>
            )}
          </div>
          <div role="group" aria-label="When" className="inline-flex shrink-0 rounded-full border-2 border-line bg-bg p-1">
            {(["upcoming", "past"] as const).map((w) => (
              <button
                key={w}
                type="button"
                aria-pressed={when === w}
                onClick={() => setWhen(w)}
                className={cx("min-h-10 rounded-full px-5 font-semibold capitalize transition-colors duration-300", when === w ? "bg-ink text-bg" : "text-muted hover:text-ink")}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        <div role="group" aria-label="Filter by type" className="mt-4 flex flex-wrap gap-2">
          {(["All", ...eventTypes] as const).map((t) => {
            const active = type === t;
            const accent = t === "All" ? "blue" : typeAccent[t];
            return (
              <button
                key={t}
                type="button"
                aria-pressed={active}
                onClick={() => setType(t)}
                className={cx(
                  `acc-${accent} inline-flex min-h-12 items-center gap-2 rounded-full border-2 px-4 font-semibold transition-colors duration-300`,
                  active ? "border-line bg-[var(--a-fill)] text-[var(--a-on)] shadow-soft" : "border-line-soft hover:border-line",
                )}
              >
                {t !== "All" && <span aria-hidden className="size-2.5 rounded-full bg-[var(--a-solid)]" />}
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <h2 className="sr-only">Results</h2>
      <p className="mt-6 mb-4 font-mono text-sm text-muted" role="status" aria-live="polite">
        {results.length} {when} {results.length === 1 ? "event" : "events"}
        {type !== "All" ? ` · ${type}` : ""}
        {query ? ` · matching “${query}”` : ""}
      </p>

      {results.length ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((e) => (
            <li key={e.slug}><EventCard event={e} past={when === "past"} /></li>
          ))}
        </ul>
      ) : (
        <div className="rounded-[20px] border-2 border-dashed border-line-soft p-10 text-center">
          <p className="text-xl font-bold"><span aria-hidden className="brace acc-yellow">{"{ }"}</span> Nothing here yet</p>
          <p className="mt-1 text-muted">Try another word, or clear the filters.</p>
          <button type="button" onClick={reset} className="lift mt-5 inline-flex min-h-12 items-center rounded-full border-2 border-line bg-surface px-5 font-semibold shadow-soft">
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
