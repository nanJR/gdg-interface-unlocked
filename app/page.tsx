import Link from "next/link";
import { ArrowRight, Github, Instagram, Linkedin } from "lucide-react";
import { GdgMark } from "@/components/Logo";
import { Faq } from "@/components/Faq";
import { Welcome } from "@/components/Welcome";
import { DinoPeek } from "@/components/Dino";
import { Verticals } from "@/components/Verticals";
import { Stats } from "@/components/Stats";
import { EventDeck } from "@/components/EventDeck";
import { EventCard } from "@/components/EventCard";
import { Card, Tag, Braces, ButtonLink, SectionHeading } from "@/components/ui";
import { FourDots, Asterisk, Hash, Arrow } from "@/components/Shapes";
import { splitEvents, typeAccent, fmtMonthYear, eventTypes, type Accent } from "@/lib/data";

const community: { label: string; note: string; accent: Accent; href: string; icon: React.ReactNode }[] = [
  { label: "GDG Chapter Page", note: "RSVPs", accent: "blue", href: "https://gdg.community.dev/gdg-on-campus-rv-college-of-engineering-bengaluru-india/", icon: <GdgMark className="h-7" alt="" /> },
  { label: "Instagram", note: "Posters and recaps", accent: "red", href: "https://www.instagram.com/gdg_rvce/", icon: <Instagram aria-hidden className="size-8" strokeWidth={1.75} /> },
  { label: "LinkedIn", note: "Announcements", accent: "yellow", href: "https://www.linkedin.com/company/google-developer-groups-rvce/", icon: <Linkedin aria-hidden className="size-8" strokeWidth={1.75} /> },
  { label: "GitHub", note: "Workshop code", accent: "green", href: "https://github.com/DSCRV", icon: <Github aria-hidden className="size-8" strokeWidth={1.75} /> },
];

export default function Home() {
  const { upcoming, past } = splitEvents();
  const recap = past.find((e) => e.recap);

  return (
    <>
      <Welcome />
      <DinoPeek />
      {/* ---------- Hero ---------- */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden px-4 pt-16 md:pt-24">
        <div className="mx-auto grid max-w-6xl items-center gap-4 md:grid-cols-[1.05fr_1fr] md:gap-12">
          <div>
            <ul className="mb-4 flex flex-wrap gap-2 sm:mb-5" aria-label="What we do">
              <li><Tag accent="blue">Learn</Tag></li>
              <li><Tag accent="red">Build</Tag></li>
              <li><Tag accent="yellow">Share</Tag></li>
              <li><Tag accent="green">Repeat</Tag></li>
            </ul>
            <h2 id="hero-title" className="text-[2.2rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              <Braces left="blue" right="green">
                Build things,
                <br /> together.
              </Braces>
            </h2>
            <p className="mt-4 max-w-xl text-muted sm:mt-5 sm:text-lg">
              We&apos;re the student developer community at RV College of Engineering.{" "}
              <span className="hidden sm:inline">
                Hands-on workshops, study jams, talks and hackathons for anyone curious about tech, from every branch and every year.{" "}
              </span>
              No experience needed.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-7">
              <ButtonLink href="/events">
                Browse events <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="/team" variant="secondary">Meet the team</ButtonLink>
            </div>
          </div>
          <EventDeck events={upcoming} />
        </div>
      </section>

      {/* ---------- Colour legend ---------- */}
      <section aria-label="Event types" className="mx-auto mt-14 max-w-6xl px-4">
        <Card accent="blue" className="flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4 pt-6">
          <p className="font-mono text-sm font-semibold text-muted">Every colour means something:</p>
          <ul className="flex flex-wrap gap-2">
            {eventTypes.map((t) => (
              <li key={t}>
                <Link href={`/events?type=${encodeURIComponent(t)}`} className="inline-flex min-h-12 items-center rounded-full">
                  <Tag accent={typeAccent[t]}>{t}</Tag>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      {/* ---------- Upcoming (carousel with neighbours peeking on phones) ---------- */}
      <section aria-labelledby="upcoming-title" className="mx-auto mt-20 max-w-6xl px-4">
        <SectionHeading
          id="upcoming-title"
          eyebrow="// What's On"
          title="Upcoming events"
          accent="red"
          action={
            <Link href="/events" className="inline-flex min-h-12 items-center gap-1 font-semibold underline decoration-2 underline-offset-4">
              All events <ArrowRight aria-hidden className="size-4" />
            </Link>
          }
        />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 pt-1 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {upcoming.map((e) => (
            <li key={e.slug} className="w-[82%] shrink-0 snap-start md:w-auto">
              <EventCard event={e} />
            </li>
          ))}
        </ul>
      </section>

      <Stats />

      <Verticals />

      {/* ---------- Latest recap ---------- */}
      {recap && (
        <section aria-labelledby="recap-title" className="mx-auto mt-20 max-w-6xl px-4">
          <SectionHeading id="recap-title" eyebrow="// Last Time" title="Latest recap" accent="green" />
          <Card as="article" accent={typeAccent[recap.type]} className="grid overflow-hidden md:grid-cols-[1fr_1.2fr]">
            <div
              role="img"
              aria-label={`Illustration for the ${recap.title} recap: flat coloured shapes on a pastel background`}
              className="relative min-h-56 border-b-2 border-line bg-[var(--a-fill)] md:border-b-0 md:border-r-2"
            >
              <FourDots className="absolute left-8 top-10 size-16" />
              <Hash className="absolute bottom-8 left-1/3 size-20" />
              <Arrow className="absolute right-10 top-12 size-16" />
              <Asterisk className="absolute bottom-10 right-12 size-14" color="var(--blue)" />
            </div>
            <div className="p-6 md:p-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Tag accent={typeAccent[recap.type]}>{recap.type}</Tag>
                <span className="font-mono text-sm text-muted">{fmtMonthYear(recap.start)}</span>
              </div>
              <h3 className="mb-3 text-3xl font-bold tracking-tight">
                {recap.title}
              </h3>
              <p className="mb-6 text-lg text-muted">{recap.recap}</p>
              <ButtonLink href={`/events/${recap.slug}`} variant="secondary">
                Read the recap <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
            </div>
          </Card>
        </section>
      )}

      {/* ---------- Journey timeline ---------- */}
      <section aria-labelledby="journey-title" className="mx-auto mt-20 max-w-6xl px-4">
        <SectionHeading id="journey-title" eyebrow="// So Far" title="Our journey" accent="yellow" />
        <ol className="relative ml-3 border-l-2 border-dashed border-line-soft">
          {past.map((e) => (
            <li key={e.slug} className={`acc-${typeAccent[e.type]} relative pb-8 pl-8 last:pb-0`}>
              <span aria-hidden className="absolute -left-[11px] top-1.5 size-5 rounded-full border-2 border-line bg-[var(--a-solid)]" />
              <p className="font-mono text-sm font-medium text-muted">{fmtMonthYear(e.start)}</p>
              <h3 className="text-xl font-bold">
                <Link href={`/events/${e.slug}`} className="rounded underline-offset-4 hover:underline">{e.title}</Link>
              </h3>
              <p className="text-muted">
                <span className="font-semibold text-[var(--a-text)]">{e.type}</span> · {e.summary}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <Faq />

      {/* ---------- Community links ---------- */}
      <section aria-labelledby="community-title" className="mx-auto mt-24 max-w-6xl px-4">
        <div className="mb-8 text-center">
          <p className="mb-1 font-mono text-sm font-medium text-muted">// Say Hi</p>
          <h2 id="community-title" className="text-3xl font-bold tracking-tight md:text-4xl">Find us online</h2>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-6 sm:gap-x-12">
          {community.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${c.label}: ${c.note} (opens in a new tab)`}
                className={`acc-${c.accent} group flex w-24 flex-col items-center gap-2 rounded-2xl text-center`}
              >
                <span className="lift flex size-20 items-center justify-center rounded-full border-2 border-line bg-[var(--a-fill)] text-[var(--a-on)] shadow-soft">
                  {c.icon}
                </span>
                <span className="text-sm font-semibold leading-tight">{c.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
