import type { Metadata } from "next";
import { TeamCard } from "@/components/TeamCard";
import { TeamScroller } from "@/components/TeamScroller";
import { Braces } from "@/components/ui";
import { TypeTitle } from "@/components/TypeTitle";
import { FourDots, Asterisk } from "@/components/Shapes";
import { team, teamGroups } from "@/lib/data";

export const metadata: Metadata = { title: "Team" };

export default function TeamPage() {
  let n = 0;
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 md:pt-14">
      {/* retro dialog, borrowed from the chapter's own "Meet the core team" posts */}
      <section aria-labelledby="team-title" className="acc-blue relative mx-auto max-w-5xl">
        <Asterisk className="absolute -right-10 -top-10 hidden size-12 xl:block" color="var(--yellow)" />
        <FourDots className="absolute -left-10 -bottom-8 hidden size-12 xl:block" />
        <div className="overflow-hidden rounded-[20px] border-2 border-line bg-surface shadow-lift">
          <div className="flex items-center justify-between border-b-2 border-line bg-[var(--a-fill)] px-4 py-2 text-[var(--a-on)]">
            <span className="font-mono text-sm font-semibold">core_team.md</span>
            <span aria-hidden className="flex gap-1.5">
              <span className="size-3 rounded-full border-2 border-line bg-g-yellow" />
              <span className="size-3 rounded-full border-2 border-line bg-g-green" />
              <span className="size-3 rounded-full border-2 border-line bg-g-red" />
            </span>
          </div>
          <div className="px-3 py-8 text-center sm:px-6 md:px-10 md:py-12">
            <h1 id="team-title" className="text-[min(5.4vw,3.75rem)] font-extrabold whitespace-nowrap uppercase tracking-tight">
              <Braces left="blue" right="red"><TypeTitle text="Meet the core team" /></Braces>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
              Students who give up their Saturdays so you can learn something new. Say Hi at any event.
            </p>
          </div>
        </div>
      </section>

      <div id="team-grid" className="scroll-mt-28">
        {teamGroups.map(({ name, blurb }, gi) => {
          const people = team.filter((m) => m.team === name);
          // three across for groups of three, two across otherwise, so every row is full
          const cols = people.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2 lg:max-w-4xl";
          const header = (
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 id={`g-${gi}`} className="text-3xl font-bold tracking-tight">
                {name}
              </h2>
              <p className="text-muted">{blurb}</p>
            </div>
          );
          // the development and open source leads sit in a row that scrolls sideways
          if (name === "Development & Open Source") {
            return (
              <section key={name} aria-labelledby={`g-${gi}`} className="mt-16">
                <TeamScroller people={people} label={name} header={header} />
              </section>
            );
          }
          return (
            <section key={name} aria-labelledby={`g-${gi}`} className="mt-16">
              <div className="mb-5">{header}</div>
              <ul className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
                {people.map((m) => (
                  <li key={m.name}><TeamCard m={m} i={n++} /></li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
