"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, CalendarDays, Users } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { GdgMark } from "./Logo";
import { cx } from "./ui";

const links = [
  { href: "/", label: "Home", accent: "blue", Icon: House },
  { href: "/events", label: "Events", accent: "red", Icon: CalendarDays },
  { href: "/team", label: "Team", accent: "green", Icon: Users },
] as const;

function useActive() {
  const path = usePathname() || "/";
  return (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
}


export function SiteHeader() {
  const isActive = useActive();
  return (
    <header className="vt-header sticky top-0 z-40 border-b-2 border-line bg-surface/95 backdrop-blur-sm">
      <div className="grid h-16 grid-cols-[1fr_auto] items-center gap-3 px-4 md:h-[72px] md:grid-cols-[1fr_auto_1fr] md:px-8">
        <Link href="/" className="flex min-h-12 min-w-0 items-center gap-2.5 rounded-full pr-2" aria-label="GDG on Campus RV College of Engineering, home">
          <GdgMark variant="outlined" className="h-8 md:h-9" alt="" />
          <span aria-hidden className="text-xl font-medium text-g-gray md:text-2xl">@</span>
          <span className="truncate text-base font-medium leading-tight text-g-gray md:text-lg">GDG on Campus @ RV College of Engineering</span>
        </Link>
        <nav aria-label="Main" className="hidden md:block" data-nav>
          <ul className="flex items-center gap-1">
            {links.map(({ href, label, accent }, i) => {
              const active = isActive(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    data-href={href}
                    aria-current={active ? "page" : undefined}
                    className={`acc-${accent} group relative inline-flex min-h-12 items-center rounded-full px-6 font-semibold ${active ? "text-[var(--a-on)]" : ""}`}
                  >
                    {/* the pill: only the active one is drawn; the others mark where it can travel to */}
                    <span
                      aria-hidden
                      data-pill-slot
                      data-pill={active ? "" : undefined}
                      className={cx(
                        "absolute inset-0 rounded-full border-2 transition-colors duration-300",
                        active ? "vt-pill border-line bg-[var(--a-fill)]" : "border-transparent group-hover:border-line",
                      )}
                    />
                    <span className={`vt-label-${i} relative`}>{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex justify-end">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

/** Phones: three visible tabs instead of a hamburger (only three pages). */
export function BottomTabs() {
  const isActive = useActive();
  return (
    <nav aria-label="Main" data-nav className="vt-tabs fixed inset-x-0 bottom-0 z-40 border-t-2 border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-3">
        {links.map(({ href, label, accent, Icon }, i) => {
          const active = isActive(href);
          return (
            <li key={href}>
              <Link href={href} data-href={href} aria-current={active ? "page" : undefined} className={`acc-${accent} flex min-h-16 flex-col items-center justify-center gap-1 text-sm font-semibold`}>
                <span className="relative flex h-8 w-16 items-center justify-center">
                  <span
                    aria-hidden
                    data-pill-slot
                    data-pill={active ? "" : undefined}
                    className={cx("absolute inset-0 rounded-full border-2 transition-colors duration-300", active ? "vt-tpill border-line bg-[var(--a-fill)]" : "border-transparent")}
                  />
                  <Icon aria-hidden className={cx(`vt-ticon-${i} relative size-5`, active ? "text-[var(--a-on)]" : "text-muted")} />
                </span>
                <span className={active ? "text-ink" : "text-muted"}>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
