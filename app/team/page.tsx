import type { Metadata } from "next";
import { TeamCard } from "@/components/TeamCard";
import { Braces } from "@/components/ui";
import { FourDots, Asterisk } from "@/components/Shapes";
import { team, teamGroups, type Accent } from "@/lib/data";

export const metadata: Metadata = { title: "Team" };

const groupAccent: Record<string, Accent> = { Leads: "blue", Tech: "red", Design: "yellow", Community: "green" };
const groupBlurb: Record<string, string> = {
  Leads: "Keep the lights on and the calendar full.",
  Tech: "Run the workshops and write the starter code.",
  Design: "Posters, slides, stickers and this website.",
  Community: "Venues, outreach and making newcomers feel at home.",
};

export default function TeamPage() {
  let n = 0;
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 md:pt-14">
      {/* retro dialog, borrowed from the chapter's own "Meet the core team" posts */}
      <section aria-labelledby="team-title" className="acc-blue relative mx-auto max-w-3xl">
        <Asterisk className="absolute -right-10 -top-10 hidden size-12 lg:block" color="var(--yellow)" />
        <FourDots className="absolute -left-10 -bottom-8 hidden size-12 lg:block" />
        <div className="overflow-hidden rounded-[20px] border-2 border-line bg-surface shadow-lift">
          <div className="flex items-center justify-between border-b-2 border-line bg-[var(--a-fill)] px-4 py-2 text-[var(--a-on)]">
            <span className="font-mono text-sm font-semibold">core_team.exe</span>
            <span aria-hidden className="flex gap-1.5">
              <span className="size-3 rounded-full border-2 border-line bg-g-yellow" />
              <span className="size-3 rounded-full border-2 border-line bg-g-green" />
              <span className="size-3 rounded-full border-2 border-line bg-g-red" />
            </span>
          </div>
          <div className="px-6 py-8 text-center md:px-12 md:py-12">
            <h1 id="team-title" className="text-4xl font-extrabold uppercase tracking-tight md:text-6xl">
              <Braces left="blue" right="red">Meet the core team</Braces>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
              Students who give up their Saturdays so you can learn something new. Say hi at any event.
            </p>
            <a
              href="#team-grid"
              className="lift mt-6 inline-flex min-h-12 min-w-28 items-center justify-center rounded-full border-2 border-line bg-primary px-6 font-bold text-on-primary shadow-soft"
            >
              Ok
            </a>
          </div>
        </div>
      </section>

      <div id="team-grid" className="scroll-mt-28">
        {teamGroups.map((g) => (
          <section key={g} aria-labelledby={`g-${g}`} className="mt-16">
            <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 id={`g-${g}`} className="text-3xl font-bold tracking-tight">
                <Braces left={groupAccent[g]}>{g}</Braces>
              </h2>
              <p className="text-muted">{groupBlurb[g]}</p>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {team.filter((m) => m.team === g).map((m) => (
                <li key={m.name}><TeamCard m={m} i={n++} /></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
