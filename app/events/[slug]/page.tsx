import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, CalendarPlus, Clock, Globe, MapPin } from "lucide-react";
import { Card, Tag, Braces, ButtonLink } from "@/components/ui";
import { EventCard } from "@/components/EventCard";
import { events, getEvent, splitEvents, fmtLongDate, fmtTime, typeAccent } from "@/lib/data";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = getEvent((await params).slug);
  return { title: e?.title ?? "Event", description: e?.summary };
}

/** Builds an .ics file in the page itself: works without any backend. */
function icsHref(e: NonNullable<ReturnType<typeof getEvent>>) {
  const z = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const body = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//GDG on Campus RVCE//Sample//EN", "BEGIN:VEVENT",
    `UID:${e.slug}@sample.gdg-rvce`, `DTSTAMP:${z(e.start)}`, `DTSTART:${z(e.start)}`, `DTEND:${z(e.end)}`,
    `SUMMARY:${e.title}`, `LOCATION:${e.venue}`, `DESCRIPTION:${e.summary}`, "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(body)}`;
}

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("");
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const e = getEvent((await params).slug);
  if (!e) notFound();
  const { upcoming, past } = splitEvents();
  const isPast = past.some((p) => p.slug === e.slug);
  const accent = typeAccent[e.type];
  const more = upcoming.filter((u) => u.slug !== e.slug).slice(0, 3);
  const sameDay = fmtLongDate(e.start) === fmtLongDate(e.end);
  const ModeIcon = e.mode === "Online" ? Globe : MapPin;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 md:pt-10">
      <Link href="/events" className="mb-6 inline-flex min-h-12 items-center gap-2 rounded-full font-semibold underline decoration-2 underline-offset-4">
        <ArrowLeft aria-hidden className="size-4" /> All events
      </Link>

      <Card as="section" accent={accent} variant="filled" aria-labelledby="event-title" className="overflow-hidden p-6 md:p-10">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Tag accent={accent} onFilled>{e.type}</Tag>
          <span className="rounded-full border-2 border-dashed border-[var(--a-on)] px-3 py-0.5 font-mono text-xs font-semibold uppercase tracking-wide">
            {isPast ? "This event has ended" : e.mode}
          </span>
        </div>
        <h1 id="event-title" className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
          <Braces left={accent}>{e.title}</Braces>
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl">{e.summary}</p>

        <dl className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            { Icon: CalendarDays, k: "Date", v: sameDay ? fmtLongDate(e.start) : `${fmtLongDate(e.start)} to ${fmtLongDate(e.end)}` },
            { Icon: Clock, k: "Time", v: `${fmtTime(e.start)} to ${fmtTime(e.end)} IST` },
            { Icon: ModeIcon, k: e.mode === "Online" ? "Where (online)" : "Venue", v: e.venue },
          ].map(({ Icon, k, v }) => (
            <div key={k} className="rounded-2xl border-2 border-[var(--a-on)] p-4">
              <dt className="mb-1 flex items-center gap-2 font-mono text-sm font-semibold"><Icon aria-hidden className="size-4" /> {k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>

        {!isPast && (
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={e.registerUrl} external variant="ink" className="px-7 text-lg">Register now</ButtonLink>
            <a
              href={icsHref(e)}
              download={`${e.slug}.ics`}
              className="lift inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[var(--a-on)] px-5 font-semibold"
            >
              <CalendarPlus aria-hidden className="size-5" /> Add to calendar
            </a>
          </div>
        )}
      </Card>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Card accent={accent} as="section" aria-labelledby="about-h" className="p-6 pt-8">
            <h2 id="about-h" className="mb-3 text-2xl font-bold">{isPast && e.recap ? "Recap" : "What it's about"}</h2>
            <p className="text-lg text-muted">{isPast && e.recap ? e.recap : e.description}</p>
          </Card>
          {e.agenda.length > 0 && (
            <Card accent={accent} as="section" aria-labelledby="agenda-h" className="p-6 pt-8">
              <h2 id="agenda-h" className="mb-4 text-2xl font-bold">Agenda</h2>
              <ol className="space-y-3">
                {e.agenda.map((a, i) => (
                  <li key={i} className="grid grid-cols-[4.5rem_1fr] gap-3">
                    <span className="font-mono font-semibold text-[var(--a-text)]">{a.time}</span>
                    <span>{a.item}</span>
                  </li>
                ))}
              </ol>
            </Card>
          )}
        </div>
        <div className="space-y-6">
          <Card accent={accent} as="section" aria-labelledby="speakers-h" className="p-6 pt-8">
            <h2 id="speakers-h" className="mb-4 text-2xl font-bold">{e.speakers.length > 1 ? "Speakers" : "Speaker"}</h2>
            <ul className="space-y-3">
              {e.speakers.map((s) => (
                <li key={s.name} className="flex items-center gap-3">
                  <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-line bg-[var(--a-fill)] font-bold text-[var(--a-on)]">
                    {initials(s.name)}
                  </span>
                  <span>
                    <span className="block font-bold">{s.name}</span>
                    <span className="block text-sm text-muted">{s.role}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Card>
          {e.bring && !isPast && (
            <Card accent={accent} as="section" aria-labelledby="bring-h" className="p-6 pt-8">
              <h2 id="bring-h" className="mb-3 text-2xl font-bold">Bring along</h2>
              <ul className="list-disc space-y-1 pl-5 marker:text-[var(--a-solid)]">
                {e.bring.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </Card>
          )}
        </div>
      </div>

      {more.length > 0 && (
        <section aria-labelledby="more-h" className="mt-16">
          <h2 id="more-h" className="mb-5 text-3xl font-bold tracking-tight">
            <Braces left="green">More coming up</Braces>
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((m) => <li key={m.slug}><EventCard event={m} /></li>)}
          </ul>
        </section>
      )}
    </div>
  );
}
