import { ArrowUpRight } from "lucide-react";
import { Card } from "./ui";
import type { Member } from "@/lib/data";

const shapes = ["rounded-full", "rounded-[14px]", "rounded-[50%_50%_14px_50%]"];

export function TeamCard({ m, i }: { m: Member; i: number }) {
  const initials = m.name.split(" ").map((p) => p[0]).slice(0, 2).join("");
  const id = `m-${m.name.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <Card as="article" accent={m.accent} interactive aria-labelledby={id} className="flex h-full flex-col p-5 pt-7">
      <div className="mb-4 flex items-center gap-4">
        {/* sample-content avatar: initials on a flat Google-colour shape */}
        <span
          aria-hidden
          className={`flex size-20 shrink-0 items-center justify-center border-2 border-line bg-[var(--a-fill)] text-2xl font-extrabold text-[var(--a-on)] transition-[border-radius] duration-300 group-hover/card:rounded-[24px] ${shapes[i % shapes.length]}`}
        >
          {initials}
        </span>
        <div className="min-w-0">
          <h3 id={id} className="text-xl font-bold leading-tight">{m.name}</h3>
          {/* coloured name tag, like the chapter's posters */}
          <p className="mt-1.5 inline-block rounded-full border-2 border-line bg-[var(--a-fill)] px-3 py-0.5 text-sm font-bold text-[var(--a-on)]">
            {m.role}
          </p>
        </div>
      </div>
      <p className="mb-5 text-muted">{m.bio}</p>
      <ul className="mt-auto flex flex-wrap gap-2">
        {m.links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${m.name} on ${l.label} (opens in a new tab)`}
              className="inline-flex min-h-12 items-center gap-1 rounded-full border-2 border-line-soft px-4 font-semibold hover:border-line"
            >
              {l.label} <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </li>
        ))}
      </ul>
    </Card>
  );
}
