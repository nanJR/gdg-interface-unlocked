"use client";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal, flushSync } from "react-dom";

/*
 * Theme switch with a "sky sweep":
 * - The site always opens in the visitor's system theme (nothing is stored).
 * - Switching to light: a sun rises on the left, arcs across the screen, and the
 *   page turns light behind it from left to right. Switching to dark: a crescent
 *   moon does the same and the page turns dark as it passes.
 * - Built on the View Transitions API: the new theme is revealed with a clip-path
 *   wipe that follows the sun/moon. Browsers without it get the sun/moon pass
 *   with the swap at the halfway point. Reduced motion: instant switch.
 */
const DURATION = 1200;

type DocWithVT = Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };

function Celestial({ kind }: { kind: "sun" | "moon" | null }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(
    <div id="celestial" aria-hidden>
      {kind === "sun" && (
        <svg viewBox="0 0 120 120" className="size-full">
          <g stroke="#F9AB00" strokeWidth="7" strokeLinecap="round">
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i * Math.PI) / 4;
              return <line key={i} x1={60 + Math.cos(a) * 40} y1={60 + Math.sin(a) * 40} x2={60 + Math.cos(a) * 54} y2={60 + Math.sin(a) * 54} />;
            })}
          </g>
          <circle cx="60" cy="60" r="28" fill="#FBBC04" />
          <circle cx="60" cy="60" r="28" fill="none" stroke="#F9AB00" strokeWidth="3" />
        </svg>
      )}
      {kind === "moon" && (
        <svg viewBox="0 0 120 120" className="size-full">
          <path d="M78 20a42 42 0 1 0 22 62A34 34 0 0 1 78 20z" fill="#FDE293" />
          <path d="M24 26l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#FDE293" opacity=".9" />
          <circle cx="104" cy="30" r="3" fill="#FDE293" opacity=".8" />
        </svg>
      )}
    </div>,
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
    html.classList.add("theme-sweeping");
    const doc = document as DocWithVT;
    try {
      if (doc.startViewTransition) {
        const t = doc.startViewTransition(() => flushSync(apply));
        await t.finished;
      } else {
        // fallback: fly the sun/moon across and swap at the halfway point
        const el = document.getElementById("celestial");
        const anim = el?.animate(
          [
            { transform: "translate(-140px, 34vh)" },
            { transform: "translate(calc(50vw - 60px), 6vh)" },
            { transform: "translate(calc(100vw + 20px), 34vh)" },
          ],
          { duration: DURATION, easing: "cubic-bezier(0.45, 0.05, 0.55, 0.95)" },
        );
        setTimeout(apply, DURATION / 2);
        await anim?.finished;
      }
    } catch {
      apply();
    } finally {
      html.classList.remove("theme-sweeping");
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
