import type { IconName } from '../../types/icon.type'

const PATHS: Record<IconName, string> = {
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z',
  arrow: 'M7 17 17 7M9 7h8v8',
  pay: 'M3 6h18v12H3zM3 10h18M7 15h3',
  cash: 'M4 7h16v10H4zM12 12m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z',
  phone: 'M8 3h8v18H8zM11 18h2',
  bank: 'M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18',
  school: 'm2 9 10-5 10 5-10 5-10-5ZM6 11v5c3 2.5 9 2.5 12 0v-5',
  drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z',
  tv: 'M3 6h18v12H3zM8 21h8',
}

export function Icon({ name, size = 18, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <path d={PATHS[name]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
