import Link from "next/link";

/** Typographic SANTPOL wordmark with optional descriptor. */
export function Wordmark({
  descriptor = true,
  className = "",
  size = "md",
}: {
  descriptor?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = { sm: "text-[1.05rem]", md: "text-[1.3rem]", lg: "text-[2.2rem]" };
  return (
    <Link href="/" aria-label="SANTPOL — home" className={`group inline-flex flex-col items-start leading-none ${className}`}>
      <span
        className={`font-display font-medium ${sizes[size]}`}
        style={{ letterSpacing: "var(--sp-tracking-wordmark)", marginRight: "calc(var(--sp-tracking-wordmark) * -1)" }}
      >
        SANTPOL
      </span>
      {descriptor && (
        <span className="mt-1.5 text-[0.52rem] font-semibold uppercase tracking-[0.42em] opacity-70">Private Real Estate</span>
      )}
    </Link>
  );
}

/** Minimal SP monogram — two letters sharing a single hairline frame. */
export function Monogram({ className = "", size = 44 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" className={className} aria-hidden="true">
      <rect x="0.5" y="0.5" width="43" height="43" fill="none" stroke="currentColor" strokeWidth="0.75" />
      <text
        x="22"
        y="28.5"
        textAnchor="middle"
        fontFamily="var(--sp-font-display)"
        fontSize="17"
        letterSpacing="1.5"
        fill="currentColor"
      >
        SP
      </text>
    </svg>
  );
}
