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
    <header className="sticky top-0 z-40 px-4 pt-3 md:pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border-2 border-line bg-surface/95 py-1.5 pl-3 pr-1.5 shadow-soft backdrop-blur-sm">
        <Link href="/" className="flex min-h-12 items-center gap-3 rounded-full pr-2" aria-label="GDG RVCE, home">
          <GdgMark variant="outlined" className="h-8 md:h-9" alt="" />
          <span className="font-bold leading-tight tracking-tight"><span className="sr-only">GDG on Campus </span>RV College of Engineering</span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-2">
            {links.map(({ href, label, accent }) => {
              const active = isActive(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      `acc-${accent} inline-flex min-h-12 items-center gap-2 rounded-full border-2 px-5 font-semibold transition-colors duration-300`,
                      active ? "border-line bg-[var(--a-fill)] text-[var(--a-on)]" : "border-transparent hover:border-line",
                    )}
                  >
                    <span aria-hidden className="size-2.5 rounded-full bg-[var(--a-solid)]" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

/** Phones: three visible tabs instead of a hamburger (only three pages). */
export function BottomTabs() {
  const isActive = useActive();
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-3">
        {links.map(({ href, label, accent, Icon }) => {
          const active = isActive(href);
          return (
            <li key={href}>
              <Link href={href} aria-current={active ? "page" : undefined} className={`acc-${accent} flex min-h-16 flex-col items-center justify-center gap-1 text-sm font-semibold`}>
                <span className={cx("flex h-8 w-16 items-center justify-center rounded-full border-2 transition-colors duration-300", active ? "border-line bg-[var(--a-fill)] text-[var(--a-on)]" : "border-transparent text-muted")}>
                  <Icon aria-hidden className="size-5" />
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
