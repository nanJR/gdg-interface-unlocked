import { ArrowUpRight } from "lucide-react";
import { Card } from "./ui";
import type { Member } from "@/lib/data";

/* eslint-disable @next/next/no-img-element */
export function TeamCard({ m }: { m: Member; i?: number }) {
  const initials = m.name.split(" ").map((p) => p[0]).slice(0, 2).join("");
  const id = `m-${m.name.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <Card as="article" accent={m.accent} interactive aria-labelledby={id} className="flex h-full flex-col p-5 pt-7">
      <div className="mb-4 flex items-center gap-4">
        {/* sample-content avatar: initials inside the official GDG on Campus photo frame (brand guide template) */}
        <span aria-hidden className="relative size-20 shrink-0 min-[360px]:size-24 sm:size-28 overflow-hidden rounded-xl border-2 border-line">
          <span className="absolute inset-[8%] flex items-center justify-center bg-surface pl-[6%] pt-[6%] text-2xl font-bold sm:text-4xl text-[var(--a-text)]">
            {initials}
          </span>
          <img src={`/brand/frame-${m.accent}.png`} alt="" className="absolute inset-0 size-full" />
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
