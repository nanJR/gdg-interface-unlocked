"use client";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { verticals, type Vertical } from "@/lib/data";
import { SectionHeading } from "./ui";

/* ---------- Guide shapes: original flat icons in the four Google colours, one per vertical (no product logos) ---------- */
const B = "var(--blue)", R = "var(--red)", Y = "var(--yellow)", G = "var(--green)";
export function GuideShape({ id, className = "" }: { id: Vertical["id"]; className?: string }) {
  const gid = `spark${useId().replace(/:/g, "")}`;
  const svg = (children: React.ReactNode) => (
    <svg aria-hidden viewBox="0 0 200 200" className={className}>{children}</svg>
  );
  switch (id) {
    case "dev": // braces with a blinking-cursor bar
      return svg(
        <g fill="none" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round">
          <path stroke={B} d="M70 30c-20 0-26 8-26 24v22c0 14-8 24-22 24 14 0 22 10 22 24v22c0 16 6 24 26 24" />
          <path stroke={R} d="M130 30c20 0 26 8 26 24v22c0 14 8 24 22 24-14 0-22 10-22 24v22c0 16-6 24-26 24" />
          <path stroke={G} d="M88 128h28" />
          <path stroke={Y} d="M90 72l22 22-22 22" />
        </g>,
      );
    case "cp": // trophy
      return svg(
        <g>
          <path fill="none" stroke={B} strokeWidth="14" strokeLinecap="round" d="M58 50H34c0 30 14 46 36 50" />
          <path fill="none" stroke={R} strokeWidth="14" strokeLinecap="round" d="M142 50h24c0 30-14 46-36 50" />
          <path fill={Y} d="M56 28h88v52a44 44 0 0 1-88 0z" />
          <rect x="88" y="122" width="24" height="30" rx="6" fill={Y} />
          <rect x="56" y="150" width="88" height="24" rx="12" fill={G} />
        </g>,
      );
    case "ai": // four-point sparkle
      return svg(
        <g>
          <defs>
            <linearGradient id={gid} x1="0" y1="1" x2="1" y2="0">
              {/* the Gemini CLI icon's gradient: blue, through lavender, to coral red */}
              <stop offset="0" stopColor="#2a7fff" />
              <stop offset="0.4" stopColor="#0a8fff" />
              <stop offset="0.72" stopColor="#a98be8" />
              <stop offset="1" stopColor="#ee4d5b" />
            </linearGradient>
          </defs>
          <path d="M92 16C97 66 124 93 174 98C124 103 97 130 92 180C87 130 60 103 10 98C60 93 87 66 92 16Z" fill={`url(#${gid})`} />
          <path d="M160 18C162 34 170 42 186 44C170 46 162 54 160 70C158 54 150 46 134 44C150 42 158 34 160 18Z" fill={Y} />
        </g>,
      );
    case "cloud": // cloud built from four overlapping circles
      return svg(
        <g>
          <circle cx="70" cy="112" r="38" fill={B} />
          <circle cx="108" cy="86" r="48" fill={R} />
          <circle cx="146" cy="118" r="32" fill={Y} />
          <rect x="34" y="112" width="144" height="40" rx="20" fill={G} />
        </g>,
      );
    case "security": // two-tone shield with a keyhole
      return svg(
        <g>
          <path d="M100 18L36 42v50c0 44 28 76 64 90z" fill={B} />
          <path d="M100 18l64 24v50c0 44-28 76-64 90z" fill={G} />
          <circle cx="100" cy="88" r="18" fill={Y} />
          <path d="M92 98h16l6 36H86z" fill={Y} />
        </g>,
      );
    case "research": // magnifier over a little molecule
      return svg(
        <g>
          <circle cx="84" cy="84" r="54" fill="none" stroke={B} strokeWidth="16" />
          <path d="M124 124l46 46" stroke={R} strokeWidth="22" strokeLinecap="round" />
          <path d="M66 96l18-26 20 30" fill="none" stroke={G} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="66" cy="96" r="10" fill={Y} />
          <circle cx="84" cy="70" r="10" fill={G} />
          <circle cx="104" cy="100" r="10" fill={R} />
        </g>,
      );
    case "oss": // branch and merge graph
      return svg(
        <g>
          <path d="M60 40v120M60 120c0-34 80-26 80-60" fill="none" stroke={G} strokeWidth="14" strokeLinecap="round" />
          <circle cx="60" cy="40" r="20" fill={B} />
          <circle cx="60" cy="160" r="20" fill={R} />
          <circle cx="140" cy="56" r="20" fill={Y} />
        </g>,
      );
    case "ops": // calendar with a check
      return svg(
        <g>
          <rect x="26" y="40" width="148" height="136" rx="22" fill={B} />
          <path d="M26 62a22 22 0 0 1 22-22h104a22 22 0 0 1 22 22v18H26z" fill={R} />
          <rect x="62" y="22" width="14" height="34" rx="7" fill={Y} />
          <rect x="124" y="22" width="14" height="34" rx="7" fill={Y} />
          <path d="M70 126l22 22 40-44" fill="none" stroke={G} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
        </g>,
      );
  }
}

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const easeIn = (t: number) => t * t * (3 - 2 * t) * t;
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Scroll-linked "guides": while a vertical is on screen, its shape glides in
 * from a screen edge to the centre and grows; as you scroll on, it shrinks,
 * drifts to a corner and fades. Transform + opacity only, behind the text,
 * pointer-events none, and not rendered at all under reduced motion.
 */
function useGuides(items: React.RefObject<(HTMLElement | null)[]>, guides: React.RefObject<(HTMLDivElement | null)[]>, layer: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let active = false;

    const frame = () => {
      raf = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const phone = vw < 768;
      const dark = document.documentElement.classList.contains("dark");
      // fully opaque while its vertical sits in the middle of the screen, fading as it moves away
      // (only where there is room beside the text; on narrower tablets it stays a faint watermark)
      const peak = vw >= 1100 ? (dark ? 0.95 : 1) : dark ? 0.22 : 0.16;
      items.current!.forEach((sec, i) => {
        const g = guides.current![i];
        if (!sec || !g) return;
        const v = verticals[i];
        const r = sec.getBoundingClientRect();
        // d: how far the block's centre is from the screen's centre, in screen heights (+ below, - above)
        const d = (r.top + r.height / 2 - vh / 2) / vh;
        // resting spot: centre on phones, the empty half beside the text on wider screens
        const home = phone ? 0 : i % 2 ? -0.5 : 0.5;
        const t = clamp((Math.abs(d) - 0.08) / 0.7);
        const k = d > 0 ? easeIn(t) : t * t; // glide in decelerates, exit accelerates
        const [ex, ey] = d > 0 ? v.from : v.to;
        const x = home * (1 - k) + ex * k;
        const y = ey * k;
        const s = d > 0 ? 1 - 0.45 * k : 1 - 0.75 * k;
        const o = 1 - smooth(0.12, d > 0 ? 0.45 : 0.55, Math.abs(d));
        const tx = x * vw * 0.5 * (phone ? 0.75 : 1);
        const ty = y * vh * 0.5 * (phone ? 0.75 : 1);
        g.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
        g.style.opacity = (o * peak).toFixed(3);
      });
    };
    const onScroll = () => {
      if (active && !raf) raf = requestAnimationFrame(frame);
    };

    // only listen while the section is near the screen
    const section = layer.current?.parentElement;
    const io = new IntersectionObserver(
      ([e]) => {
        active = e.isIntersecting && !mq.matches;
        if (layer.current) layer.current.style.visibility = active ? "visible" : "hidden";
        if (active) onScroll();
      },
      { rootMargin: "50% 0px" },
    );
    if (section) io.observe(section);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const onMq = () => {
      active = !mq.matches && active;
      if (layer.current) layer.current.style.visibility = mq.matches ? "hidden" : "visible";
    };
    mq.addEventListener("change", onMq);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onMq);
    };
  }, [items, guides, layer]);
}

export function Verticals() {
  const items = useRef<(HTMLElement | null)[]>([]);
  const guides = useRef<(HTMLDivElement | null)[]>([]);
  const layer = useRef<HTMLDivElement>(null);
  useGuides(items, guides, layer);

  return (
    <section data-no-doodles aria-labelledby="verticals-title" className="relative isolate mx-auto mt-20 max-w-6xl px-4">
      {/* fixed guide layer, behind the text */}
      <div ref={layer} aria-hidden className="guide-layer pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden md:block" style={{ visibility: "hidden" }}>
        {verticals.map((v, i) => (
          <div
            key={v.id}
            ref={(el) => { guides.current[i] = el; }}
            className="absolute left-1/2 top-1/2 -ml-[min(18vw,220px)] -mt-[min(18vw,220px)] size-[min(36vw,440px)] opacity-0 will-change-transform"
          >
            <GuideShape id={v.id} className="size-full" />
          </div>
        ))}
      </div>

      <SectionHeading id="verticals-title" eyebrow="// Pick a Track" title="Our verticals" accent="green" />
      <p className="-mt-2 mb-4 max-w-2xl text-muted sm:text-lg">
        Eight verticals, each with its own mentors, projects and events. Start anywhere, and switching is encouraged.
      </p>

      <ol className="space-y-6 md:space-y-0">
        {verticals.map((v, i) => (
          <li
            key={v.id}
            ref={(el) => { items.current[i] = el; }}
            className={`acc-${v.accent} flex md:min-h-[62vh] md:items-center ${i % 2 ? "md:justify-end" : ""}`}
          >
            <article className="relative isolate w-full max-w-xl border-l-4 border-[var(--a-solid)] py-6 pl-5 md:py-10 md:pl-8">
              {/* phones: no scroll animation, just this vertical's shape resting faintly behind its own text */}
              <GuideShape id={v.id} className="pointer-events-none absolute top-1/2 right-0 -z-10 size-[min(58vw,240px)] -translate-y-1/2 opacity-[0.13] md:hidden dark:opacity-[0.18]" />
              <h3 className="text-3xl font-bold tracking-tight md:text-5xl">
                {v.title}
              </h3>
              <p className="mt-3 text-lg text-muted md:text-xl">{v.tagline}</p>
              <ul className="mt-5 space-y-2" aria-label={`What you will learn in ${v.title}`}>
                {v.learn.map((l) => (
                  <li key={l} className="flex items-start gap-2">
                    <Check aria-hidden className="mt-1 size-5 shrink-0 text-[var(--a-text)]" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              {v.starter && (
                <Link
                  href={`/events/${v.starter.slug}`}
                  className="mt-3 inline-block py-3 font-semibold underline decoration-[var(--a-solid)] decoration-2 underline-offset-4"
                >
                  Start with: {v.starter.label} <ArrowRight aria-hidden className="inline size-4 align-[-2px]" />
                </Link>
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
