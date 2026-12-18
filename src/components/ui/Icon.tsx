import type { IconName } from '../../types/icon.type'

/** One outline set on a 24 grid, 1.7 stroke, round caps: used everywhere so icons match. */
const PATHS: Record<IconName, string> = {
  bolt: 'M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z',
  arrow: 'M7 17 17 7M9 7h8v8',
  pay: 'M3.5 6.5h17v11h-17zM3.5 10h17M7 14.5h4',
  cash: 'M3.5 7h17v10h-17zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM6.5 10v4M17.5 10v4',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z',
  phone: 'M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5ZM11 18.5h2',
  bank: 'M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18',
  school: 'm2.5 9 9.5-4.5L21.5 9 12 13.5 2.5 9ZM6.5 11v4.5c3 2.3 8 2.3 11 0V11M21.5 9v5',
  drop: 'M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z',
  tv: 'M3.5 6h17v11h-17zM8.5 20.5h7M9 3l3 3 3-3',
  bell: 'M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 2h-15l1.5-2ZM10 20.5a2 2 0 0 0 4 0',
  eyeOff: 'M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 8.5 4.5 9.5 6-.5.8-1.5 2.1-2.9 3.3M6.6 7.6C4.6 9 3.2 10.9 2.5 12c1 1.5 4.5 6 9.5 6 1.6 0 3-.4 4.3-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2',
  back: 'M15 5l-7 7 7 7',
  chevron: 'M9 5l7 7-7 7',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 20 20',
  card: 'M3.5 6h17v12h-17zM3.5 10h17M7 14.5h3',
  home: 'M4 10.5 12 4l8 6.5V20h-5v-5.5H9V20H4z',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  incoming: 'M17 7 7 17M15 17H7V9',
  share: 'M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v6.5h14V13',
  backspace: 'M8.5 5.5h11v13h-11L3 12l5.5-6.5ZM12 9.5l5 5M17 9.5l-5 5',
  shield: 'M12 3 5 6v5.5c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5V6l-7-3Z',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2V3ZM9 8h6M9 12h6M9 16h3',
}

export function Icon({ name, size = 18, className = '', strokeWidth = 1.7 }: { name: IconName; size?: number; className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d={PATHS[name]} fill="none" stroke="currentColor" strokeWidth={name === 'more' ? 3 : strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
