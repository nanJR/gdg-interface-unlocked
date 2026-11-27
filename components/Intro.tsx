"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";

/*
 * First-load intro, inspired by a smart-speaker setup screen:
 * four Google-colour dots drop in and bounce, then each stretches into one
 * pill of the GDG mark, then the real (unaltered) logo fades in and the
 * overlay lifts. About 1.5 s, once per browser session, skippable with any
 * click or key, and never shown when the user prefers reduced motion
 * (an inline script in <head> adds .no-intro before first paint).
 *
 * Geometry is measured from the official mark (viewBox = the mark's own
 * 800x404 pixel box): four 128-unit-thick pills at ±30°.
 */
const HALF = 129.5; // half the straight segment of each pill
const PILLS = [
  { id: "red", c: [175.8, 136.9], dir: -1, color: "#EA4335" },
  { id: "blue", c: [175.8, 267.1], dir: 1, color: "#4285F4" },
  { id: "yellow", c: [623.3, 266.4], dir: -1, color: "#FBBC04" },
  { id: "green", c: [623.3, 137.6], dir: 1, color: "#34A853" },
] as const;
// order the dots appear in, left to right: blue, red, yellow, green
const ROW: Record<string, number> = { blue: 0, red: 1, yellow: 2, green: 3 };
const L = HALF * 2;
const EMPH = "cubic-bezier(0.2, 0, 0, 1)";
const DECEL = "cubic-bezier(0.05, 0.7, 0.1, 1)";
const ACCEL = "cubic-bezier(0.3, 0, 0.8, 0.15)";

export function Intro() {
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const logo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const html = document.documentElement;
    // the welcome heading animates once per page load, not on every client-side visit to Home
    const played = window.setTimeout(() => html.classList.add("welcome-played"), 2600);
    if (html.classList.contains("no-intro") || typeof el.animate !== "function") {
      setDone(true);
      return () => window.clearTimeout(played);
    }
    try {
      sessionStorage.setItem("introSeen", "1");
    } catch {}
    html.classList.add("intro-playing");

    const anims: Animation[] = [];
    const groups = svg.current!.querySelectorAll<SVGGElement>("g[data-pill]");
    groups.forEach((g) => {
      const p = PILLS.find((x) => x.id === g.dataset.pill)!;
      const i = ROW[p.id];
      const dx = 400 + (i - 1.5) * 165 - p.c[0];
      const dy = 202 - p.c[1];
      const at = (x: number, y: number) => `translate(${x}px, ${y}px)`;
      // drop in, bounce, then travel to the pill's home position
      anims.push(
        g.animate(
          [
            { transform: at(dx, dy - 150), opacity: 0, easing: DECEL },
            { transform: at(dx, dy), opacity: 1, offset: 0.3, easing: "cubic-bezier(0.3,0,0.6,1)" },
            { transform: at(dx, dy - 46), offset: 0.45, easing: "cubic-bezier(0.4,0,1,1)" },
            { transform: at(dx, dy), offset: 0.58, easing: EMPH },
            { transform: at(0, 0), opacity: 1 },
          ],
          { duration: 900, delay: i * 55, fill: "both" },
        ),
      );
      // the dot stretches out from its centre into a full pill
      const line = g.querySelector("line")!;
      anims.push(
        line.animate(
          [
            { strokeDasharray: `0.01 ${L * 4}`, strokeDashoffset: `${-HALF}` },
            { strokeDasharray: `${L} ${L * 4}`, strokeDashoffset: "0" },
          ],
          { duration: 380, delay: 560 + i * 55, easing: EMPH, fill: "both" },
        ),
      );
    });
    // swap the drawn shapes for the real logo, then lift the overlay
    anims.push(logo.current!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, delay: 1040, fill: "both" }));
    // the drawn pills hand over to the real logo instead of staying underneath it
    anims.push(svg.current!.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, delay: 1040, fill: "both" }));
    const lift = el.animate(
      [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.04)" }],
      { duration: 260, delay: 1240, easing: ACCEL, fill: "both" },
    );
    anims.push(lift);

    const finish = () => {
      html.classList.remove("intro-playing");
      setDone(true);
    };
    lift.finished.then(finish).catch(() => {});

    const skip = () => {
      anims.forEach((a) => a.finish());
    };
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      html.classList.remove("intro-playing");
    };
  }, []);

  if (done) return null;
  return (
    <div ref={root} className="intro" aria-hidden="true">
      <div className="relative w-[min(62vw,340px)]">
        <svg ref={svg} viewBox="0 0 800 404" className="block w-full overflow-visible">
          {PILLS.map((p) => {
            const ux = 0.866 * HALF;
            const uy = 0.5 * HALF * p.dir;
            return (
              <g key={p.id} data-pill={p.id} style={{ opacity: 0 }}>
                <line
                  x1={p.c[0] - ux}
                  y1={p.c[1] - uy}
                  x2={p.c[0] + ux}
                  y2={p.c[1] + uy}
                  stroke={p.color}
                  strokeWidth={128}
                  strokeLinecap="round"
                  strokeDasharray={`0.01 ${L * 4}`}
                  strokeDashoffset={-HALF}
                />
              </g>
            );
          })}
        </svg>
        <div ref={logo} className="absolute inset-0 opacity-0">
          {/* the same full-colour file the pills were measured from, in both themes, so the two line up exactly */}
          <img src="/brand/gdg-mark.png" alt="" className="size-full object-contain" />
        </div>
      </div>
    </div>
  );
}
