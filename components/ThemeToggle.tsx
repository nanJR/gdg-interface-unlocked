"use client";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal, flushSync } from "react-dom";

/*
 * Theme switch as a sunset / sunrise:
 * - The site always opens in the visitor's system theme (nothing is stored).
 * - Switching to dark: the sun appears near the top right and sets along an arc, down past the
 *   right-hand margin and off the bottom-right corner. Night falls from the top of the page as it
 *   sinks. Once the sun is past the halfway point, a crescent moon drops in from above, settles in
 *   the upper right, holds for a moment and fades.
 * - Switching to light is a sunrise from the other side, as in the real sky: the moon lifts away
 *   and the sun comes up from the bottom-left corner, arcing across to its daytime spot in the upper
 *   right while daylight sweeps across the page from left to right.
 * - Built on the View Transitions API (see globals.css). Browsers without it, and people who prefer
 *   reduced motion, get an instant switch.
 */
type DocWithVT = Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };

function Celestial({ on }: { on: boolean }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted || !on) return null;
  return createPortal(
    <>
      <div id="sky" aria-hidden />
      <div id="sun" className="orb" aria-hidden>
        <svg viewBox="0 0 120 120" className="size-full">
          <defs>
            <radialGradient id="sun-fill" cx="42%" cy="40%" r="60%">
              <stop offset="0" stopColor="#FFE29A" />
              <stop offset="1" stopColor="#FFC15E" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="58" fill="url(#sun-fill)" />
        </svg>
      </div>
      <div id="moon" className="orb" aria-hidden>
        <svg viewBox="0 0 120 120" className="size-full">
          <defs>
            <radialGradient id="moon-fill" cx="40%" cy="40%" r="65%">
              <stop offset="0" stopColor="#F4F5F7" />
              <stop offset="1" stopColor="#C9CDD3" />
            </radialGradient>
          </defs>
          <path d="M78 4a58 58 0 1 0 38 86A48 48 0 0 1 78 4z" fill="url(#moon-fill)" />
        </svg>
      </div>
    </>,
    document.body,
  );
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [dark, setDark] = useState<boolean | null>(null);
  const [sweeping, setSweeping] = useState(false);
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
    flushSync(() => setSweeping(true));
    html.dataset.sweep = next ? "dark" : "light";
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
        apply();
      }
    } catch {
      apply();
    } finally {
      html.classList.remove("theme-sweeping");
      const back = document.body.scrollTop;
      html.classList.remove("sweep-frame");
      document.body.style.paddingRight = "";
      window.scrollTo(0, back);
      delete html.dataset.sweep;
      setSweeping(false);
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
      <Celestial on={sweeping} />
    </>
  );
}
