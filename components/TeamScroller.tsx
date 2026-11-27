"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { TeamCard } from "./TeamCard";
import type { Member } from "@/lib/data";

/*
 * A row of team cards that scrolls sideways. Cards snap into place, the arrow buttons move one
 * card at a time, and on desktop a slice of the next card peeks in so it's obvious there's more.
 * Trackpads, touch and shift + mouse wheel all scroll it natively.
 */
export function TeamScroller({ people, label, header }: { people: Member[]; label: string; header: React.ReactNode }) {
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = row.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: reduce ? "auto" : "smooth" });
  };

  const btn = "lift inline-flex size-12 items-center justify-center rounded-full border-2 border-line bg-surface shadow-soft disabled:opacity-35 disabled:shadow-none";
  return (
    <>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        {header}
        <div className="flex gap-3">
          <button type="button" className={btn} onClick={() => go(-1)} disabled={edge.start} aria-label={`Scroll ${label} back`}>
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          <button type="button" className={btn} onClick={() => go(1)} disabled={edge.end} aria-label={`Scroll ${label} forward`}>
            <ChevronRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>
      <ul
        ref={row}
        aria-label={label}
        className="team-scroller -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-5 pt-1"
      >
        {people.map((m) => (
          <li key={m.name} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(38%-12px)]">
            <TeamCard m={m} />
          </li>
        ))}
      </ul>
    </>
  );
}
