import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { Accent } from "@/lib/data";

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(" ");
export { cx };

/**
 * The ONE card used across Home (deck + carousel), Events and Team.
 * filled   = pastel fill (deck, detail hero)
 * outlined = page surface with an accent stripe
 */
export function Card({
  accent,
  variant = "outlined",
  interactive = false,
  className,
  children,
  as: Tag = "div",
  ...rest
}: {
  accent: Accent;
  variant?: "filled" | "outlined";
  interactive?: boolean;
  className?: string;
  children: ReactNode;
  as?: "div" | "article" | "li" | "section";
} & Omit<ComponentProps<"div">, "children" | "className">) {
  return (
    <Tag
      {...(rest as object)}
      data-variant={variant}
      className={cx(
        `acc-${accent} group/card relative rounded-[20px] border-2 border-line shadow-soft`,
        variant === "filled" ? "bg-[var(--a-fill)] text-[var(--a-on)] filled" : "bg-surface text-ink",
        interactive && "lift",
        className,
      )}
    >
      {variant === "outlined" && (
        <>
          <span aria-hidden className="absolute inset-x-0 top-0 h-2.5 rounded-t-[18px] bg-[var(--a-solid)]" />
          {/* redraw the outline on top so the colour strip never shows past the rounded corners */}
          <span aria-hidden className="pointer-events-none absolute -inset-[2px] z-[1] rounded-[20px] border-2 border-line" />
        </>
      )}
      {children}
    </Tag>
  );
}

/** Category tag / pill label. Inverts on filled cards so it never disappears. */
export function Tag({ accent, children, onFilled = false, className }: { accent: Accent; children: ReactNode; onFilled?: boolean; className?: string }) {
  return (
    <span
      className={cx(
        `acc-${accent} inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-0.5 text-sm font-semibold`,
        onFilled
          ? "border-[var(--a-on)] bg-[var(--a-on)] text-[var(--a-fill)]"
          : "border-line bg-[var(--a-fill)] text-[var(--a-on)]",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Curly braces: the site's signature element. Decorative, hidden from screen readers. */
export function Braces({ children, left = "blue", right }: { children: ReactNode; left?: Accent; right?: Accent }) {
  return (
    <>
      <span aria-hidden className={`acc-${left} brace mr-[0.18em]`}>{"{"}</span>
      {children}
      <span aria-hidden className={`acc-${right ?? left} brace ml-[0.18em]`}>{"}"}</span>
    </>
  );
}

type BtnVariant = "primary" | "secondary" | "ink";
const btnBase =
  "lift inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 px-5 font-semibold shadow-soft";
const btnVariant: Record<BtnVariant, string> = {
  primary: "border-line bg-primary text-on-primary",
  secondary: "border-line bg-surface text-ink",
  /** for buttons sitting on a pastel-filled card */
  ink: "border-[var(--a-on)] bg-[var(--a-on)] text-[var(--a-fill)]",
};

export function ButtonLink({
  href,
  variant = "primary",
  external = false,
  className,
  children,
  ...rest
}: { href: string; variant?: BtnVariant; external?: boolean; className?: string; children: ReactNode } & Omit<ComponentProps<"a">, "href" | "className" | "children">) {
  const cls = cx(btnBase, btnVariant[variant], className);
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function SectionHeading({ id, eyebrow, title, accent = "blue", action }: { id: string; eyebrow?: string; title: string; accent?: Accent; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <p className="mb-1 font-mono text-sm font-medium text-muted">{eyebrow}</p>}
        <h2 id={id} className="text-3xl font-bold tracking-tight md:text-4xl">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}
