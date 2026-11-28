"use client";
/* eslint-disable @next/next/no-img-element */
import { useCallback, useRef, type CSSProperties } from "react";
import { DinoHop, DinoRest } from "./Dino";

/* "GDG" in a gray a step darker than "Welcome to"; "RVCE" in Google colours (R blue, V red, C yellow, E green).
   The two halves of the official GDG mark wrap the name like code: <GDG RVCE>.
   The mark file is shown as supplied; each side is simply cropped by its frame (CSS overflow), never redrawn. */
const words: { ch: string; c: string }[][] = [
  [..."GDG"].map((ch) => ({ ch, c: "var(--title-gray)" })),
  [
    { ch: "R", c: "var(--blue)" },
    { ch: "V", c: "var(--red)" },
    { ch: "C", c: "var(--yellow)" },
    { ch: "E", c: "var(--green)" },
  ],
];

/* Each half is the official mark cropped by a fixed-width frame (CSS overflow), never redrawn. */
const W = 0.84; // visible width of each half, in em
const MARKS = {
  // the full-colour mark reads well on both backgrounds, so the same file is used in both themes:
  // no swap (and no shape change) when the theme switches
  light: { src: "/brand/gdg-mark.png", h: 0.95, inset: 0, cls: "" },
};

function Half({ side, i }: { side: "left" | "right"; i: number }) {
  return (
    <span className="welcome-letter welcome-half" style={{ "--i": i, "--from": side === "left" ? "-24px" : "24px" } as CSSProperties}>
      <span className="relative inline-block overflow-hidden align-middle" style={{ height: "0.95em", width: `${W}em` }}>
        {(["light"] as const).map((k) => {
          const m = MARKS[k];
          return (
            <img
              key={k}
              draggable={false}
              src={m.src}
              alt=""
              className={`absolute top-0 max-w-none ${m.cls}`}
              style={{ height: `${m.h}em`, width: "auto", [side]: `${-m.inset}em` }}
            />
          );
        })}
      </span>
    </span>
  );
}

/*
 * A little game on "GDG": click a G or the D and it leans its head on the next letter, the way you'd
 * rest your head on a friend's shoulder. Clicking another letter straightens the first one. The last G
 * leans for a moment and then shakes its head awake (quick left-right wobble that settles).
 * Uses the CSS `rotate` property, so it never fights the hover lift (which uses `transform`).
 */
const LEAN = "13deg";
const SOFT = "cubic-bezier(0.34, 1.35, 0.64, 1)"; // eases in with a tiny sleepy overshoot
function useHeadTilt() {
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const leaning = useRef<number | null>(null);
  const straighten = (k: number) => {
    const el = letters.current[k];
    if (!el) return;
    const from = getComputedStyle(el).rotate;
    el.animate([{ rotate: from === "none" ? "0deg" : from }, { rotate: "0deg" }], { duration: 420, easing: "cubic-bezier(0.2, 0, 0, 1)", fill: "forwards" });
  };
  const click = (k: number) => {
    const el = letters.current[k];
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const prev = leaning.current;
    if (prev !== null) straighten(prev);
    leaning.current = null;
    if (prev === k) return; // clicking the leaning letter again just straightens it
    if (k < 2) {
      el.animate([{ rotate: "0deg" }, { rotate: LEAN }], { duration: 520, easing: SOFT, fill: "forwards" });
      leaning.current = k;
      return;
    }
    // the last G: nods off, then shakes itself awake
    el.animate(
      [
        { rotate: "0deg", easing: SOFT },
        { rotate: LEAN, offset: 0.3 },
        { rotate: LEAN, offset: 0.45, easing: "ease-in-out" },
        { rotate: "-11deg", offset: 0.55, easing: "ease-in-out" },
        { rotate: "9deg", offset: 0.64, easing: "ease-in-out" },
        { rotate: "-6deg", offset: 0.73, easing: "ease-in-out" },
        { rotate: "4deg", offset: 0.82, easing: "ease-in-out" },
        { rotate: "-1.5deg", offset: 0.91, easing: "ease-in-out" },
        { rotate: "0deg" },
      ],
      { duration: 1700, fill: "forwards" },
    );
  };
  return { letters, click };
}

export function Welcome() {
  const tilt = useHeadTilt();
  const row = useRef<HTMLSpanElement>(null);
  const rest = useRef<HTMLSpanElement>(null);
  const letter = useCallback((k: number) => tilt.letters.current[k] ?? null, [tilt.letters]);
  let i = 1;
  return (
    <section aria-labelledby="welcome-title" className="px-4 pt-12 pb-4 text-center md:pt-20">
      <h1 id="welcome-title">
        <span className="sr-only">Welcome to GDG RVCE</span>
        <span aria-hidden className="welcome-lead block text-2xl font-medium tracking-[0.18em] text-muted uppercase md:text-4xl">
          Welcome to
        </span>
        <span ref={row} aria-hidden className="welcome-row relative mt-4 md:mt-6">
          <DinoHop rowRef={row} letterRef={letter} restRef={rest} />
          <Half side="left" i={0} />
          {words.map((w, wi) => (
            <span key={wi} className="welcome-word">
              {w.map(({ ch, c }, li) => {
                const n = i++;
                const gdg = wi === 0;
                return (
                  <span
                    key={n}
                    ref={gdg ? (el) => { tilt.letters.current[li] = el; } : undefined}
                    onClick={gdg ? () => tilt.click(li) : undefined}
                    className={gdg ? "welcome-letter welcome-tilt" : "welcome-letter"}
                    style={{ "--i": n, "--c": c } as CSSProperties}
                  >
                    {ch}
                    {gdg && li === 1 && <DinoRest ref={rest} />}
                  </span>
                );
              })}
            </span>
          ))}
          <Half side="right" i={0} />
        </span>
      </h1>
    </section>
  );
}
