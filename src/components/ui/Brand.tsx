import { useLanguage } from '@/i18n/useLanguage'
import { restaurant } from '@/data/restaurant'

interface BrandProps {
  className?: string
  onNavigate?: () => void
}

/**
 * Text lockup only — the final JAMR logo mark has not been designed yet.
 * The amber dot is a deliberate placeholder, not a finished logo.
 */
export function Brand({ className = '', onNavigate }: BrandProps) {
  const { locale, t } = useLanguage()

  return (
    <a
      href="#hero"
      onClick={onNavigate}
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span
        aria-hidden="true"
        className="relative grid size-9 place-items-center rounded-full border border-ember/35 bg-ember/5 transition-colors duration-300 group-hover:border-ember/70 sm:size-10"
      >
        <span className="size-1.5 rounded-full bg-ember shadow-[0_0_16px_4px_rgba(255,138,0,0.55)]" />
      </span>

      <span className="flex flex-col">
        <span className="font-display text-[1.45rem] leading-none tracking-tight text-bone sm:text-2xl">
          {locale === 'ar' ? restaurant.name.ar : restaurant.name.en}
        </span>
        <span className="eyebrow mt-1 text-[8px] tracking-[0.42em] text-ash">
          {locale === 'ar' ? restaurant.name.en : restaurant.name.ar}
        </span>
        <span className="sr-only">— {t.nav.home}</span>
      </span>
    </a>
  )
}
