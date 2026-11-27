/* eslint-disable @next/next/no-img-element */
/**
 * Official GDG mark, used exactly as supplied (no recolouring, no redrawing).
 * Light theme shows the standard colour mark (or the outlined one in the header),
 * dark theme shows the version made for dark backgrounds.
 */
export function GdgMark({
  className = "",
  variant = "colour",
  alt = "Google Developer Groups logo",
}: {
  className?: string;
  variant?: "colour" | "outlined";
  alt?: string;
}) {
  const light = variant === "outlined" ? "/brand/gdg-mark-outlined.png" : "/brand/gdg-mark.png";
  return (
    <span className={`inline-flex shrink-0 ${className}`}>
      <img src={light} alt={alt} className="h-full w-auto dark:hidden" />
      <img src="/brand/gdg-mark-dark.png" alt={alt} className="hidden h-full w-auto dark:block" />
    </span>
  );
}

/** Host college lockup. Footer only, small (rules: no other logos in the main UI). */
export function RvceLockup({ className = "" }: { className?: string }) {
  return (
    <img
      src="/brand/rvce-lockup.png"
      alt="RV College of Engineering"
      className={`h-10 w-auto dark:invert ${className}`}
    />
  );
}
