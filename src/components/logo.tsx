/**
 * Marine Electrical AI monogram — a stylised window frame enclosing the
 * wordmark, suggesting a clear view into a complex system.
 */
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* window frame */}
      <rect
        x="4"
        y="4"
        width="40"
        height="40"
        rx="6"
        stroke="var(--accent)"
        strokeWidth="2.5"
      />
      {/* mullions */}
      <line x1="24" y1="6" x2="24" y2="42" stroke="var(--border)" strokeWidth="1.5" />
      <line x1="6" y1="24" x2="42" y2="24" stroke="var(--border)" strokeWidth="1.5" />
      {/* stylised M / W stroke */}
      <path
        d="M12 32 L12 18 L18 26 L24 18 L24 32"
        stroke="var(--foreground)"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M28 18 L31 32 L36 22 L41 32 L44 18"
        transform="translate(-4 0) scale(0.85 1) translate(6 0)"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function Wordmark() {
  return (
    <div className="flex items-center gap-2.5">
      <Logo size={28} />
      <div className="leading-tight">
        <div className="text-sm font-semibold tracking-tight text-foreground">
          Marine Electrical AI
        </div>
        <div className="text-[10px] uppercase tracking-[0.18em] text-muted">
          First-pass class. Every time.
        </div>
      </div>
    </div>
  );
}
