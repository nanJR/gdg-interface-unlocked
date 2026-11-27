"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/*
 * Page background for the empty side margins (desktop and laptop widths only).
 * Two families of see-through objects drift there:
 *  - little terminal windows and prompt tiles with a blue-violet-red gradient frame,
 *    a nod to command-line tools like the Gemini CLI, typing short club commands;
 *  - line doodles from the GDG on Campus brand guide (wireframe globe, row of circles,
 *    arches, arrow, "//", braces, pill, sparkle, speech frame).
 * Each draws itself in when it scrolls into view, floats gently, and gets nudged away by
 * your cursor, springing back when you move on. Decorative only: aria-hidden,
 * pointer-events none, and completely still under reduced motion.
 */
type Kind =
  | "globe" | "circles" | "arches" | "cups" | "arrow" | "slashes" | "braces" | "pill" | "sparkle" | "frame"
  | "term" | "prompt" | "puzzle" | "quotes" | "semicolon" | "star";
const SIZE: Record<Kind, [number, number]> = {
  globe: [120, 120], circles: [140, 44], arches: [136, 44], cups: [136, 30], arrow: [160, 40],
  slashes: [70, 80], braces: [34, 96], pill: [124, 44], sparkle: [64, 64], frame: [150, 110],
  term: [250, 132], prompt: [72, 72], puzzle: [90, 90], quotes: [96, 56], semicolon: [30, 84], star: [48, 48],
};
// the first two on every page are the globe and the row of circles, then a mix
const ORDER: Kind[] = ["globe", "circles", "term", "arrow", "braces", "puzzle", "prompt", "arches", "quotes", "slashes", "frame", "term", "semicolon", "sparkle", "cups", "pill", "prompt"];
const COMMANDS: Record<string, string[]> = {
  // real git commands that work as typed in Windows Command Prompt or PowerShell
  blue: ["git add .", "git commit -m \"hi\"", "git push origin main"],
  red: ["git fetch --all", "git pull origin main", "git switch -c events"],
  green: ["git shortlog -sn", "git log --oneline", "git branch -a"],
};

function Doodle({ kind, tint, i }: { kind: Kind; tint: string; i: number }) {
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
    case "braces":
      return <path className="doodle-tint draw" pathLength={1} strokeWidth={7} d="M30 4c-12 0-16 5-16 14v14c0 9-5 14-12 14 7 0 12 5 12 14v14c0 9 4 14 16 14" />;
    case "pill":
      return (
        <>
          <rect className="doodle-fill" x="2" y="2" width="120" height="40" rx="20" />
          <rect className={ink} pathLength={1} x="2" y="2" width="120" height="40" rx="20" />
        </>
      );
    case "sparkle":
      return <path className="doodle-tint draw" pathLength={1} strokeWidth={4} d="M32 2C34 22 42 30 62 32C42 34 34 42 32 62C30 42 22 34 2 32C22 30 30 22 32 2Z" />;
    case "frame": // the brand guide's speech frame with a notched corner
      return <path className={ink} pathLength={1} d="M20 2h70a14 14 0 0 1 14 14v6a10 10 0 0 0 10 10h16a18 18 0 0 1 18 18v40a18 18 0 0 1-18 18H20a18 18 0 0 1-18-18V20A18 18 0 0 1 20 2z" />;
    case "star": // the hero's green asterisk, parked just below the first terminal
      return <path d="M24 6v36M8.4 15l31.2 18M8.4 33l31.2-18" stroke="#34a853" strokeWidth="8" strokeLinecap="round" fill="none" />;
    case "puzzle":
      return <path className="doodle-tint draw" pathLength={1} strokeWidth={4} d="M8 22h18a10 10 0 1 1 20 0h18v18a10 10 0 1 0 0 20v18H46a10 10 0 1 1-20 0H8V60a10 10 0 1 0 0-20z" />;
    case "quotes":
      return <path className={ink} pathLength={1} d="M6 50V30C6 16 14 8 26 6M18 50a12 12 0 1 1 0-24M52 50V30c0-14 8-22 20-24M64 50a12 12 0 1 1 0-24" />;
    case "semicolon":
      return (
        <>
          <circle className="doodle-fill" cx="15" cy="16" r="11" />
          <path className="doodle-tint draw" pathLength={1} strokeWidth={8} d="M15 52c6 4 6 14-4 26" />
        </>
      );
    case "prompt": {
      const g = `pg${i}`;
      return (
        <>
          <defs>
            <linearGradient id={g} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#2a7fff" />
              <stop offset="0.45" stopColor="#0a8fff" />
              <stop offset="0.75" stopColor="#a98be8" />
              <stop offset="1" stopColor="#ee4d5b" />
            </linearGradient>
          </defs>
          <rect className="term-body" x="3" y="3" width="66" height="66" rx="16" />
          <rect className="draw" pathLength={1} x="3" y="3" width="66" height="66" rx="16" fill="none" stroke={`url(#${g})`} strokeWidth="5" />
          <path className="draw" pathLength={1} d="M26 22l22 14-22 14" fill="none" stroke={`url(#${g})`} strokeWidth="8" strokeLinejoin="miter" />
        </>
      );
    }
    case "term": {
      const g = `tg${i}`;
      const lines = COMMANDS[tint] ?? COMMANDS.blue;
      return (
        <>
          <defs>
            <linearGradient id={g} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#2a7fff" />
              <stop offset="0.45" stopColor="#0a8fff" />
              <stop offset="0.75" stopColor="#a98be8" />
              <stop offset="1" stopColor="#ee4d5b" />
            </linearGradient>
          </defs>
          <rect className="term-body" x="2" y="2" width="246" height="128" rx="16" />
          <rect className="draw" pathLength={1} x="2" y="2" width="246" height="128" rx="16" fill="none" stroke={`url(#${g})`} strokeWidth="3" />
          <circle cx="20" cy="20" r="5" fill="#ea4335" opacity="0.8" />
          <circle cx="36" cy="20" r="5" fill="#fbbc04" opacity="0.8" />
          <circle cx="52" cy="20" r="5" fill="#34a853" opacity="0.8" />
          {lines.map((l, k) => (
            <text key={l} className="term-text" x="16" y={56 + k * 24} style={{ animationDelay: `${0.4 + k * 0.5}s` }}>
              <tspan fill={`url(#${g})`} fontWeight="700">&gt; </tspan>
              {l}
              {/* the cursor is the next character on the last line, so it always sits right after the text */}
              {k === lines.length - 1 && <tspan className="term-cursor" fill={`url(#${g})`} dx="2">▌</tspan>}
            </text>
          ))}
        </>
      );
    }
  }
}

type Placed = { kind: Kind; left: number; top: number; scale: number; key: string; depth: number };
const tintFor = (p: string) => (p.startsWith("/events") ? "red" : p.startsWith("/team") ? "green" : "blue");

export function Backdrop() {
  const pathname = usePathname() || "/";
  const tint = tintFor(pathname);
  const [items, setItems] = useState<Placed[]>([]);
  const layer = useRef<HTMLDivElement>(null);

  // lay the objects out down both side margins, skipping stretches that already have side art
  useEffect(() => {
    let raf = 0;
    let lastW = 0, lastH = 0;
    const layout = () => {
      raf = 0;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const body = document.body;
      const docH = body.scrollHeight;
      if (Math.abs(vw - lastW) < 2 && Math.abs(docH - lastH) < 40) return;
      lastW = vw; lastH = docH;
      if (vw < 1024) return setItems([]);
      const gutter = (vw - 1152) / 2; // content column is max-w-6xl
      const scale = Math.max(0.7, Math.min(1.3, gutter / 240));
      const top0 = body.getBoundingClientRect().top;
      const busy = [...document.querySelectorAll<HTMLElement>("[data-no-doodles]")].map((el) => {
        const r = el.getBoundingClientRect();
        return [r.top - top0 - vh * 0.3, r.bottom - top0 + vh * 0.1];
      });
      const out: Placed[] = [];
      const home = pathname === "/";
      const noPrompt = home || pathname.startsWith("/team");
      let starred = false;
      const step = vh * 0.4;
      const footer = document.querySelector("footer")?.getBoundingClientRect().top ?? docH;
      const end = footer - top0 - 140;
      for (let i = 0, n = 0, y = 96; y < end; i++, y += step) {
        if (busy.some(([a, b]) => y > a && y < b)) continue;
        let kind = ORDER[n % ORDER.length];
        if (noPrompt && kind === "prompt") { n++; kind = ORDER[n % ORDER.length]; } // no prompt tile on Home or Team
        const [w] = SIZE[kind];
        const side = n % 2;
        n++;
        const width = (w + 8) * scale;
        const inGutter = gutter > width + 24;
        const x = inGutter ? Math.max(12, (gutter - width) / 2 + ((i * 37) % 48) - 24) : -width * 0.42;
        const top = y + ((i * 53) % 60);
        const left = side ? vw - x - width : x;
        out.push({ kind, scale, depth: 0.04 + ((i * 7) % 5) * 0.02, key: `${pathname}-${i}`, top, left });
        if (home && kind === "term" && !starred) {
          starred = true;
          // beside the first Upcoming card (Flutter from Zero), a little above its middle so it clears the next doodle
          const card = document.querySelector("[aria-labelledby='upcoming-title'] li")?.getBoundingClientRect();
          const starH = SIZE.star[1] * scale * 0.9;
          const starTop = card ? card.top - top0 + card.height * 0.42 - starH / 2 : top + (SIZE.term[1] + 8) * scale + 18;
          out.push({ kind: "star", scale: scale * 0.9, depth: 0.04, key: `${pathname}-star`, top: starTop, left: left + width * 0.12 });
        }
      }
      setItems(out);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(layout); };
    lastW = 0;
    schedule();
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, [pathname]);

  // draw-in on view, gentle float, a little parallax, and a push away from the cursor
  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    const svgs = [...el.querySelectorAll<SVGSVGElement>("svg")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      svgs.forEach((s) => s.classList.add("on"));
      return;
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("on")), { threshold: 0.3 });
    svgs.forEach((s) => io.observe(s));

    const state = svgs.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    let px = -1e4, py = -1e4;
    const onMove = (e: PointerEvent) => { px = e.clientX; py = e.clientY; };
    const onLeave = () => { px = py = -1e4; };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    let raf = 0;
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) return;
      const vh = window.innerHeight;
      svgs.forEach((s, i) => {
        const r = s.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const st = state[i];
        const it = items[i];
        // home position: a slow float plus a little parallax against the scroll
        const fx = Math.sin(t / 2600 + i * 1.7) * 6;
        const cx = r.left + r.width / 2 - st.x, cy = r.top + r.height / 2 - st.y; // centre without our own offset
        const fy = Math.cos(t / 3100 + i * 2.3) * 8 + (cy - vh / 2) * -(it?.depth ?? 0.05);
        // cursor push: the closer the pointer, the harder the shove
        const dx = cx - px, dy = cy - py;
        const d = Math.hypot(dx, dy);
        const R = Math.max(110, r.width * 0.7);
        let ax = (fx - st.x) * 0.04, ay = (fy - st.y) * 0.04; // spring back home
        if (d < R && d > 0.1) {
          const f = (1 - d / R) ** 2 * 0.9; // a gentle nudge, not a shove
          ax += (dx / d) * f; ay += (dy / d) * f;
        }
        st.vx = (st.vx + ax) * 0.8; st.vy = (st.vy + ay) * 0.8;
        st.x += st.vx; st.y += st.vy;
        const rot = st.vx * 0.3;
        s.style.transform = `translate(${st.x.toFixed(1)}px, ${st.y.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)`;
      });
    };
    raf = requestAnimationFrame(tick);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [items]);

  return (
    <div ref={layer} aria-hidden className={`doodles acc-${tint}`}>
      {items.map((d, i) => {
        const [w, h] = SIZE[d.kind];
        return (
          <svg
            key={d.key}
            data-kind={d.kind}
            viewBox={`-4 -4 ${w + 8} ${h + 8}`}
            width={(w + 8) * d.scale}
            height={(h + 8) * d.scale}
            style={{ left: d.left, top: d.top }}
          >
            <g className="doodle-life">
              <Doodle kind={d.kind} tint={tint} i={i} />
            </g>
          </svg>
        );
      })}
    </div>
  );
}
