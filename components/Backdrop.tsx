"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/*
 * Page background, from the GDG on Campus brand guide's own visual language:
 * thin outlined doodles (wireframe globe, row of circles, arches, arrow, "//", pill, braces)
 * resting in the empty side margins, over a faint dot grid (the grid is CSS on <html>).
 * Each doodle draws itself in when it scrolls into view and then floats gently.
 * Tinted per page: blue on Home, red on Events, green on Team.
 * Decorative only: aria-hidden, pointer-events none, hidden on phones, still under reduced motion.
 */
type Kind = "globe" | "circles" | "arches" | "cups" | "arrow" | "slashes" | "pill" | "braces" | "dots";
const SIZE: Record<Kind, [number, number]> = {
  globe: [120, 120], circles: [140, 44], arches: [136, 44], cups: [136, 30], arrow: [160, 40],
  slashes: [70, 80], pill: [124, 44], braces: [34, 96], dots: [24, 56],
};
const ORDER: Kind[] = ["globe", "circles", "arrow", "arches", "slashes", "braces", "cups", "pill", "dots"];

function Doodle({ kind }: { kind: Kind }) {
  const ink = "doodle-ink draw";
  switch (kind) {
    case "globe":
      return (
        <>
          <circle className={ink} pathLength={1} cx="60" cy="60" r="56" />
          <ellipse className={ink} pathLength={1} cx="60" cy="60" rx="24" ry="56" />
          <path className={ink} pathLength={1} d="M4 60h112M12 32h96M12 88h96M60 4v112" />
        </>
      );
    case "circles":
      return (
        <>
          {[22, 70, 118].map((x) => <circle key={`f${x}`} className="doodle-fill" cx={x} cy="22" r="20" />)}
          {[22, 70, 118].map((x) => <circle key={x} className={ink} pathLength={1} cx={x} cy="22" r="20" />)}
        </>
      );
    case "arches":
      return <path className={ink} pathLength={1} d="M2 40a22 22 0 0 1 44 0a22 22 0 0 1 44 0a22 22 0 0 1 44 0" />;
    case "cups":
      return <path className={ink} pathLength={1} d="M2 4a22 22 0 0 0 44 0a22 22 0 0 0 44 0a22 22 0 0 0 44 0" />;
    case "arrow":
      return <path className={ink} pathLength={1} d="M4 20h150M136 6l18 14-18 14" />;
    case "slashes":
      return <path className="doodle-tint draw" pathLength={1} d="M30 4 6 76M62 4 38 76" strokeWidth={12} />;
    case "pill":
      return (
        <>
          <rect className="doodle-fill" x="2" y="2" width="120" height="40" rx="20" />
          <rect className={ink} pathLength={1} x="2" y="2" width="120" height="40" rx="20" />
        </>
      );
    case "braces":
      return <path className="doodle-tint draw" pathLength={1} strokeWidth={7} d="M30 4c-12 0-16 5-16 14v14c0 9-5 14-12 14 7 0 12 5 12 14v14c0 9 4 14 16 14" />;
    case "dots":
      return (
        <>
          <circle className="doodle-fill" cx="12" cy="12" r="10" />
          <circle className="doodle-fill" cx="12" cy="44" r="10" />
        </>
      );
  }
}

type Placed = { kind: Kind; left: number; top: number; scale: number; key: string };
const tintFor = (p: string) => (p.startsWith("/events") ? "red" : p.startsWith("/team") ? "green" : "blue");

export function Backdrop() {
  const pathname = usePathname() || "/";
  const [items, setItems] = useState<Placed[]>([]);
  const [height, setHeight] = useState(0);
  const layer = useRef<HTMLDivElement>(null);

  // lay doodles out down both side margins, skipping places where the page already has side art
  useEffect(() => {
    let raf = 0;
    const layout = () => {
      raf = 0;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      if (vw < 1024) return setItems([]), setHeight(0);
      const gutter = (vw - 1152) / 2; // content column is max-w-6xl
      const scale = Math.max(0.75, Math.min(1.35, gutter / 230));
      const busy = [...document.querySelectorAll<HTMLElement>("[data-no-doodles]")].map((el) => {
        const r = el.getBoundingClientRect();
        return [r.top + scrollY - vh * 0.3, r.bottom + scrollY + vh * 0.1];
      });
      const seed = [...pathname].reduce((a, c) => a + c.charCodeAt(0), 0);
      const out: Placed[] = [];
      const step = vh * 0.38;
      for (let i = 0, y = 110; y < docH - 260; i++, y += step) {
        if (busy.some(([a, b]) => y > a && y < b)) continue;
        const kind = ORDER[(i + seed) % ORDER.length];
        const [w] = SIZE[kind];
        const side = (i + seed) % 2;
        const width = (w + 8) * scale;
        // centred in the gutter when there is room; otherwise tucked half off the edge
        const inGutter = gutter > width + 32;
        const x = inGutter ? (gutter - width) / 2 + ((i * 37) % 40) - 20 : -width * 0.45;
        out.push({ kind, scale, key: `${pathname}-${i}`, top: y + ((i * 53) % 70), left: side ? vw - x - width : x });
      }
      setHeight(docH);
      setItems(out);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(layout); };
    schedule();
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    window.addEventListener("resize", schedule);
    return () => { ro.disconnect(); window.removeEventListener("resize", schedule); cancelAnimationFrame(raf); };
  }, [pathname]);

  // draw each one in as it scrolls into view
  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    const svgs = el.querySelectorAll("svg");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      svgs.forEach((s) => s.classList.add("on"));
      return;
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("on")), { threshold: 0.35 });
    svgs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);

  return (
    <div ref={layer} aria-hidden className={`doodles acc-${tintFor(pathname)}`} style={{ height }}>
      {items.map((d) => {
        const [w, h] = SIZE[d.kind];
        return (
          <svg key={d.key} viewBox={`-4 -4 ${w + 8} ${h + 8}`} width={(w + 8) * d.scale} height={(h + 8) * d.scale} style={{ left: d.left, top: d.top }}>
            <g className="doodle-float">
              <Doodle kind={d.kind} />
            </g>
          </svg>
        );
      })}
    </div>
  );
}
