/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";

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

/* Measured from the files: where the gap between "<" and ">" sits, as a share of the image width. */
const MARKS = {
  light: { src: "/brand/gdg-mark.png", ratio: 800 / 404, left: 0.445, right: 0.445, cls: "dark:hidden" },
  dark: { src: "/brand/gdg-mark-dark.png", ratio: 900 / 492, left: 0.44, right: 0.44, cls: "hidden dark:inline-block" },
};
const H = 0.95; // mark height relative to the heading font size: taller than the letters, so it encloses the name

function Half({ side, i }: { side: "left" | "right"; i: number }) {
  return (
    <span className="welcome-letter welcome-half" style={{ "--i": i, "--from": side === "left" ? "-24px" : "24px" } as CSSProperties}>
      {(["light", "dark"] as const).map((k) => {
        const m = MARKS[k];
        return (
          <span
            key={k}
            className={`relative overflow-hidden align-middle ${m.cls === "dark:hidden" ? "inline-block dark:hidden" : m.cls}`}
            style={{ height: `${H}em`, width: `${H * m.ratio * m[side]}em` }}
          >
            <img
              draggable={false}
              src={m.src}
              alt=""
              className="absolute top-0 max-w-none"
              style={{ height: `${H}em`, width: "auto", [side]: 0 }}
            />
          </span>
        );
      })}
    </span>
  );
}

export function Welcome() {
  let i = 1;
  return (
    <section aria-labelledby="welcome-title" className="px-4 pt-12 pb-4 text-center md:pt-20">
      <h1 id="welcome-title">
        <span className="sr-only">Welcome to GDG RVCE</span>
        <span aria-hidden className="welcome-lead block text-xl font-medium tracking-[0.18em] text-muted uppercase md:text-2xl">
          Welcome to
        </span>
        <span aria-hidden className="welcome-row mt-4 md:mt-6">
          <Half side="left" i={0} />
          {words.map((w, wi) => (
            <span key={wi} className="welcome-word">
              {w.map(({ ch, c }) => {
                const n = i++;
                return (
                  <span key={n} className="welcome-letter" style={{ "--i": n, "--c": c } as CSSProperties}>
                    {ch}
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
