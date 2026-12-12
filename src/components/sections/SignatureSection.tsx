import { useCallback, useState } from 'react'
import { useLanguage } from '@/i18n/useLanguage'
import { products } from '@/data/products'
import type { Product } from '@/types/menu'
import { formatPrice } from '@/lib/format'
import { ArrowIcon } from '@/components/ui/icons'
import { ProductDetails } from '@/components/product/ProductDetails'

const SIGNATURE_IDS = ['jamr-classic', 'double-smoke', 'bbq-brisket']

export function SignatureSection() {
  const { locale, t } = useLanguage()
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)

  const closeDetails = useCallback(() => setActiveProduct(null), [])

  const signatures = SIGNATURE_IDS.map((id) =>
    products.find((product) => product.id === id),
  ).filter((product): product is Product => Boolean(product))

  return (
    <section id="signature" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-ember" />
              <p className="eyebrow text-[9px] text-amber">
                {t.sections.signature.eyebrow}
              </p>
            </div>
            <h2 className="mt-4 text-[clamp(2.3rem,5.6vw,4.6rem)] uppercase leading-[0.9] text-bone">
              <span className="block">{t.sections.signature.titleTop}</span>
              <span className="mt-1 block text-ember">
                {t.sections.signature.titleBottom}
              </span>
            </h2>
          </div>

          <p
            data-reveal
            className="max-w-sm text-[13px] leading-relaxed text-smoke lg:text-end"
          >
            {t.sections.signature.body}
          </p>
        </div>

        <ul className="mt-12 border-t border-line-soft">
          {signatures.map((product, index) => {
            const isHovered = hovered === product.id
            return (
              <li
                key={product.id}
                data-reveal
                onMouseEnter={() => setHovered(product.id)}
                onMouseLeave={() => setHovered(null)}
                className="group grid gap-6 border-b border-line-soft py-9 sm:grid-cols-[0.85fr_1.15fr] sm:items-center sm:gap-10 sm:py-10 lg:gap-16"
              >
                <div
                  className={`relative ${index % 2 === 1 ? 'sm:order-2' : ''}`}
                >
                  <div
                    aria-hidden="true"
                    data-parallax="40"
                    className={`pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(255,138,0,${isHovered ? '0.22' : '0.12'}),transparent_68%)] blur-2xl transition-opacity duration-700`}
                  />
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name[locale]}
                      width={1100}
                      height={1100}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="relative mx-auto w-[min(78%,320px)] drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="mx-auto grid aspect-square w-[min(70%,280px)] place-items-center rounded-full border border-line-soft">
                      <span className="font-display text-4xl text-amber/70">
                        {product.name[locale].slice(0, 2)}
                      </span>
                    </div>
                  )}
                </div>

                <div className={`${index % 2 === 1 ? 'sm:order-1' : ''}`}>
                  <div className="flex items-center gap-4">
                    <span className="eyebrow text-[10px] tabular-nums text-ember">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-line-soft" />
                    {product.tag ? (
                      <span className="rounded-full border border-line-soft px-2.5 py-0.5 text-[9px] text-smoke">
                        {product.tag[locale]}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-4 text-[clamp(1.8rem,3.6vw,2.8rem)] leading-none text-bone">
                    {product.name[locale]}
                  </h3>
                  <p className="mt-3 max-w-md text-[13px] leading-relaxed text-smoke">
                    {product.description[locale]}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    <p className="font-display text-2xl tabular-nums text-bone">
                      {formatPrice(product.price)}
                      <span className="ms-1 text-[10px] font-medium text-ash">
                        {t.hero.priceSuffix}
                      </span>
                    </p>
                    <span className="rounded-full border border-amber/20 bg-amber/5 px-2 py-0.5 text-[9px] text-amber/85">
                      {t.hero.demoBadge}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-4 text-[11px] font-medium text-bone transition-colors duration-300 hover:border-amber/60 hover:text-amber"
                    >
                      {t.sections.signature.cardCta}
                      <ArrowIcon className="size-3 rtl:-scale-x-100" />
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <div data-reveal className="mt-10">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 text-[12px] font-medium text-smoke transition-colors duration-300 hover:text-amber"
          >
            {t.sections.signature.cta}
            <ArrowIcon className="size-3.5 rtl:-scale-x-100" />
          </a>
        </div>
      </div>

      {activeProduct ? (
        <ProductDetails product={activeProduct} onClose={closeDetails} />
      ) : null}
    </section>
  )
}
