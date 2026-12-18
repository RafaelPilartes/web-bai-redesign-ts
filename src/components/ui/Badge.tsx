import type { ReactNode } from 'react'

/** Marks anything made up for the concept (example data, example rates). */
export function ExampleBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-abyss uppercase">
      <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
        <path d="M6 1 11 10H1Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M6 4.6v2.4M6 8.4v.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      {children}
    </span>
  )
}

export function Eyebrow({ children, tone = 'light' }: { children: ReactNode; tone?: 'light' | 'dark' }) {
  return (
    <p className={`mb-5 flex items-center gap-3 text-[13px] font-medium tracking-[0.08em] uppercase ${tone === 'dark' ? 'text-sky' : 'text-sky-ink'}`}>
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  )
}
