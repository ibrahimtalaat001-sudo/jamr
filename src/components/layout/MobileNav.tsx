import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { useLanguage } from '@/i18n/useLanguage'
import { NAV_ITEMS } from '@/config/navigation'
import { ArrowIcon, CloseIcon } from '@/components/ui/icons'
import { Brand } from '@/components/ui/Brand'
import { useOrder } from '@/order/useOrder'
import { LanguageSwitcher } from './LanguageSwitcher'

interface MobileNavProps {
  open: boolean
  onClose: () => void
  returnFocusTo?: RefObject<HTMLButtonElement | null>
}

export function MobileNav({ open, onClose, returnFocusTo }: MobileNavProps) {
  const { t } = useLanguage()
  const { openOrder } = useOrder()
  const closeRef = useRef<HTMLButtonElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return

    previouslyFocused.current = document.activeElement as HTMLElement | null
    const focusTarget = returnFocusTo?.current ?? previouslyFocused.current

    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)

    const frame = window.requestAnimationFrame(() => closeRef.current?.focus())

    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener('keydown', onKeyDown)
      window.cancelAnimationFrame(frame)
      focusTarget?.focus?.()
    }
  }, [open, onClose, returnFocusTo])

  return (
    <div
      id="mobile-navigation"
      className={`fixed inset-0 z-60 lg:hidden ${open ? '' : 'pointer-events-none'}`}
      aria-hidden={!open}
      inert={!open}
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-void/95 backdrop-blur-xl transition-opacity duration-500 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.a11y.primaryNav}
        className={`grain relative flex h-[100dvh] flex-col overflow-y-auto bg-void transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'
        }`}
      >
        <div className="flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-6">
          <Brand onNavigate={onClose} />

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.a11y.closeMenu}
            className="grid size-11 place-items-center rounded-full border border-line-soft text-bone transition-colors duration-300 hover:border-ember/60 hover:text-ember"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <nav aria-label={t.a11y.primaryNav} className="mt-10 flex flex-col px-5 sm:px-8">
          {NAV_ITEMS.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={onClose}
              style={{ transitionDelay: open ? `${110 + index * 55}ms` : '0ms' }}
              className={`group flex items-center justify-between border-b border-line-soft py-5 transition-[opacity,transform] duration-500 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <span className="flex items-baseline gap-4">
                <span className="eyebrow text-[10px] text-ash">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-4xl text-bone transition-colors duration-300 group-hover:text-amber sm:text-5xl">
                  {t.nav[item.key]}
                </span>
              </span>
              <ArrowIcon className="size-5 text-ash transition-colors duration-300 group-hover:text-ember rtl:-scale-x-100" />
            </a>
          ))}
        </nav>

        <div
          style={{ transitionDelay: open ? '340ms' : '0ms' }}
          className={`mt-auto px-5 pb-8 pt-10 transition-[opacity,transform] duration-500 sm:px-8 ${
            open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <div className="flex items-center justify-between gap-4 border-t border-line-soft pt-6">
            <LanguageSwitcher />
            <span className="eyebrow text-[9px] text-ash">{t.whatsapp.demo}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose()
              openOrder()
            }}
            aria-label={t.nav.order}
            className="mt-5 flex h-13 w-full items-center justify-center gap-3 rounded-full bg-ember px-6 text-sm font-semibold text-void transition-colors duration-300 hover:bg-amber"
          >
            {t.nav.order}
            <ArrowIcon className="size-4 rtl:-scale-x-100" />
          </button>
        </div>
      </div>
    </div>
  )
}
