import type { Metadata } from "next";
import { EventsBrowser } from "@/components/EventsBrowser";
import { Braces } from "@/components/ui";
import { splitEvents } from "@/lib/data";

export const metadata: Metadata = { title: "Events" };

export default function EventsPage() {
  const { upcoming, past } = splitEvents();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 md:pt-14">
      <p className="mb-2 font-mono text-sm font-medium text-muted">// workshops, talks, study jams, hackathons</p>
      <h1 className="mb-3 text-5xl font-extrabold tracking-tight md:text-6xl">
        <Braces left="red" right="yellow">Events</Braces>
      </h1>
      <p className="mb-8 max-w-2xl text-lg text-muted">Free and open to every RVCE student. Pick a colour, find a topic, show up with a laptop.</p>
      <EventsBrowser upcoming={upcoming} past={past} />
    </div>
  );
}
