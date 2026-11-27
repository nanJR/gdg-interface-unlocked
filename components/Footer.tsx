import Link from "next/link";
import { GdgMark, RvceLockup } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <GdgMark className="mb-3 h-9" alt="Google Developer Groups logo" />
          <p className="font-bold">GDG on Campus RV College of Engineering</p>
          <p className="mt-1 text-sm text-muted">Bengaluru, India. A student-run developer community, open to every branch and year.</p>
          <p className="mt-5 mb-2 font-mono text-xs font-semibold text-muted">Hosted at</p>
          <RvceLockup className="h-9 opacity-80" />
        </div>
        <nav aria-label="Footer">
          <p className="mb-2 font-mono text-sm font-semibold text-muted">Pages</p>
          <ul className="space-y-1">
            <li><Link className="inline-flex min-h-12 items-center underline-offset-4 hover:underline" href="/">Home</Link></li>
            <li><Link className="inline-flex min-h-12 items-center underline-offset-4 hover:underline" href="/events">Events</Link></li>
            <li><Link className="inline-flex min-h-12 items-center underline-offset-4 hover:underline" href="/team">Team</Link></li>
          </ul>
        </nav>
        <div className="text-sm text-muted">
          <p className="mb-2 font-mono font-semibold">Credits</p>
          <p>Type: Google Sans Flex and Google Sans Code, via Google Fonts (SIL Open Font License).</p>
          <p className="mt-1">Icons: Lucide (ISC License). Shapes and animations drawn for this project.</p>
          <p className="mt-1">GDG logo: Google Developers brand assets. RVCE logo: RV College of Engineering. Both used unaltered.</p>
          <p className="mt-1">All names, events and links are sample content.</p>
        </div>
      </div>
      <p className="border-t-2 border-line-soft px-4 py-4 text-center text-sm text-muted">
        GDG on Campus RVCE is an independent student community. It is not an official Google product, and views here are the community&apos;s own.
      </p>
    </footer>
  );
}
