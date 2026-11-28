"use client";
import { useEffect, useRef, type RefObject } from "react";

/*
 * The Chrome dino (Google's offline-game mascot; the club leads OK'd mascots, not product logos),
 * redrawn from its pixel grid as one SVG path. The eye is a hole in the head; blinking draws a lid pixel over it.
 */
const GRID = [
  "..........########.",
  ".........##.#######",
  ".........##########",
  ".........##########",
  ".........#####.....",
  ".........########..",
  "#.......#####......",
  "#......#######.....",
  "##....##########...",
  "###..##########.#..",
  "###############....",
  ".#############.....",
  "..###########......",
  "...#########.......",
  "....###.##.........",
  "....##...#.........",
  "....#....#.........",
  "....##...##........",
];
const W = GRID[0].length;
const H = GRID.length;
const PATH = GRID.flatMap((row, y) => [...row].map((c, x) => (c === "#" ? `M${x} ${y}h1v1h-1z` : ""))).join("");

export function DinoSprite({ className, lidRef }: { className?: string; lidRef?: RefObject<SVGRectElement | null> }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} shapeRendering="crispEdges" aria-hidden focusable="false">
      <path d={PATH} fill="currentColor" />
      <rect ref={lidRef} x={11} y={1} width={1} height={1} fill="currentColor" opacity={0} />
    </svg>
  );
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms));
const blink = (lid: SVGRectElement | null, times = 1) =>
  lid?.animate(
    Array.from({ length: times }).flatMap((_, i) => [
      { opacity: 0, offset: i / times },
      { opacity: 1, offset: (i + 0.3) / times },
      { opacity: 0, offset: (i + 0.6) / times },
    ]).concat([{ opacity: 0, offset: 1 }]),
    { duration: 260 * times },
  ).finished;

/* Glyph metrics as a share of the row's font size (Google Sans Flex, line-height 1.05). */
const CAP_TOP = 0.17; // from the top of a letter box to the top of a capital
const CAP_H = 0.72; // cap height
const SIZE = 0.5; // dino width

/**
 * Once per session on Home: the dino appears on the first G, hops onto the D and stomps it into the
 * ground (twice, Pixar-lamp style), looks around and blinks, then the D springs back up and launches it
 * off the top of the screen. Skipped entirely under reduced motion. Purely decorative (aria-hidden).
 */
export function DinoHop({ rowRef, letterRef }: { rowRef: RefObject<HTMLElement | null>; letterRef: (i: number) => HTMLElement | null }) {
  const outer = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const lid = useRef<SVGRectElement>(null);

  useEffect(() => {
    let cancelled = false;
    try {
      if (sessionStorage.getItem("dinoHop")) return;
    } catch {}
    if (reducedMotion() || typeof document.body.animate !== "function") return;

    const run = async () => {
      // wait for the first-load intro and the letters' entrance to finish
      for (let i = 0; i < 60 && !document.documentElement.classList.contains("welcome-played"); i++) await wait(200);
      await wait(700);
      while (document.hidden) await wait(500);
      const row = rowRef.current, g = letterRef(0), d = letterRef(1), o = outer.current, n = inner.current;
      if (cancelled || !row || !g || !d || !o || !n) return;
      try { sessionStorage.setItem("dinoHop", "1"); } catch {}

      const fs = parseFloat(getComputedStyle(row).fontSize);
      const R = row.getBoundingClientRect(), G = g.getBoundingClientRect(), D = d.getBoundingClientRect();
      const w = SIZE * fs, h = (w * H) / W;
      const at = (box: DOMRect) => box.left - R.left + box.width / 2 - w / 2;
      const top = (box: DOMRect) => box.top - R.top + CAP_TOP * fs - h; // dino standing on the letter
      const gx = at(G), gy = top(G), dx = at(D), dy = top(D);
      const baseline = (CAP_TOP + CAP_H) * fs; // from the top of the D's box
      d.style.transformOrigin = `50% ${baseline}px`;
      o.style.width = `${w}px`;
      const pos = (x: number, y: number, extra = "") => ({ transform: `translate(${x}px, ${y}px) ${extra}` });
      const go = (frames: Keyframe[], ms: number, easing = "cubic-bezier(0.2, 0, 0, 1)") =>
        o.animate(frames, { duration: ms, easing, fill: "forwards" }).finished;
      const squash = (sx: number, sy: number, ms: number) =>
        n.animate([{ transform: "scale(1,1)" }, { transform: `scale(${sx},${sy})` }, { transform: "scale(1,1)" }], { duration: ms, easing: "ease-out" }).finished;

      // 1. pop up on the first G
      o.style.opacity = "1";
      await go([{ ...pos(gx, gy + h * 0.6), opacity: 0 }, { ...pos(gx, gy), opacity: 1 }], 320);
      await wait(350);
      await blink(lid.current);
      await wait(250);

      // 2. hop to the D, then stomp it down in two hops
      const hop = async (x0: number, y0: number, x1: number, y1: number, height: number, ms: number) => {
        await squash(1.2, 0.75, 160);
        await go(
          [pos(x0, y0), { ...pos((x0 + x1) / 2, Math.min(y0, y1) - height), easing: "cubic-bezier(0.3, 0, 0.8, 0.15)" }, pos(x1, y1)],
          ms,
          "cubic-bezier(0.2, 0.6, 0.4, 1)",
        );
      };
      const stomp = async (from: number, to: number, y: number) => {
        const drop = CAP_H * fs * (1 - to);
        const yTo = dy + drop;
        await Promise.all([
          d.animate([{ scale: `1 ${from}` }, { scale: `${1 + (1 - to) * 0.15} ${to}` }], { duration: 220, easing: "cubic-bezier(0.3, 0, 0.6, 1)", fill: "forwards" }).finished,
          go([pos(dx, y), pos(dx, yTo)], 220, "cubic-bezier(0.3, 0, 0.6, 1)"),
          squash(1.25, 0.7, 260),
        ]);
        return yTo;
      };
      await hop(gx, gy, dx, dy, 0.55 * fs, 620);
      let y = await stomp(1, 0.6, dy);
      await wait(180);
      await hop(dx, y, dx, y, 0.3 * fs, 420);
      y = await stomp(0.6, 0.18, y);

      // 3. look around, blinking
      await wait(400);
      n.style.transform = "scaleX(-1)";
      await wait(450);
      await blink(lid.current, 2);
      await wait(300);
      n.style.transform = "";
      await wait(350);
      await blink(lid.current);
      await wait(350);

      // 4. the D springs back and launches the dino off the top of the screen
      const sky = -(R.top + h + 120);
      await Promise.all([
        d.animate([{ scale: "1.03 0.18" }, { scale: "0.92 1.25", offset: 0.35 }, { scale: "1.04 0.94", offset: 0.65 }, { scale: "1 1" }], { duration: 520, easing: "ease-out", fill: "forwards" }).finished,
        go(
          [{ ...pos(dx, y, "rotate(0deg)"), opacity: 1 }, { ...pos(dx + 0.6 * fs, sky, "rotate(-540deg)"), opacity: 1, offset: 0.85 }, { ...pos(dx + 0.7 * fs, sky, "rotate(-600deg)"), opacity: 0 }],
          900,
          "cubic-bezier(0.1, 0.7, 0.3, 1)",
        ),
      ]);
      d.getAnimations().forEach((a) => a.cancel());
      o.style.opacity = "0";
    };
    run();
    return () => { cancelled = true; };
  }, [rowRef, letterRef]);

  return (
    <span ref={outer} aria-hidden className="pointer-events-none absolute top-0 left-0 z-10 block text-[var(--title-gray)] opacity-0" style={{ letterSpacing: 0 }}>
      <span ref={inner} className="block origin-bottom">
        <DinoSprite lidRef={lid} className="block h-auto w-full" />
      </span>
    </span>
  );
}

/**
 * Every so often a big, see-through dino leans in from the left edge (think of the T-rex peering into
 * the jeep), blinks once or twice as if watching you, and slips away. Under 5 s each time, desktop
 * widths only, Home only, never under reduced motion, never in a background tab.
 */
export function DinoPeek() {
  const el = useRef<HTMLDivElement>(null);
  const lid = useRef<SVGRectElement>(null);

  useEffect(() => {
    if (reducedMotion() || typeof document.body.animate !== "function") return;
    let timer = 0;
    let alive = true;
    const peek = async () => {
      const e = el.current;
      if (!alive || !e) return;
      if (!document.hidden && window.matchMedia("(min-width: 768px)").matches) {
        const frames: Keyframe[] = [
          { transform: "translateX(-100%) rotate(14deg)", offset: 0 },
          { transform: "translateX(-50%) rotate(8deg)", offset: 0.16, easing: "cubic-bezier(0.2, 0, 0, 1)" },
          { transform: "translateX(-47%) rotate(4deg)", offset: 0.5 },
          { transform: "translateX(-49%) rotate(9deg)", offset: 0.8, easing: "cubic-bezier(0.3, 0, 1, 1)" },
          { transform: "translateX(-100%) rotate(14deg)", offset: 1 },
        ];
        const a = e.animate(frames, { duration: 4600, easing: "linear" });
        await wait(1300);
        await blink(lid.current);
        await wait(700);
        await blink(lid.current, 2);
        await a.finished.catch(() => {});
      }
      if (alive) timer = window.setTimeout(peek, 40_000 + Math.random() * 30_000);
    };
    timer = window.setTimeout(peek, 15_000 + Math.random() * 8_000);
    return () => { alive = false; window.clearTimeout(timer); };
  }, []);

  return (
    <div
      ref={el}
      aria-hidden
      className="pointer-events-none fixed top-[34vh] left-0 z-30 hidden w-[clamp(220px,26vw,420px)] text-[var(--title-gray)] opacity-[0.22] md:block"
      style={{ transform: "translateX(-100%)", transformOrigin: "0% 100%" }}
    >
      <DinoSprite lidRef={lid} className="block h-auto w-full" />
    </div>
  );
}
