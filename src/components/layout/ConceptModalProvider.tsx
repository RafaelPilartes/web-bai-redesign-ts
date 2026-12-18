import { type ReactNode, useCallback, useMemo, useRef, useState } from 'react'
import { ConceptModalContext } from '../../hooks/contexts'
import { useLocale } from '../../hooks/useLocale'
import type { ConceptModalRequest } from '../../types/context.interface'
import { Arrow } from '../ui/Button'

/** Every "real action" (open account, log in, request a card) lands here instead. */
export function ConceptModalProvider({ children }: { children: ReactNode }) {
  const { copy } = useLocale()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [request, setRequest] = useState<ConceptModalRequest | null>(null)

  const open = useCallback((next: ConceptModalRequest) => {
    setRequest(next)
    dialogRef.current?.showModal()
  }, [])
  const close = () => dialogRef.current?.close()
  const value = useMemo(() => ({ open }), [open])

  return (
    <ConceptModalContext.Provider value={value}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="concept-modal-title"
        {...{ closedby: 'any' }}
        className="concept-modal m-auto w-[min(92vw,480px)] rounded-[28px] bg-white p-0 text-abyss shadow-[0_40px_120px_-20px_rgb(0_14_35/0.55)] backdrop:bg-abyss/60 backdrop:backdrop-blur-sm"
      >
        <div className="p-7 sm:p-9">
          <div className="mb-6 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-sky-100 text-sky-ink" aria-hidden="true">
              <svg viewBox="0 0 20 20" width="20" height="20">
                <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M10 9v5M10 6.2v.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
            {request && <span className="rounded-full bg-paper px-3 py-1 text-[13px] text-slate">“{request.action}”</span>}
          </div>
          <h2 id="concept-modal-title" className="text-[26px] leading-tight font-semibold tracking-[-0.02em]">
            {copy.common.modal.title}
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-slate">{copy.common.modal.body}</p>
          <p className="mt-3 text-[16px] leading-relaxed text-slate">{copy.common.modal.next}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={request?.href}
              target="_blank"
              rel="noreferrer noopener"
              className="press inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-navy px-6 text-[15px] font-medium text-white hover:bg-navy-600"
            >
              {copy.common.modal.go} <Arrow />
            </a>
            <button
              type="button"
              autoFocus
              onClick={close}
              className="press min-h-12 cursor-pointer rounded-full px-6 text-[15px] font-medium text-navy ring-1 ring-navy/20 ring-inset hover:ring-navy/50"
            >
              {copy.common.modal.stay}
            </button>
          </div>
        </div>
      </dialog>
    </ConceptModalContext.Provider>
  )
}
