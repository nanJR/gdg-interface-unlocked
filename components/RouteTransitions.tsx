"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

/*
 * Page changes like the iOS app switcher: the current page zooms out into a card,
 * slides away sideways while the next page slides in beside it, then the new card
 * zooms back up to fill the screen. Going right in the nav (Home -> Events -> Team)
 * slides left; going back slides the other way.
 *
 * At the same time the active nav pill shrinks into a dot, travels to the new tab
 * and grows again, changing colour on the way (blue -> red -> green).
 *
 * Built on the View Transitions API around Next's router. Browsers without it, and
 * people who prefer reduced motion, get the normal instant navigation.
 * The transition names only exist while a page change runs (html.nav-transition),
 * so they never interfere with the theme sweep.
 */
type VT = { finished: Promise<void> };
type DocWithVT = Document & { startViewTransition?: (cb: () => Promise<void>) => VT };

const order = (path: string) => (path === "/" ? 0 : path.startsWith("/events/") ? 1.5 : path.startsWith("/events") ? 1 : path.startsWith("/team") ? 2 : 1);
const clean = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

function visiblePill(): HTMLElement | null {
  for (const el of document.querySelectorAll<HTMLElement>("[data-pill]")) if (el.offsetParent !== null) return el;
  return null;
}

export function RouteTransitions() {
  const router = useRouter();
  const pathname = usePathname();
  const waiting = useRef<{ to: string; done: () => void } | null>(null);
  const path = useRef(pathname);
  path.current = pathname;

  // the new page has rendered: let the transition take its "after" snapshot
  useEffect(() => {
    const w = waiting.current;
    if (w && clean(pathname) === w.to) {
      waiting.current = null;
      w.done();
    }
  }, [pathname]);

  useEffect(() => {
    const html = document.documentElement;
    const onClick = (e: MouseEvent) => {
      const doc = document as DocWithVT;
      if (!doc.startViewTransition || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (html.classList.contains("theme-sweeping") || html.classList.contains("nav-transition")) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      const from = clean(path.current);
      const to = clean(url.pathname);
      if (to === from) return; // same page (or a #hash link): let the browser handle it

      e.preventDefault(); // Next's <Link> sees this and stands down; we navigate inside the transition

      // where the nav pill starts and where it will land
      const pill = visiblePill();
      const nav = pill?.closest("[data-nav]");
      const target = nav ? [...nav.querySelectorAll<HTMLAnchorElement>("a[data-href]")].find((l) => to === l.dataset.href || (l.dataset.href !== "/" && to.startsWith(l.dataset.href + "/"))) : null;
      const slot = target?.querySelector<HTMLElement>("[data-pill-slot]");
      const s = html.style;
      if (pill && slot) {
        const p0 = pill.getBoundingClientRect();
        const p1 = slot.getBoundingClientRect();
        s.setProperty("--p0x", `${p0.left}px`);
        s.setProperty("--p0y", `${p0.top}px`);
        s.setProperty("--p0w", `${p0.width}px`);
        s.setProperty("--p1x", `${p1.left}px`);
        s.setProperty("--p1y", `${p1.top}px`);
        s.setProperty("--p1w", `${p1.width}px`);
        s.setProperty("--ph", `${p0.height}px`);
        s.setProperty("--pc0", getComputedStyle(pill).backgroundColor);
        s.setProperty("--pc1", getComputedStyle(target!).getPropertyValue("--a-fill"));
        html.classList.toggle("pill-still", Math.abs(p0.left - p1.left) < 1);
      } else {
        html.classList.add("pill-still");
      }
      html.dataset.navDir = order(to) < order(from) ? "back" : "forward";
      html.classList.add("nav-transition");

      const t = doc.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            const fallback = window.setTimeout(resolve, 2000);
            waiting.current = { to, done: () => (window.clearTimeout(fallback), resolve()) };
            router.push(url.pathname + url.search + url.hash);
          }),
      );
      t.finished.finally(() => {
        html.classList.remove("nav-transition", "pill-still");
        delete html.dataset.navDir;
      });
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
