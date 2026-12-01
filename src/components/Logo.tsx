import Link from "next/link";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="UDSAV Techsoft home">
      <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" aria-hidden="true">
        <rect width="48" height="48" rx="6" fill={inverted ? "#1c3d5c" : "#102A43"} />
        <path d="M12 10v17c0 6.6 5.4 12 12 12" fill="none" stroke="#fff" strokeWidth="7" />
        <path d="M24 39c6.6 0 12-5.4 12-12V18" fill="none" stroke="#2BC4BF" strokeWidth="7" />
        <rect x="32.5" y="8" width="7" height="6" fill="#2BC4BF" />
      </svg>
      <span className="font-display leading-none">
        <span className={`block text-[1.35rem] font-semibold tracking-wide ${inverted ? "text-white" : "text-navy"}`}>
          UDSAV
        </span>
        <span className={`mt-1 block text-[0.56rem] font-medium tracking-[0.42em] ${inverted ? "text-teal-light" : "text-teal-ink"}`}>
          TECHSOFT
        </span>
      </span>
    </Link>
  );
}
