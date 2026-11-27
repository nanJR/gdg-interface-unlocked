/* Flat Google-colour shapes (decorative, static), drawn for this project. */
export function FourDots({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={className}>
      <circle cx="12" cy="12" r="9" fill="var(--blue)" />
      <circle cx="36" cy="12" r="9" fill="var(--red)" />
      <circle cx="12" cy="36" r="9" fill="var(--yellow)" />
      <circle cx="36" cy="36" r="9" fill="var(--green)" />
    </svg>
  );
}
export function Asterisk({ className = "", color = "var(--green)" }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={className}>
      <g stroke={color} strokeWidth="8" strokeLinecap="round">
        <path d="M24 6v36M8.4 15l31.2 18M8.4 33l31.2-18" />
      </g>
    </svg>
  );
}
export function Hash({ className = "", color = "var(--red)" }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={className}>
      <g stroke={color} strokeWidth="6" strokeLinecap="round">
        <path d="M18 6l-4 36M34 6l-4 36M8 17h34M6 31h34" />
      </g>
    </svg>
  );
}
export function Arrow({ className = "", color = "var(--yellow)" }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={className}>
      <path d="M8 40L38 10M18 10h20v20" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
