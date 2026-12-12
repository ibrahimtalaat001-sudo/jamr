import { useLanguage } from '@/i18n/useLanguage'
import { NAV_ITEMS } from '@/config/navigation'
import { restaurant, restaurantCopy } from '@/data/restaurant'
import { Brand } from '@/components/ui/Brand'
import { PhoneIcon, WhatsAppIcon } from '@/components/ui/icons'

const SOCIALS = ['instagram', 'facebook', 'tiktok'] as const
const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { t, locale } = useLanguage()
  const year = CURRENT_YEAR
  const socialEntries = SOCIALS.map((key) => ({
    key,
    label: t.contactLabels[key],
    href: restaurant.social[key],
  })).filter((entry) => entry.href)

  return (
    <footer className="relative border-t border-line-soft bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.1fr] lg:gap-10">
          <div>
            <Brand />
            <p className="mt-6 max-w-[18rem] text-sm leading-relaxed text-smoke">
              {restaurantCopy.tagline[locale]}
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber/20 bg-amber/5 px-3 py-1.5 text-[10px] text-amber/90">
              <span className="size-1 rounded-full bg-amber" aria-hidden="true" />
              {t.sections.fullMenu.demo}
            </p>
          </div>

          <nav aria-label={t.footer.navTitle}>
            <h2 className="eyebrow text-[9px] text-ash">{t.footer.navTitle}</h2>
            <ul className="mt-5 flex flex-col gap-3.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[13px] text-smoke transition-colors duration-300 hover:text-bone"
                  >
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-[9px] text-ash">{t.footer.contactTitle}</h2>

            <ul className="mt-5 flex flex-col gap-3.5 text-[13px]">
              <li className="flex items-center gap-2.5 text-ash">
                <WhatsAppIcon className="size-3.5" />
                <span>{restaurant.whatsapp || t.footer.pending}</span>
              </li>
              <li className="flex items-center gap-2.5 text-ash">
                <PhoneIcon className="size-3.5" />
                <span>{restaurant.phone || t.footer.pending}</span>
              </li>
            </ul>

            <div className="mt-6">
              <button
                type="button"
                disabled
                aria-describedby="footer-whatsapp-demo"
                className="inline-flex h-10 cursor-not-allowed items-center gap-2.5 rounded-full border border-line-soft bg-white/[0.02] px-4 text-[12px] text-ash"
              >
                <WhatsAppIcon className="size-3.5" />
                {t.footer.order}
              </button>
              <p id="footer-whatsapp-demo" className="mt-2.5 text-[10px] text-ash">
                {t.whatsapp.demo}
              </p>
            </div>

            <div className="mt-7">
              <h3 className="eyebrow text-[9px] text-ash">{t.footer.followTitle}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {socialEntries.length > 0 ? (
                  socialEntries.map((entry) => (
                    <li key={entry.key}>
                      <a
                        href={entry.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex rounded-full border border-line-soft px-3 py-1 text-[11px] text-smoke transition-colors duration-300 hover:text-bone"
                      >
                        {entry.label}
                      </a>
                    </li>
                  ))
                ) : (
                  <li className="text-[11px] text-ash">{t.footer.pending}</li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line-soft pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-ash" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            © {year} {restaurant.name[locale]} — {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="max-w-xl text-[11px] leading-relaxed text-ash/90">
              {t.footer.demoNotice}
            </p>
            <a
              href="/credits.html"
              target="_blank"
              rel="noreferrer noopener"
              className="text-[11px] text-ash underline-offset-4 transition-colors duration-300 hover:text-amber hover:underline"
            >
              {t.footer.credits}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
