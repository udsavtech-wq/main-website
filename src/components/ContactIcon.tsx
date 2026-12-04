const paths = {
  email: "M3 5h18v14H3z M3 6l9 7 9-7",
  phone: "M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z",
};

/** The label is read by screen readers, so the symbol is not the only clue. */
export function ContactIcon({ type, label }: { type: keyof typeof paths; label: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={label} className="size-4 shrink-0">
      <path d={paths[type]} />
    </svg>
  );
}
