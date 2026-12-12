import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/i18n/useLanguage'
import { NAV_ITEMS, SECTION_IDS } from '@/config/navigation'
import { useScrolled } from '@/hooks/useScrolled'
import { useActiveSection } from '@/hooks/useActiveSection'
import { BagIcon, MenuIcon } from '@/components/ui/icons'
import { Brand } from '@/components/ui/Brand'
import { useOrder } from '@/order/useOrder'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileNav } from './MobileNav'

export function Navbar() {
  const { t } = useLanguage()
  const { openOrder, count } = useOrder()
  const scrolled = useScrolled(20)
  const active = useActiveSection(SECTION_IDS, 'hero')
  const [menuOpen, setMenuOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (query.matches) setMenuOpen(false)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled
            ? 'border-b border-line-soft bg-void/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-24 lg:px-12">
          <Brand />

          <nav aria-label={t.a11y.primaryNav} className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group relative inline-flex items-center py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                        isActive ? 'text-bone' : 'text-smoke hover:text-bone'
                      }`}
                    >
                      {t.nav[item.key]}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 rounded-full bg-ember transition-all duration-500 ${
                          isActive
                            ? 'w-5 opacity-100'
                            : 'opacity-0 group-hover:w-3 group-hover:opacity-70'
                        }`}
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <LanguageSwitcher className="hidden sm:inline-flex" />

            <button
              type="button"
              onClick={openOrder}
              aria-label={count > 0 ? `${t.nav.order} — ${t.order.title} ${count}` : t.nav.order}
              className="hidden h-11 items-center gap-2.5 rounded-full bg-ember px-5 text-[13px] font-semibold text-void transition-colors duration-300 hover:bg-amber md:inline-flex"
            >
              {t.nav.order}
              <span className="relative inline-flex">
                <BagIcon className="size-4" />
                {count > 0 ? (
                  <span className="absolute -end-2.5 -top-2 grid min-w-4 place-items-center rounded-full bg-void px-1 text-[9px] font-bold leading-4 text-amber">
                    {count}
                  </span>
                ) : null}
              </span>
            </button>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              className="grid size-11 place-items-center rounded-full border border-line-soft text-bone transition-colors duration-300 hover:border-ember/60 hover:text-ember lg:hidden"
            >
              <MenuIcon className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={menuOpen} onClose={closeMenu} returnFocusTo={triggerRef} />
    </>
  )
}
