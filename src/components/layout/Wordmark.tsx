/** The BAI name set in the project typeface. Deliberately not the official logo file. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-[3px] font-semibold tracking-[-0.04em] ${className}`}>
      BAI
      <span aria-hidden="true" className="inline-block size-[0.22em] translate-y-[-0.05em] rounded-full bg-sky" />
    </span>
  )
}
