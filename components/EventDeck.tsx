"use client";
import { Pause, Play, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EventCard } from "./EventCard";
import { typeAccent, type GdgEvent } from "@/lib/data";
import { cx } from "./ui";

/* Stack slots: index 0 is the front card. Only transform changes (GPU-friendly, no layout). */
const SLOTS = [
  "translate3d(0,0,0) rotate(0deg) scale(1)",
  "translate3d(18px,-16px,0) rotate(3deg) scale(0.96)",
  "translate3d(-16px,-30px,0) rotate(-3.5deg) scale(0.92)",
  "translate3d(8px,-44px,0) rotate(1.5deg) scale(0.88)",
];
const INTERVAL = 4500;

/**
 * Hero: a four-colour event deck. The main thing on the site that moves by itself (besides the brief dino cameos in Dino.tsx).
 * Pausable, pauses on hover/focus and in background tabs, and static for reduced-motion users.
 */
export function EventDeck({ events }: { events: GdgEvent[] }) {
  const deck = events.slice(0, 4);
  const [order, setOrder] = useState(() => deck.map((_, i) => i));
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) setPlaying(false);
    };
    apply();
    mq.addEventListener("change", apply);
    const vis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => {
      mq.removeEventListener("change", apply);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  const running = playing && !hovered && !hidden && !reduced;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setOrder((o) => [...o.slice(1), o[0]]), INTERVAL);
    return () => window.clearInterval(id);
  }, [running]);

  const bringToFront = (cardIdx: number) => setOrder((o) => [cardIdx, ...o.filter((i) => i !== cardIdx)]);
  const next = () => setOrder((o) => [...o.slice(1), o[0]]);
  const front = order[0];

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label="Upcoming events deck"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={(e) => { if (!root.current?.contains(e.relatedTarget as Node)) setHovered(false); }}
    >
      <h3 className="sr-only">Next events</h3>
      <div className="relative mx-auto h-[440px] w-full max-w-[min(400px,calc(100%-24px))] sm:h-[430px]">
        {deck.map((ev, i) => {
          const slot = order.indexOf(i);
          const isFront = slot === 0;
          return (
            <div
              key={ev.slug}
              aria-hidden={!isFront}
              inert={!isFront}
              className="absolute inset-x-0 bottom-0 top-12 transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)] will-change-transform"
              style={{ transform: SLOTS[slot], zIndex: deck.length - slot }}
            >
              <EventCard
                event={ev}
                variant="filled"
                interactive={false}
                headingLevel={3}
                label={i === 0 ? "Next up" : "Coming up"}
                countdown={i === 0}
                className="shadow-lift"
              />
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause card shuffle" : "Play card shuffle"}
          className="lift inline-flex size-12 items-center justify-center rounded-full border-2 border-line bg-surface shadow-soft"
        >
          {playing ? <Pause aria-hidden className="size-5" /> : <Play aria-hidden className="size-5" />}
        </button>
        <div className="flex items-center" role="group" aria-label="Choose event">
          {deck.map((ev, i) => (
            <button
              key={ev.slug}
              type="button"
              onClick={() => bringToFront(i)}
              aria-label={`Show ${ev.title}`}
              aria-current={front === i ? "true" : undefined}
              className={`acc-${typeAccent[ev.type]} inline-flex size-12 items-center justify-center rounded-full`}
            >
              <span
                aria-hidden
                className={cx(
                  "block rounded-full border-2 border-line bg-[var(--a-solid)] transition-[width] duration-300",
                  front === i ? "h-4 w-8" : "size-4",
                )}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next card"
          className="lift inline-flex size-12 items-center justify-center rounded-full border-2 border-line bg-surface shadow-soft"
        >
          <ChevronRight aria-hidden className="size-5" />
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {!running ? `Showing ${deck[front].title}` : ""}
      </p>
    </div>
  );
}
