import { useLanguage } from '@/i18n/useLanguage'
import { restaurant } from '@/data/restaurant'
import { useOrder } from '@/order/useOrder'
import {
  ArrowIcon,
  ClockIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from '@/components/ui/icons'

export function FinalCtaSection() {
  const { t, locale } = useLanguage()
  const { openOrder } = useOrder()

  const rows = [
    {
      key: 'whatsapp',
      label: t.contactLabels.whatsapp,
      value: restaurant.whatsapp,
      icon: <WhatsAppIcon className="size-4" />,
    },
    {
      key: 'phone',
      label: t.contactLabels.phone,
      value: restaurant.phone,
      icon: <PhoneIcon className="size-4" />,
    },
    {
      key: 'address',
      label: t.contactLabels.address,
      value: restaurant.address[locale],
      icon: <PinIcon className="size-4" />,
    },
    {
      key: 'hours',
      label: t.contactLabels.hours,
      value: restaurant.workingHours[locale],
      icon: <ClockIcon className="size-4" />,
    },
  ]

  return (
    <section
      id="contact"
      className="grain relative isolate overflow-hidden border-t border-line-soft py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_20%,rgba(255,138,0,0.16),transparent_70%)]"
      />
      <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-[1000px] px-5 text-center sm:px-8">
        <div data-reveal className="flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-8 bg-ember" />
          <p className="eyebrow text-[9px] text-amber">{t.sections.finalCta.eyebrow}</p>
          <span aria-hidden="true" className="h-px w-8 bg-ember" />
        </div>

        <h2
          data-reveal
          className="mt-5 text-[clamp(2.7rem,7vw,5.6rem)] uppercase leading-[0.9] text-bone"
        >
          {t.sections.finalCta.title}
        </h2>

        <p
          data-reveal
          className="mx-auto mt-5 max-w-xl text-[13px] leading-relaxed text-smoke sm:text-sm"
        >
          {t.sections.finalCta.body}
        </p>

        <div data-reveal className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={openOrder}
            className="group inline-flex h-13 items-center gap-3 rounded-full bg-ember px-7 text-sm font-semibold text-void shadow-[0_16px_50px_-12px_rgba(255,138,0,0.75)] transition-colors duration-300 hover:bg-amber"
          >
            {t.sections.finalCta.button}
            <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100" />
          </button>
        </div>

        <ul
          data-reveal
          className="mx-auto mt-14 grid max-w-3xl gap-px overflow-hidden rounded-2xl border border-line-soft bg-line-soft text-start sm:grid-cols-2"
        >
          {rows.map((row) => (
            <li key={row.key} className="flex items-start gap-4 bg-[#0b0b0b] p-5">
              <span
                aria-hidden="true"
                className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-line-soft text-smoke"
              >
                {row.icon}
              </span>
              <div className="min-w-0">
                <span className="eyebrow block text-[9px]">{row.label}</span>
                <span
                  className={`mt-1.5 block truncate text-[12.5px] ${
                    row.value ? 'text-bone' : 'text-ash'
                  }`}
                >
                  {row.value || t.footer.pending}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <p data-reveal className="mt-5 text-[10px] leading-relaxed text-ash">
          {t.whatsapp.demo}
        </p>
      </div>
    </section>
  )
}
