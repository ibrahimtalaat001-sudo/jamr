import { useCallback, useState } from 'react'
import { useLanguage } from '@/i18n/useLanguage'
import { orbitProducts } from '@/data/products'
import type { Product } from '@/types/menu'
import { ArrowDownIcon } from '@/components/ui/icons'
import { BurgerOrbit } from '@/components/orbit/BurgerOrbit'
import { ProductDetails } from '@/components/product/ProductDetails'

export function HeroSection() {
  const { locale, t } = useLanguage()
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const [hasInteracted, setHasInteracted] = useState(false)

  const closeDetails = useCallback(() => setActiveProduct(null), [])
  const handleInteract = useCallback(() => setHasInteracted(true), [])

  return (
    <section
      id="hero"
      className="grain hero-atmosphere relative isolate overflow-hidden"
    >
      <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        data-parallax="80"
        className="pointer-events-none absolute -top-24 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,138,0,0.12),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void via-void/60 to-transparent"
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col items-center px-5 pb-20 pt-24 sm:pt-28 lg:pb-16 lg:pt-32">
        <div
          data-reveal
          className="flex items-center justify-center gap-3 sm:gap-4"
        >
          <span aria-hidden="true" className="h-px w-6 bg-ember/70 sm:w-10" />
          <p className="eyebrow text-[9px] text-amber sm:text-[10px]">{t.hero.eyebrow}</p>
          <span aria-hidden="true" className="h-px w-6 bg-ember/70 sm:w-10" />
        </div>

        <h1
          data-reveal
          className={`mt-4 text-center leading-[0.88] text-bone sm:mt-5 ${
            locale === 'en'
              ? 'text-[clamp(3rem,9.6vw,6.6rem)] uppercase italic tracking-[-0.015em]'
              : 'text-[clamp(2.6rem,8.4vw,5.8rem)]'
          }`}
        >
          <span className="block">{t.hero.titleTop}</span>
          <span className="hero-title-accent mt-1 block pb-1">
            {t.hero.titleBottom}
          </span>
        </h1>

        <div className="mt-5 w-full sm:mt-2 lg:mt-0">
          <BurgerOrbit
            products={orbitProducts}
            onOpenProduct={setActiveProduct}
            onInteract={handleInteract}
          />
        </div>
      </div>

      <div
        aria-hidden={hasInteracted || undefined}
        className={`pointer-events-none absolute bottom-5 left-5 z-20 flex items-center gap-2.5 transition-opacity duration-500 sm:bottom-7 sm:left-8 lg:left-12 ${
          hasInteracted ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="grid size-7 place-items-center rounded-full border border-line-soft text-ash">
          <svg viewBox="0 0 24 24" fill="none" className="size-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 9 5 12l3 3M16 9l3 3-3 3M5 12h14" />
          </svg>
        </span>
        <span className="eyebrow text-[8px] text-ash sm:text-[9px]">
          {t.hero.dragHint}
        </span>
      </div>

      <a
        href="#signature"
        className="group absolute bottom-5 right-5 z-20 flex flex-col items-center gap-2.5 text-ash transition-colors duration-300 hover:text-amber sm:bottom-7 sm:right-8 lg:right-12"
      >
        <span className="eyebrow text-[8px] sm:text-[9px]">{t.hero.scrollHint}</span>
        <span aria-hidden="true" className="relative h-9 w-px bg-line">
          <span className="absolute inset-0 animate-[pulse-line_2.4s_ease-in-out_infinite] bg-amber" />
        </span>
        <ArrowDownIcon className="size-3.5" />
      </a>

      {activeProduct ? (
        <ProductDetails product={activeProduct} onClose={closeDetails} />
      ) : null}
    </section>
  )
}
