import { useCallback, useState } from 'react'
import { useLanguage } from '@/i18n/useLanguage'
import { categories } from '@/data/categories'
import { products } from '@/data/products'
import type { Product } from '@/types/menu'
import { formatPrice } from '@/lib/format'
import { ArrowIcon } from '@/components/ui/icons'
import { ProductDetails } from '@/components/product/ProductDetails'

type Filter = 'all' | string

export function MenuSection() {
  const { locale, t } = useLanguage()
  const [filter, setFilter] = useState<Filter>('all')
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)

  const closeDetails = useCallback(() => setActiveProduct(null), [])

  const visible =
    filter === 'all'
      ? products
      : products.filter((product) => product.categoryId === filter)

  return (
    <section id="menu" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-32 top-24 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(255,138,0,0.08),transparent_65%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-ember" />
              <p className="eyebrow text-[9px] text-amber">{t.sections.fullMenu.eyebrow}</p>
            </div>
            <h2 className="mt-4 text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] text-bone">
              {t.sections.fullMenu.title}
            </h2>
            <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-smoke">
              {t.sections.fullMenu.body}
            </p>
          </div>

          <p
            data-reveal
            className="inline-flex w-fit items-center gap-2 rounded-full border border-amber/20 bg-amber/5 px-3 py-1.5 text-[10px] text-amber/90"
          >
            <span aria-hidden="true" className="size-1 rounded-full bg-amber" />
            {t.sections.fullMenu.demo}
          </p>
        </div>

        <div
          data-reveal
          className="mt-9 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label={t.sections.fullMenu.eyebrow}
        >
          <FilterChip
            active={filter === 'all'}
            onClick={() => setFilter('all')}
            label={t.sections.fullMenu.all}
            count={products.length}
          />
          {categories.map((category) => {
            const count = products.filter(
              (product) => product.categoryId === category.id,
            ).length
            return (
              <FilterChip
                key={category.id}
                active={filter === category.id}
                onClick={() => setFilter(category.id)}
                label={category.name[locale]}
                count={count}
              />
            )
          })}
        </div>

        {visible.length === 0 ? (
          <p className="mt-12 text-sm text-ash">{t.sections.fullMenu.empty}</p>
        ) : (
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((product) => (
              <li key={product.id} data-reveal>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line-soft bg-white/[0.02] transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-amber/30">
                  <div className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-[radial-gradient(80%_75%_at_50%_45%,rgba(255,138,0,0.12),transparent_70%)] p-4">
                    <span className="absolute start-4 top-4 rounded-full border border-amber/20 bg-black/30 px-2 py-0.5 text-[9px] text-amber/80 backdrop-blur">
                      {t.sections.fullMenu.demo}
                    </span>

                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name[locale]}
                        width={1100}
                        height={1100}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="relative w-[74%] drop-shadow-[0_24px_30px_rgba(0,0,0,0.5)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                    ) : (
                      <div className="grid size-28 place-items-center rounded-full border border-line-soft bg-coal/50">
                        <span className="font-display text-3xl text-amber/70">
                          {product.name[locale].slice(0, 2)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl leading-tight text-bone">
                        {product.name[locale]}
                      </h3>
                      {product.tag ? (
                        <span className="mt-0.5 shrink-0 rounded-full border border-line-soft px-2 py-0.5 text-[9px] text-smoke">
                          {product.tag[locale]}
                        </span>
                      ) : null}
                    </div>

                    <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-ash">
                      {product.description[locale]}
                    </p>

                    <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                      <p className="font-display text-2xl tabular-nums text-bone">
                        {formatPrice(product.price)}
                        <span className="ms-1 text-[10px] font-medium text-ash">
                          {t.hero.priceSuffix}
                        </span>
                      </p>

                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-[11px] font-medium text-bone transition-colors duration-300 hover:border-amber/60 hover:text-amber"
                      >
                        {t.sections.fullMenu.details}
                        <ArrowIcon className="size-3 rtl:-scale-x-100" />
                      </button>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>

      {activeProduct ? (
        <ProductDetails product={activeProduct} onClose={closeDetails} />
      ) : null}
    </section>
  )
}

interface FilterChipProps {
  active: boolean
  onClick: () => void
  label: string
  count: number
}

function FilterChip({ active, onClick, label, count }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-medium transition-colors duration-300 ${
        active
          ? 'border-ember bg-ember text-void'
          : 'border-line-soft text-smoke hover:border-line hover:text-bone'
      }`}
    >
      {label}
      <span
        className={`text-[9px] tabular-nums ${
          active ? 'text-void/70' : 'text-ash'
        }`}
      >
        {count}
      </span>
    </button>
  )
}
