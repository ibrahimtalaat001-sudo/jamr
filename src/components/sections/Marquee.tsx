import { useLanguage } from '@/i18n/useLanguage'

export function Marquee() {
  const { t } = useLanguage()
  const items = t.marquee.split('•').map((item) => item.trim())

  return (
    <div
      dir="ltr"
      className="relative overflow-hidden border-y border-line-soft bg-[#0b0b0b] py-4"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) =>
          items.map((item, index) => (
            <span
              key={`${copy}-${index}`}
              className="flex items-center gap-5 pe-10 text-[10px] font-medium uppercase tracking-[0.38em] text-smoke/90"
            >
              {item}
              <span className="size-1 shrink-0 rounded-full bg-ember/80" />
            </span>
          )),
        )}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0b0b0b] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0b0b0b] to-transparent"
      />
    </div>
  )
}
