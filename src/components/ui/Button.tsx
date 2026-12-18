import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { useConceptModal } from '../../hooks/useConceptModal'

type Variant = 'primary' | 'light' | 'ghost' | 'ghostDark'

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-sky text-abyss hover:bg-[#33b4e6]',
  light: 'bg-white text-navy hover:bg-sky-100',
  ghost: 'text-white ring-1 ring-inset ring-white/30 hover:ring-white/70',
  ghostDark: 'text-navy ring-1 ring-inset ring-navy/25 hover:ring-navy/60',
}

const BASE =
  'press inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap'

interface CommonProps {
  children: ReactNode
  variant?: Variant
  className?: string
}

/** Internal navigation, with a page transition when the browser supports it. */
export function ButtonLink({ to, children, variant = 'primary', className = '' }: CommonProps & { to: string }) {
  return (
    <Link to={to} viewTransition className={`${BASE} ${VARIANTS[variant]} ${className}`}>
      {children}
    </Link>
  )
}

/**
 * A button that on the real site would start an action (open account, log in, request).
 * Here it opens the concept modal, which points to the official page.
 */
export function ConceptAction({
  action,
  href,
  children,
  variant = 'primary',
  className = '',
}: CommonProps & { action: string; href: string }) {
  const { open } = useConceptModal()
  return (
    <button
      type="button"
      onClick={() => open({ action, href })}
      className={`${BASE} ${VARIANTS[variant]} cursor-pointer ${className}`}
      aria-haspopup="dialog"
    >
      {children}
    </button>
  )
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" className={className}>
      <path d="M3 8h9m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
