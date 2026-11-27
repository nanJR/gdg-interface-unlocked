"use client";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useRef } from "react";
import { verticals, type Vertical } from "@/lib/data";
import { Braces, SectionHeading, Tag } from "./ui";

/* ---------- Guide shapes: original flat drawings, one per vertical (no product logos) ---------- */
export function GuideShape({ id, className = "" }: { id: Vertical["id"]; className?: string }) {
  switch (id) {
    case "web": // the site's signature braces
      return (
        <svg aria-hidden viewBox="0 0 200 200" className={className}>
          <g fill="none" stroke="var(--yellow)" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round">
            <path d="M74 30c-20 0-26 8-26 24v22c0 14-8 24-22 24 14 0 22 10 22 24v22c0 16 6 24 26 24" />
            <path d="M126 30c20 0 26 8 26 24v22c0 14 8 24 22 24-14 0-22 10-22 24v22c0 16-6 24-26 24" />
          </g>
        </svg>
      );
    case "app": // rounded phone outline
      return (
        <svg aria-hidden viewBox="0 0 200 200" className={className}>
          <rect x="52" y="14" width="96" height="172" rx="22" fill="none" stroke="var(--green)" strokeWidth="14" />
          <rect x="84" y="28" width="32" height="8" rx="4" fill="var(--green)" />
          <circle cx="100" cy="166" r="7" fill="var(--green)" />
        </svg>
      );
    case "ai": // four-point sparkle, blue blending into red
      return (
        <svg aria-hidden viewBox="0 0 200 200" className={className}>
          <defs>
            <linearGradient id="g-spark" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="var(--blue)" />
              <stop offset="1" stopColor="var(--red)" />
            </linearGradient>
          </defs>
          <path
            d="M100 8C106 62 138 94 192 100C138 106 106 138 100 192C94 138 62 106 8 100C62 94 94 62 100 8Z"
            fill="url(#g-spark)"
          />
        </svg>
      );
    case "cloud":
      return (
        <svg aria-hidden viewBox="0 0 200 200" className={className}>
          <path
            d="M56 150h92a34 34 0 0 0 4-68 48 48 0 0 0-92-10 40 40 0 0 0-4 78z"
            fill="var(--red)"
          />
        </svg>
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
      const peak = (phone ? 0.1 : 0.16) * (dark ? 1.4 : 1);
      items.current!.forEach((sec, i) => {
        const g = guides.current![i];
        if (!sec || !g) return;
        const v = verticals[i];
        const r = sec.getBoundingClientRect();
        // d: how far the block's centre is from the screen's centre, in screen heights (+ below, - above)
        const d = (r.top + r.height / 2 - vh / 2) / vh;
        // resting spot: centre on phones, the empty half beside the text on wider screens
        const home = phone ? 0 : i % 2 ? -0.45 : 0.45;
        const t = clamp((Math.abs(d) - 0.08) / 0.7);
        const k = d > 0 ? easeIn(t) : t * t; // glide in decelerates, exit accelerates
        const [ex, ey] = d > 0 ? v.from : v.to;
        const x = home * (1 - k) + ex * k;
        const y = ey * k;
        const s = d > 0 ? 1 - 0.45 * k : 1 - 0.75 * k;
        const o = 1 - smooth(0.1, d > 0 ? 0.5 : 0.6, Math.abs(d));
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
    <section aria-labelledby="verticals-title" className="relative isolate mx-auto mt-20 max-w-6xl px-4">
      {/* fixed guide layer, behind the text */}
      <div ref={layer} aria-hidden className="guide-layer pointer-events-none fixed inset-0 -z-10 overflow-hidden" style={{ visibility: "hidden" }}>
        {verticals.map((v, i) => (
          <div
            key={v.id}
            ref={(el) => { guides.current[i] = el; }}
            className="absolute left-1/2 top-1/2 -ml-[min(36vw,260px)] -mt-[min(36vw,260px)] size-[min(72vw,520px)] opacity-0 will-change-transform"
          >
            <GuideShape id={v.id} className="size-full" />
          </div>
        ))}
      </div>

      <SectionHeading id="verticals-title" eyebrow="// pick a track" title="Our verticals" accent="green" />
      <p className="-mt-2 mb-4 max-w-2xl text-muted sm:text-lg">
        Four tracks, each with its own mentors, starter projects and events. Start anywhere. Switching is encouraged.
      </p>

      <ol className="space-y-6 md:space-y-0">
        {verticals.map((v, i) => (
          <li
            key={v.id}
            ref={(el) => { items.current[i] = el; }}
            className={`acc-${v.accent} flex md:min-h-[78vh] md:items-center ${i % 2 ? "md:justify-end" : ""}`}
          >
            <article className="w-full max-w-xl border-l-4 border-[var(--a-solid)] py-6 pl-5 md:py-10 md:pl-8">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border-2 border-line bg-[var(--a-fill)]">
                  <GuideShape id={v.id} className="size-8" />
                </span>
                <Tag accent={v.accent}>Vertical 0{i + 1}</Tag>
              </div>
              <h3 className="text-3xl font-bold tracking-tight md:text-5xl">
                <Braces left={v.accent}>{v.title}</Braces>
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
              <Link
                href={`/events/${v.starter.slug}`}
                className="mt-3 inline-block py-3 font-semibold underline decoration-[var(--a-solid)] decoration-2 underline-offset-4"
              >
                Start with: {v.starter.label} <ArrowRight aria-hidden className="inline size-4 align-[-2px]" />
              </Link>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
