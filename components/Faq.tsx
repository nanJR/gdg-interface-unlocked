import { ChevronDown } from "lucide-react";

/* FAQ, grouped like a help centre. Native <details> so it works without JavaScript
   and is keyboard and screen-reader friendly out of the box.
   Answers adapted from the chapter's own recruitment FAQ (general questions only). */
type Item = { q: string; a: string[]; list?: string[] };
const groups: { title: string; items: Item[] }[] = [
  {
    title: "About GDG on Campus RVCE",
    items: [
      {
        q: "What makes GDG different from other tech clubs?",
        a: ["We're part of Google Developer Groups on Campus, a worldwide network of student developer communities, so the doors open well beyond RVCE."],
        list: [
          "Stand out on your CV: take part in programme initiatives, earn certifications and badges, and build your profile as a developer.",
          "Go beyond campus: connect with developers from other GDG communities, collaborate with them, and work towards becoming a Campus Organizer.",
          "Enjoy the perks: goodies and programmes that are only offered through GDG.",
          "Grow with the community: learn from fellow developers, share what you know, and explore, experiment and build.",
        ],
      },
      {
        q: "What's in it for me if I join GDG?",
        a: [
          "Access to programme initiatives, a network of GDG communities beyond RVCE, a path towards becoming a Campus Organizer, and certifications and badges that add real value to your CV.",
          "You also get to pitch ideas, take ownership of initiatives and help shape the community itself. And yes, there are goodies to look forward to. You're not just joining another college club, you're joining a worldwide network.",
        ],
      },
    ],
  },
  {
    title: "Joining the core team",
    items: [
      {
        q: "What are you looking for in the application?",
        a: [
          "Two things: enthusiasm and ingenuity. Technical skills can always be learnt, but the drive to learn, explore and create comes from within.",
          "For the video, show us something you've built, made or worked on. A CS project is preferred, but a STEM project, content you've created, or a problem you've solved works just as well. Demos, slides and AI tools are all fine, but the video should show your own effort and personality. No fancy editing needed.",
        ],
      },
      {
        q: "Is a resume and LinkedIn mandatory?",
        a: ["Not for first years, though you're welcome to add them. For second years, a resume, LinkedIn profile and GitHub account are all required."],
      },
      {
        q: "What is the recruitment process like?",
        a: ["Two rounds, tailored to your level, so no heavy preparation is needed."],
        list: [
          "Round 1, application form: we read your answers to understand your interests and experience. Write them yourself rather than with AI. There's no perfect answer, so just be yourself.",
          "Round 2, in-person interview: a friendly chat about your interests, motivation, teamwork and the work you shared. Expect some general aptitude and basic CS questions if you're from a relevant branch, but no difficult DSA.",
        ],
      },
      {
        q: "I can't open the application form. What do I do?",
        a: ["Open it with your RVCE email ID, because responses are restricted to RVCE accounts. Only one response per person is allowed, and late responses aren't accepted."],
      },
    ],
  },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="mx-auto mt-24 max-w-6xl px-4">
      <div className="grid gap-8 md:grid-cols-[1fr_1.9fr] md:gap-12">
        <h2 id="faq-title" className="text-4xl font-bold leading-[1.05] tracking-tight md:sticky md:top-28 md:self-start md:text-6xl">
          Frequently asked questions
        </h2>
        <div className="space-y-8">
          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="mb-3 text-xl font-semibold">{g.title}</h3>
              <div className="overflow-hidden rounded-[20px] border-2 border-line bg-surface shadow-soft">
                {g.items.map((it) => (
                  <details key={it.q} className="faq group border-b-2 border-line-soft last:border-b-0">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-medium">
                      <span>{it.q}</span>
                      <ChevronDown aria-hidden className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-180" />
                    </summary>
                    <div className="space-y-3 px-5 pb-5 text-muted">
                      {it.a.map((t) => <p key={t}>{t}</p>)}
                      {it.list && (
                        <ul className="list-disc space-y-2 pl-5 marker:text-[var(--blue)]">
                          {it.list.map((t) => <li key={t}>{t}</li>)}
                        </ul>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
