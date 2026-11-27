"use client";
import { useEffect, useRef, useState } from "react";
import type { Accent } from "@/lib/data";

/* Chapter numbers (sample data). Each count runs up from 0 once, when the strip
   scrolls into view. Screen readers and reduced-motion visitors get the final numbers. */
const stats: { n: number; label: string; accent: Accent }[] = [
  { n: 25, label: "Events conducted", accent: "blue" },
  { n: 400, label: "Team members", accent: "green" },
  { n: 6, label: "Bootcamps", accent: "yellow" },
  { n: 5, label: "Awards", accent: "red" },
];
const DURATION = 1400;

export function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [t, setT] = useState(1); // progress 0..1; server render shows the final numbers

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return; // already on screen: leave as is
    setT(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - t0) / DURATION);
          setT(1 - Math.pow(1 - p, 3)); // ease out: fast start, gentle landing
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} data-no-doodles aria-labelledby="stats-title" className="relative mt-20 px-4">
      <h2 id="stats-title" className="sr-only">The chapter in numbers</h2>
      {/* the wavy thread the cards hang on */}
      <svg aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-10 w-full -translate-y-1/2" preserveAspectRatio="none" viewBox="0 0 1200 40">
        <path
          d="M0 20 Q 37.5 0 75 20 T 150 20 T 225 20 T 300 20 T 375 20 T 450 20 T 525 20 T 600 20 T 675 20 T 750 20 T 825 20 T 900 20 T 975 20 T 1050 20 T 1125 20 T 1200 20"
          fill="none"
          stroke="var(--line-soft)"
          strokeWidth="6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
        {stats.map((s) => (
          <li key={s.label} className={`acc-${s.accent} flex min-h-36 flex-col items-center justify-center rounded-[28px] border-2 border-line bg-surface px-3 py-6 text-center shadow-soft md:min-h-44`}>
            <p className="text-5xl font-bold tracking-tight text-[var(--a-text)] tabular-nums md:text-6xl">
              <span aria-hidden>{Math.round(s.n * t)}+</span>
              <span className="sr-only">{s.n}+</span>
            </p>
            <p className="mt-2 text-sm font-bold tracking-[0.14em] uppercase md:text-base">{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
