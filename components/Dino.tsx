"use client";
import { forwardRef, useEffect, useRef, type RefObject } from "react";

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
/* One subpath per horizontal run of pixels: a single filled path has no seams between pixels at any size or angle. */
const PATH = GRID.map((row, y) => {
  let d = "";
  row.replace(/#+/g, (run, x: number) => ((d += `M${x} ${y}h${run.length}v1h-${run.length}z`), run));
  return d;
}).join("");

export function DinoSprite({ className, lidRef, crisp = true }: { className?: string; lidRef?: RefObject<SVGRectElement | null>; crisp?: boolean }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} shapeRendering={crisp ? "crispEdges" : "geometricPrecision"} aria-hidden focusable="false">
      <path d={PATH} fill="currentColor" />
      <rect ref={lidRef} className="dino-lid" x={11} y={1} width={1} height={1} fill="currentColor" opacity={0} />
    </svg>
  );
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms));
/** Width snapped to a whole number of screen pixels per sprite pixel, so the art stays pixel-perfect. */
const snap = (px: number, min = 1) => W * Math.max(min, Math.round(px / W));

/* Glyph metrics as a share of the row's font size (Google Sans Flex, line-height 1.05). */
const CAP_TOP = 0.148; // from the top of a letter box to the top of a capital
const CAP_H = 0.714; // cap height
const SIZE = 0.5; // hopping dino width

const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
const easeOut = (u: number) => 1 - Math.pow(1 - u, 3);
const easeInOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const easeOutBack = (u: number) => 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

type Pose = { x: number; y: number; rot: number; sx: number; sy: number; op: number; lid: number; ds: number };

/**
 * Home's welcome heading, Pixar-lamp style: the Chrome dino pops up on the first G, hops onto the D and
 * stomps it a little flatter with each of three hops, looks around and blinks, and the D springs back and
 * launches it into the sky. A few seconds later it floats back down and settles into the D's bowl to lounge
 * (see DinoRest). Every frame comes from one function of time, sampled into a single Web Animation per
 * element, so the whole thing runs on the compositor with no gaps between steps. Plays once per session;
 * after that, and under reduced motion, the dino is simply already resting in the D.
 */
export function DinoHop({
  rowRef,
  letterRef,
  restRef,
}: {
  rowRef: RefObject<HTMLElement | null>;
  letterRef: (i: number) => HTMLElement | null;
  restRef: RefObject<HTMLElement | null>;
}) {
  const outer = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const lid = useRef<SVGRectElement>(null);

  useEffect(() => {
    let cancelled = false;
    const rest = restRef.current;
    let played = false;
    try { played = !!sessionStorage.getItem("dinoHop"); } catch {}
    if (played || reducedMotion() || typeof document.body.animate !== "function") {
      rest?.classList.add("is-home");
      return;
    }

    const run = async () => {
      for (let i = 0; i < 60 && !document.documentElement.classList.contains("welcome-played"); i++) await wait(200);
      await wait(600);
      while (document.hidden) await wait(500);
      const row = rowRef.current, g = letterRef(0), d = letterRef(1), o = outer.current, n = inner.current;
      if (cancelled || !row || !g || !d || !o || !n || !rest) return;
      try { sessionStorage.setItem("dinoHop", "1"); } catch {}

      const fs = parseFloat(getComputedStyle(row).fontSize);
      const R = row.getBoundingClientRect(), G = g.getBoundingClientRect(), D = d.getBoundingClientRect();
      const w = snap(SIZE * fs), h = (w * H) / W;
      o.style.width = `${w}px`;
      const at = (box: DOMRect) => Math.round(box.left - R.left + box.width / 2 - w / 2);
      const stand = (box: DOMRect) => Math.round(box.top - R.top + CAP_TOP * fs - h);
      const gx = at(G), gy = stand(G), dx = at(D), dy0 = stand(D);
      const onD = (scale: number) => dy0 + CAP_H * fs * (1 - scale); // dino standing on a squashed D
      d.style.transformOrigin = `50% ${(CAP_TOP + CAP_H) * fs}px`; // squash towards the baseline

      // ---- the choreography, as phases on one clock (ms) ----
      type Phase = { dur: number; f: (u: number) => Partial<Pose> };
      const phases: Phase[] = [];
      let last: Pose = { x: gx, y: gy + h * 0.4, rot: 0, sx: 1, sy: 0.6, op: 0, lid: 0, ds: 1 };
      const add = (dur: number, f: (u: number) => Partial<Pose>) => phases.push({ dur, f });
      const hold = (dur: number, extra: (u: number) => Partial<Pose> = () => ({})) => add(dur, extra);
      const blinkAt = (u: number, at: number, len = 0.18) => (Math.abs(u - at) < len / 2 ? 1 : 0);

      // pop up on the G
      add(380, (u) => ({ y: lerp(gy + h * 0.4, gy, easeOutBack(u)), op: clamp01(u * 2.5), sy: lerp(0.6, 1, easeOutBack(u)), sx: lerp(1.2, 1, easeOut(u)) }));
      hold(520, (u) => ({ lid: blinkAt(u, 0.55, 0.3) }));

      const hop = (x0: number, y0: number, x1: number, dsFrom: number, dsTo: number, height: number, air: number) => {
        const y1 = onD(dsFrom); // lands on the D at its current height
        // anticipation: crouch
        add(170, (u) => ({ x: x0, y: y0, sy: lerp(1, 0.74, easeOut(u)), sx: lerp(1, 1.14, easeOut(u)), ds: dsFrom }));
        // flight: a true parabola; stretched on take-off and before landing, round at the top
        add(air, (u) => {
          const st = 1 + 0.16 * Math.abs(1 - 2 * u);
          return { x: lerp(x0, x1, u), y: lerp(y0, y1, u) - 4 * height * u * (1 - u), sy: u < 0.08 ? lerp(0.74, st, u / 0.08) : st, sx: 1 / Math.sqrt(st), rot: lerp(-6, 6, u) * (x1 === x0 ? 0.3 : 1), ds: dsFrom };
        });
        // landing: the D squashes smoothly and the dino rides it down, squashing too
        add(300, (u) => {
          const k = easeOut(u);
          const ds = lerp(dsFrom, dsTo, k);
          const sq = Math.sin(Math.PI * clamp01(u * 1.15));
          return { x: x1, y: onD(ds), ds, sy: 1 - 0.28 * sq, sx: 1 + 0.2 * sq, rot: 0 };
        });
      };
      hop(gx, gy, dx, 1, 0.68, 0.6 * fs, 560);
      hold(120, () => ({ x: dx, y: onD(0.68), ds: 0.68 }));
      hop(dx, onD(0.68), dx, 0.68, 0.42, 0.42 * fs, 470);
      hold(100, () => ({ x: dx, y: onD(0.42), ds: 0.42 }));
      hop(dx, onD(0.42), dx, 0.42, 0.16, 0.34 * fs, 420);

      // look around: turn to face left, blink twice, turn back, blink
      const yl = onD(0.16);
      const base = () => ({ x: dx, y: yl, ds: 0.16 });
      hold(380, base);
      add(300, (u) => ({ ...base(), sx: lerp(1, -1, easeInOut(u)) }));
      hold(900, (u) => ({ ...base(), sx: -1, lid: blinkAt(u, 0.35, 0.12) || blinkAt(u, 0.6, 0.12) }));
      add(300, (u) => ({ ...base(), sx: lerp(-1, 1, easeInOut(u)) }));
      hold(650, (u) => ({ ...base(), lid: blinkAt(u, 0.45, 0.2) }));

      // the D springs back up and flings the dino off the top of the screen
      const sky = -(R.top + h * 2 + 80);
      add(1100, (u) => {
        const t = u * 1100;
        const dsU = clamp01(t / 520);
        const ds = dsU < 0.3 ? lerp(0.16, 1.28, easeOut(dsU / 0.3)) : dsU < 0.65 ? lerp(1.28, 0.93, easeInOut((dsU - 0.3) / 0.35)) : lerp(0.93, 1, easeInOut((dsU - 0.65) / 0.35));
        const fly = clamp01((t - 40) / 1000);
        const k = easeOut(fly);
        return {
          ds,
          x: dx + 0.8 * fs * k,
          y: lerp(yl, sky, k),
          rot: -560 * k,
          sy: fly < 0.15 ? lerp(1, 1.25, fly / 0.15) : lerp(1.25, 1, clamp01((fly - 0.15) / 0.4)),
          sx: fly < 0.15 ? lerp(1, 0.85, fly / 0.15) : lerp(0.85, 1, clamp01((fly - 0.15) / 0.4)),
          op: fly < 0.75 ? 1 : lerp(1, 0, (fly - 0.75) / 0.25),
        };
      });

      // ---- sample the phases into keyframes (every ~16ms, linear between) ----
      const total = phases.reduce((t, p) => t + p.dur, 0);
      const fo: Keyframe[] = [], fi: Keyframe[] = [], fl: Keyframe[] = [], fd: Keyframe[] = [];
      let t0 = 0;
      for (const p of phases) {
        const steps = Math.max(2, Math.round(p.dur / 16));
        for (let i = 0; i <= steps; i++) {
          if (i === 0 && fo.length) continue;
          const pose = (last = { ...last, ...p.f(i / steps) });
          const offset = (t0 + (p.dur * i) / steps) / total;
          fo.push({ offset, opacity: pose.op, transform: `translate(${pose.x.toFixed(2)}px, ${pose.y.toFixed(2)}px) rotate(${pose.rot.toFixed(2)}deg)` });
          fi.push({ offset, transform: `scale(${pose.sx.toFixed(3)}, ${pose.sy.toFixed(3)})` });
          fl.push({ offset, opacity: pose.lid });
          fd.push({ offset, scale: `${(1 + (1 - pose.ds) * 0.12).toFixed(3)} ${pose.ds.toFixed(3)}` });
        }
        t0 += p.dur;
      }
      const opts: KeyframeAnimationOptions = { duration: total, easing: "linear", fill: "forwards" };
      const anims = [o.animate(fo, opts), n.animate(fi, opts), d.animate(fd, opts)];
      if (lid.current) anims.push(lid.current.animate(fl, opts));
      anims.forEach((a) => (a.id = "dino-hop"));
      await Promise.all(anims.map((a) => a.finished)).catch(() => {});
      if (cancelled) return;
      anims.forEach((a) => a.cancel());
      o.style.opacity = "0";
      d.style.transformOrigin = "";

      // ---- a little later it floats back down into the D's bowl to lounge ----
      await wait(3200);
      if (cancelled) return;
      const lift = Math.round(D.top + fs * 1.2);
      rest.classList.add("is-home");
      rest.animate(
        [
          { transform: `translate(${0.9 * fs}px, ${-lift}px) rotate(-220deg)`, opacity: 1, easing: "cubic-bezier(0.3, 0, 0.3, 1)" },
          { transform: `translate(${0.25 * fs}px, ${-0.35 * fs}px) rotate(-30deg)`, opacity: 1, offset: 0.62, easing: "cubic-bezier(0.4, 0, 0.6, 1)" },
          { transform: "translate(0, 2px) rotate(4deg)", offset: 0.85, easing: "ease-out" },
          { transform: "none", opacity: 1 },
        ],
        { duration: 1900 },
      );
    };
    run();
    return () => { cancelled = true; };
  }, [rowRef, letterRef, restRef]);

  return (
    <span ref={outer} aria-hidden className="pointer-events-none absolute top-0 left-0 z-10 block text-[var(--title-gray)] opacity-0 will-change-transform" style={{ letterSpacing: 0 }}>
      <span ref={inner} className="block origin-bottom">
        <DinoSprite lidRef={lid} className="block h-auto w-full" />
      </span>
    </span>
  );
}

/**
 * The dino lounging in the bowl of the D: turned to face left and leaned back against the inside curve,
 * like someone in a hammock. In dark mode it is asleep (eyes shut, slow snoring breaths, Zzz drifting up);
 * in light mode it is just chilling, breathing and blinking. All CSS, so switching theme just changes the mood.
 */
export const DinoRest = forwardRef<HTMLSpanElement>(function DinoRest(_, ref) {
  return (
    <span ref={ref} aria-hidden className="dino-rest">
      <span className="dino-rest-pose">
        <span className="dino-rest-breathe">
          <DinoSprite crisp={false} className="block h-auto w-full" />
        </span>
      </span>
      <span className="dino-zzz">
        <span>z</span>
        <span>z</span>
        <span>Z</span>
      </span>
    </span>
  );
});

const blink = (lid: SVGRectElement | null, times = 1) =>
  lid?.animate(
    Array.from({ length: times }).flatMap((_, i) => [
      { opacity: 0, offset: i / times },
      { opacity: 1, offset: (i + 0.3) / times },
      { opacity: 0, offset: (i + 0.6) / times },
    ]).concat([{ opacity: 0, offset: 1 }]),
    { duration: 260 * times },
  ).finished;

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
