import Link from "next/link";
import { CalendarDays, Clock, MapPin, Globe, ArrowRight } from "lucide-react";
import { Card, Tag, ButtonLink, cx } from "./ui";
import { Countdown } from "./Countdown";
import { fmtDay, fmtTime, fmtMonthYear, typeAccent, type GdgEvent } from "@/lib/data";

export function EventCard({
  event,
  variant = "outlined",
  label,
  past = false,
  headingLevel = 3,
  className,
  interactive = true,
  countdown = false,
}: {
  event: GdgEvent;
  variant?: "filled" | "outlined";
  label?: string;
  past?: boolean;
  headingLevel?: 2 | 3;
  className?: string;
  interactive?: boolean;
  /** show a "Starts in" countdown (used on the hero deck's next-up card) */
  countdown?: boolean;
}) {
  const accent = typeAccent[event.type];
  const H = `h${headingLevel}` as "h2" | "h3";
  const filled = variant === "filled";
  const ModeIcon = event.mode === "Online" ? Globe : MapPin;
  const titleId = `ev-${event.slug}-${variant}`;

  return (
    <Card as="article" accent={accent} variant={variant} interactive={interactive} aria-labelledby={titleId} className={cx("flex h-full flex-col p-5 pt-6", className)}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Tag accent={accent} onFilled={filled}>{event.type}</Tag>
        {label && (
          <span className={cx("rounded-full border-2 border-dashed px-3 py-0.5 font-mono text-xs font-semibold uppercase tracking-wide", filled ? "border-[var(--a-on)]" : "border-line-soft text-muted")}>
            {label}
          </span>
        )}
      </div>

      <H id={titleId} className="mb-2 text-2xl font-bold leading-tight tracking-tight">
        <Link href={`/events/${event.slug}`} className="rounded-md hover:underline decoration-2 underline-offset-4">
          {event.title}
        </Link>
      </H>

      <p className={cx("mb-4", filled ? "" : "text-muted")}>{event.summary}</p>

      <ul className={cx("mb-5 space-y-1.5 text-[0.95rem] font-medium", filled ? "" : "text-ink")}>
        <li className="flex items-center gap-2">
          <CalendarDays aria-hidden className="size-[18px] shrink-0" />
          <span>{past ? fmtMonthYear(event.start) : fmtDay(event.start)}</span>
        </li>
        {!past && (
          <li className="flex items-center gap-2">
            <Clock aria-hidden className="size-[18px] shrink-0" />
            <span>
              {fmtTime(event.start)} IST
            </span>
          </li>
        )}
        <li className="flex items-center gap-2">
          <ModeIcon aria-hidden className="size-[18px] shrink-0" />
          <span>{event.mode === "Online" ? "Online" : event.venue}</span>
        </li>
        {countdown && !past && <Countdown start={event.start} onFilled={filled} />}
      </ul>

      <div className="mt-auto flex flex-wrap gap-2">
        {past ? (
          <ButtonLink href={`/events/${event.slug}`} variant={filled ? "ink" : "secondary"} aria-label={`Recap of ${event.title}`}>
            Recap <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        ) : (
          <>
            <ButtonLink href={event.registerUrl} external variant={filled ? "ink" : "primary"} aria-label={`Register for ${event.title}`}>
              Register
            </ButtonLink>
            <ButtonLink href={`/events/${event.slug}`} variant="secondary" aria-label={`Details for ${event.title}`} className={filled ? "bg-transparent! text-[var(--a-on)]! border-[var(--a-on)]! shadow-none!" : ""}>
              Details
            </ButtonLink>
          </>
        )}
      </div>
    </Card>
  );
}
