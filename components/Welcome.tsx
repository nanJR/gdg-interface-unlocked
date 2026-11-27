import type { CSSProperties } from "react";
import { GdgMark } from "./Logo";

/* Letters coloured in the Google sequence (blue, red, yellow, green, repeating).
   They drop in once on page load (no loop). Reduced-motion users see them already in place. */
/* "GDG" in a gray a step darker than "Welcome to"; "RVCE" in Google colours (R blue, V red, C yellow, E green). */
const words: { ch: string; c: string }[][] = [
  [..."GDG"].map((ch) => ({ ch, c: "var(--title-gray)" })),
  [
    { ch: "R", c: "var(--blue)" },
    { ch: "V", c: "var(--red)" },
    { ch: "C", c: "var(--yellow)" },
    { ch: "E", c: "var(--green)" },
    { ch: "!", c: "var(--title-gray)" },
  ],
];

export function Welcome() {
  let i = 0;
  return (
    <section aria-labelledby="welcome-title" className="px-4 pt-12 text-center md:pt-20">
      <h1 id="welcome-title">
        <span className="sr-only">Welcome to GDG RVCE!</span>
        <span aria-hidden className="welcome-lead block text-xl font-medium tracking-[0.18em] text-muted uppercase md:text-2xl">
          Welcome to
        </span>
        <span aria-hidden className="mt-4 flex flex-wrap justify-center md:mt-5">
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
        </span>
      </h1>
      <GdgMark className="welcome-lead mx-auto mt-8 h-16 justify-center md:mt-10 md:h-24" alt="Google Developer Groups logo" />
    </section>
  );
}
