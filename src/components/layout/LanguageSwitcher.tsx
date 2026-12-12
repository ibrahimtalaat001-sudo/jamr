import { useLanguage } from '@/i18n/useLanguage'
import type { Locale } from '@/types/menu'

const OPTIONS: { value: Locale; label: string }[] = [
  { value: 'ar', label: 'AR' },
  { value: 'en', label: 'EN' },
]

interface LanguageSwitcherProps {
  className?: string
}

export function LanguageSwitcher({ className = '' }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.a11y.switchLanguage}
      className={`inline-flex items-center rounded-full border border-line-soft bg-white/[0.03] p-1 backdrop-blur-sm ${className}`}
    >
      {OPTIONS.map((option) => {
        const active = locale === option.value
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setLocale(option.value)}
            aria-pressed={active}
            className={`min-w-9 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] transition-colors duration-300 ${
              active
                ? 'bg-bone text-void'
                : 'text-smoke hover:text-bone'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
