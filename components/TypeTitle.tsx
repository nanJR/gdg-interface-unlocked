"use client";
import { useEffect, useState } from "react";

/*
 * Types its text out like someone at a keyboard, with a blinking cursor.
 * The full text is laid out from the start (untyped letters are invisible),
 * so nothing around it moves. Screen readers get the whole text at once,
 * and reduced motion shows it fully typed.
 */
export function TypeTitle({ text, delay = 650 }: { text: string; delay?: number }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(text.length);
    let i = 0;
    let t = window.setTimeout(function tick() {
      i += 1;
      setN(i);
      if (i >= text.length) return;
      // human-ish rhythm: a little uneven, with a short pause after each space
      const ch = text[i - 1];
      t = window.setTimeout(tick, ch === " " ? 140 : 55 + ((i * 37) % 45));
    }, delay);
    return () => window.clearTimeout(t);
  }, [text, delay]);

  const typing = n < text.length;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.slice(0, n)}
        <span className={`type-caret ${typing ? "is-typing" : ""}`} />
        <span className="invisible">{text.slice(n)}</span>
      </span>
    </>
  );
}
