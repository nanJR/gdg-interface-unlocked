"use client";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal, flushSync } from "react-dom";

/*
 * Theme switch with a "sky sweep":
 * - The site always opens in the visitor's system theme (nothing is stored).
 * - Switching to light: a sun rises on the left and climbs to the top-right
 *   corner, where it parks half visible; the page turns light behind it from
 *   left to right and the wipe finishes as it lands. Switching to dark: a
 *   crescent moon does the same. It then fades away.
 * - Built on the View Transitions API: the new theme is revealed with a clip-path
 *   wipe that follows the sun/moon. Browsers without it get the sun/moon pass
 *   with the swap at the halfway point. Reduced motion: instant switch.
 */
const DURATION = 1300;

type DocWithVT = Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };

function Celestial({ kind }: { kind: "sun" | "moon" | null }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(
    <>
      <div id="sky" aria-hidden />
      <div id="celestial" aria-hidden>
        {kind === "sun" && (
          <svg viewBox="0 0 120 120" className="size-full">
            <defs>
              <radialGradient id="sun-fill" cx="42%" cy="40%" r="60%">
                <stop offset="0" stopColor="#FFE29A" />
                <stop offset="1" stopColor="#FFC15E" />
              </radialGradient>
            </defs>
            <circle cx="60" cy="60" r="58" fill="url(#sun-fill)" />
          </svg>
        )}
        {kind === "moon" && (
          <svg viewBox="0 0 120 120" className="size-full">
            <defs>
              <radialGradient id="moon-fill" cx="40%" cy="40%" r="65%">
                <stop offset="0" stopColor="#F4F5F7" />
                <stop offset="1" stopColor="#C9CDD3" />
              </radialGradient>
            </defs>
            <path d="M78 4a58 58 0 1 0 38 86A48 48 0 0 1 78 4z" fill="url(#moon-fill)" />
          </svg>
        )}
      </div>
    </>,
    document.body,
  );
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [dark, setDark] = useState<boolean | null>(null);
  const [kind, setKind] = useState<"sun" | "moon" | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    setDark(html.classList.contains("dark"));
    // follow the system theme live (e.g. the OS switches to dark at sunset)
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      html.classList.toggle("dark", mq.matches);
      setDark(mq.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  async function toggle() {
    if (busy) return;
    const html = document.documentElement;
    const next = !html.classList.contains("dark");
    const apply = () => {
      html.classList.toggle("dark", next);
      setDark(next);
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return apply();

    setBusy(true);
    flushSync(() => setKind(next ? "moon" : "sun"));
    // freeze the page into a viewport-sized frame at the same scroll position (see globals.css)
    const y = window.scrollY;
    const scrollbar = window.innerWidth - html.clientWidth;
    html.classList.add("sweep-frame");
    document.body.style.paddingRight = scrollbar ? `${scrollbar}px` : "";
    document.body.scrollTop = y;
    html.classList.add("theme-sweeping");
    const doc = document as DocWithVT;
    try {
      if (doc.startViewTransition) {
        const t = doc.startViewTransition(() => flushSync(apply));
        await t.finished;
      } else {
        // fallback: fly the sun/moon up to the top-right corner and swap at the halfway point
        const el = document.getElementById("celestial");
        const anim = el?.animate(
          [
            { transform: "translate(calc(-1 * var(--cel) / 2), calc(72vh - var(--cel) / 2))", opacity: 0.42 },
            { transform: "translate(calc(100vw - var(--cel) / 2), 0)", opacity: 0.42, offset: 0.72 },
            { transform: "translate(calc(100vw - var(--cel) / 2), 0)", opacity: 0 },
          ],
          { duration: DURATION * 1.42, easing: "cubic-bezier(0.45, 0.05, 0.55, 0.95)" },
        );
        setTimeout(apply, DURATION / 2);
        await anim?.finished;
      }
    } catch {
      apply();
    } finally {
      html.classList.remove("theme-sweeping");
      const back = document.body.scrollTop;
      html.classList.remove("sweep-frame");
      document.body.style.paddingRight = "";
      window.scrollTo(0, back);
      setKind(null);
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
        title={dark ? "Switch to light theme" : "Switch to dark theme"}
        className={`theme-btn lift inline-flex size-12 items-center justify-center rounded-full border-[3px] shadow-soft ${className}`}
      >
        <Moon aria-hidden className="size-5 dark:hidden" fill="currentColor" />
        <Sun aria-hidden className="hidden size-6 dark:block" />
      </button>
      <Celestial kind={kind} />
    </>
  );
}
