import { ChevronDown } from "lucide-react";

/* FAQ, grouped like a help centre. Native <details> so it works without JavaScript
   and is keyboard and screen-reader friendly out of the box.
   The first group is adapted from the chapter's own FAQ; the rest are general club questions. */
type Item = { q: string; a: string[]; list?: string[] };
const groups: { title: string; items: Item[] }[] = [
  {
    title: "About GDG on Campus RVCE",
    items: [
      {
        q: "What is GDG on Campus?",
        a: ["Google Developer Groups on Campus are student-led communities at universities, for students interested in Google developer technologies. Each chapter is run independently by students."],
      },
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
    title: "Getting involved with GDG on Campus RVCE",
    items: [
      { q: "Who can join?", a: ["Any RVCE student, from any branch and any year. You don't need prior coding experience. Curiosity is enough."] },
      { q: "How do I become a member?", a: ["Join our chapter page on the GDG community platform and you'll get every event invite. Membership is free."] },
      { q: "What is the time commitment?", a: ["Whatever you can give. Most members drop into one or two events a month. Vertical projects ask for a few hours a week."] },
      { q: "How do I join the core team?", a: ["We recruit at the start of each academic year. Applications open on our chapter page and Instagram, followed by an interview."] },
    ],
  },
  {
    title: "Events and initiatives",
    items: [
      { q: "Can I suggest an event or a topic?", a: ["Yes, please do. Talk to any core team member at an event, or message us on Instagram or LinkedIn."] },
      { q: "Do I need my own laptop?", a: ["For workshops and hackathons, yes. If that's a problem, tell us when you register and we'll pair you up."] },
      { q: "Are events free?", a: ["Yes. All our events are free for RVCE students."] },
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
