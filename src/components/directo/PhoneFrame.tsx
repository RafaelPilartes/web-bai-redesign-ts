import type { ReactNode } from 'react'

/** Generic phone drawn in CSS. Not a specific device. */
export function PhoneFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative aspect-[9/19] shrink-0 rounded-[48px] bg-[#0b1220] p-[10px] shadow-[0_60px_120px_-40px_rgb(0_14_35/0.75),inset_0_0_0_1.5px_rgb(255_255_255/0.12)] ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[38px] bg-paper">
        <div className="absolute top-2.5 left-1/2 z-20 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-[#0b1220]" aria-hidden="true" />
        {children}
      </div>
    </div>
  )
}
