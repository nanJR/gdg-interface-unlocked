import { GdgMark, RvceLockup } from "./Logo";

/* Footer: chapter lockup on the left (format from the GDG on Campus brand guide:
   mark + "Google Developer Group" + chapter name in blue), host college on the right.
   Credits live in the README. */
export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <GdgMark className="h-9 md:h-11" alt="Google Developer Groups logo" />
            <p className="leading-tight">
              <span className="block text-xl font-medium md:text-2xl">Google Developer Group</span>
              <span className="block text-base text-[var(--blue-text)] md:text-lg">On Campus · RV College of Engineering</span>
            </p>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted">
            A student-run developer community in Bengaluru, open to every branch and every year.
          </p>
          <p className="mt-3 font-mono text-sm text-muted">GDG on Campus RVCE © 2026</p>
        </div>
        <div className="md:text-right">
          <p className="mb-2 font-mono text-sm font-semibold text-muted">Hosted at</p>
          <RvceLockup className="h-14 md:ml-auto md:h-16" />
        </div>
      </div>
      <p className="border-t-2 border-line-soft px-4 py-4 text-center text-xs text-muted">
        An independent student community. Not an official Google product. All names, events and links on this site are sample content.
      </p>
    </footer>
  );
}
