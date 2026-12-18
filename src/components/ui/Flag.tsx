import ao from 'flag-icons/flags/4x3/ao.svg'
import ch from 'flag-icons/flags/4x3/ch.svg'
import cn from 'flag-icons/flags/4x3/cn.svg'
import eu from 'flag-icons/flags/4x3/eu.svg'
import gb from 'flag-icons/flags/4x3/gb.svg'
import us from 'flag-icons/flags/4x3/us.svg'
import za from 'flag-icons/flags/4x3/za.svg'

/** Currency code → flag (flag-icons, MIT). */
const FLAGS: Record<string, string> = { USD: us, EUR: eu, GBP: gb, ZAR: za, CNY: cn, CHF: ch, AOA: ao }

/** Round flag for a currency, with a hairline so light flags keep their edge. */
export function Flag({ code, size = 28, className = '' }: { code: string; size?: number; className?: string }) {
  const src = FLAGS[code]
  if (!src) return null
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-full shadow-[inset_0_0_0_1px_rgb(0_14_35/0.12)] ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img src={src} alt="" width={size} height={size} className="size-full object-cover" draggable={false} />
      <span className="absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgb(0_14_35/0.12)]" />
    </span>
  )
}
