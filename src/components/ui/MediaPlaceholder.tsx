interface MediaPlaceholderProps {
  label: string
  className?: string
}

/** Clearly marked media slot — never presented as final imagery. */
export function MediaPlaceholder({ label, className = '' }: MediaPlaceholderProps) {
  return (
    <div
      className={`grain relative overflow-hidden rounded-3xl border border-line-soft bg-coal ${className}`}
      role="img"
      aria-label={label}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(255,138,0,0.14),transparent_60%)]"
      />
      <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-40" />

      <div className="relative flex h-full min-h-56 flex-col items-center justify-center gap-3 p-8 text-center">
        <span
          aria-hidden="true"
          className="grid size-12 place-items-center rounded-full border border-line-soft bg-void/40 text-amber"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5"
          >
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <circle cx="8.5" cy="10" r="1.6" />
            <path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5" />
          </svg>
        </span>
        <p className="max-w-xs text-[11px] leading-relaxed text-smoke">{label}</p>
        <span className="eyebrow text-[8px] text-ash">PLACEHOLDER</span>
      </div>
    </div>
  )
}
