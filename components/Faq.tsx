import { ChevronDown } from "lucide-react";

/* FAQ, grouped like a help centre. Native <details> so it works without JavaScript
   and is keyboard and screen-reader friendly out of the box. Sample answers. */
const groups: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Getting involved with GDG on Campus RVCE",
    items: [
      { q: "Who can join?", a: "Any RVCE student, from any branch and any year. You don't need prior coding experience. Curiosity is enough." },
      { q: "How do I become a member?", a: "Join our chapter page on the GDG community platform and you'll get every event invite. Membership is free." },
      { q: "Why should I join?", a: "Hands-on workshops, study jams, hackathons and talks, plus mentors and peers who are building the same things you are." },
      { q: "What is the time commitment?", a: "Whatever you can give. Most members drop into one or two events a month. Vertical projects ask for a few hours a week." },
      { q: "How do I join the core team?", a: "We recruit at the start of each academic year. Applications open on our chapter page and Instagram, followed by a short task and a chat." },
    ],
  },
  {
    title: "About GDG on Campus",
    items: [
      { q: "What is GDG on Campus?", a: "Google Developer Groups on Campus are student-led communities at universities, for students interested in Google developer technologies. Each chapter is run independently by students." },
      { q: "What does GDG on Campus RVCE do?", a: "We run events across eight verticals, from Development and AI/ML to Cybersecurity and Research, and help members build real projects together." },
    ],
  },
  {
    title: "Events and initiatives",
    items: [
      { q: "Can I suggest an event or a topic?", a: "Yes, please do. Talk to any core team member at an event, or message us on Instagram or LinkedIn." },
      { q: "Do I need my own laptop?", a: "For workshops and hackathons, yes. If that's a problem, tell us when you register and we'll pair you up." },
      { q: "Are events free?", a: "Yes. All our events are free for RVCE students." },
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
                    <p className="px-5 pb-5 text-muted">{it.a}</p>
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
