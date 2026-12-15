/** Brand mark: a single sine period with a measurement dot. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <rect width="64" height="64" rx="16" className="fill-panel-2" />
      <path d="M10 34 C16 14, 22 14, 28 34 S40 54, 46 34" fill="none" className="stroke-volt" strokeWidth="5" strokeLinecap="round" />
      <circle cx="52" cy="22" r="4" className="fill-volt" />
    </svg>
  );
}
