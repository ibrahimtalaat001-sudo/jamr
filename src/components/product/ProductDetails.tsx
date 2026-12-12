import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import type { Product } from '@/types/menu'
import { useLanguage } from '@/i18n/useLanguage'
import { extras } from '@/data/extras'
import { formatPrice } from '@/lib/format'
import { prefersReducedMotion } from '@/lib/motion'
import { calculateItemTotal } from '@/lib/pricing'
import { useOrder } from '@/order/useOrder'
import { useModalA11y } from '@/hooks/useModalA11y'
import { CheckIcon, CloseIcon, MinusIcon, PlusIcon } from '@/components/ui/icons'

interface ProductDetailsProps {
  product: Product
  onClose: () => void
}

/**
 * Product customisation panel:
 * side panel on desktop, bottom sheet on mobile. Large product shot on top and
 * a dark info panel underneath, extras + quantity + one pricing function.
 */
export function ProductDetails({ product, onClose }: ProductDetailsProps) {
  const { locale, t } = useLanguage()
  const { addLine, openOrder } = useOrder()

  const panelRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const [extraIds, setExtraIds] = useState<string[]>([])
  const [quantity, setQuantity] = useState(1)

  useModalA11y(onClose, panelRef)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const isDesktop = window.matchMedia('(min-width: 640px)').matches
    const fromRight = locale !== 'ar'
    const offsetProperty = isDesktop ? 'xPercent' : 'yPercent'
    const offsetValue = isDesktop ? (fromRight ? 100 : -100) : 100

    const panelTween = gsap.fromTo(
      panelRef.current,
      { [offsetProperty]: offsetValue },
      {
        [offsetProperty]: 0,
        duration: 0.55,
        ease: 'power3.out',
      },
    )
    const backdropTween = gsap.fromTo(
      backdropRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.35, ease: 'power2.out' },
    )

    return () => {
      panelTween.kill()
      backdropTween.kill()
    }
  }, [locale])

  const chosenExtras = useMemo(
    () => extras.filter((extra) => extraIds.includes(extra.id)),
    [extraIds],
  )
  const total = calculateItemTotal(product.price, chosenExtras, quantity)

  const toggleExtra = (id: string) => {
    setExtraIds((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id],
    )
  }

  const handleAdd = () => {
    addLine({ productId: product.id, extraIds, quantity })
    onClose()
    openOrder()
  }

  const name = product.name[locale]

  return (
    <div className="fixed inset-0 z-[80]">
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${t.details.title} — ${name}`}
        tabIndex={-1}
        className="absolute bottom-0 start-0 end-0 flex max-h-[92svh] flex-col overflow-y-auto rounded-t-[28px] border-t border-line-soft bg-[#0d0d0d] shadow-[0_-30px_80px_rgba(0,0,0,0.7)] outline-none sm:inset-y-0 sm:start-auto sm:end-0 sm:h-full sm:max-h-none sm:w-[min(560px,48vw)] sm:rounded-none sm:rounded-s-[28px] sm:border-s sm:border-t-0"
      >
        <div className="relative shrink-0 overflow-hidden px-8 pb-1 pt-12 sm:pt-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 [background:radial-gradient(70%_65%_at_50%_38%,rgba(255,138,0,0.16),transparent_70%)]"
          />

          <span className="absolute start-4 top-4 z-20 rounded-full border border-amber/25 bg-amber/5 px-2.5 py-0.5 text-[9px] font-medium tracking-wide text-amber/90">
            {t.hero.demoBadge}
          </span>

          <button
            type="button"
            data-autofocus
            onClick={onClose}
            aria-label={t.details.close}
            className="absolute end-4 top-4 z-20 grid size-9 place-items-center rounded-full border border-line-soft bg-black/40 text-smoke backdrop-blur transition-colors duration-300 hover:border-amber/60 hover:text-bone"
          >
            <CloseIcon className="size-4" />
          </button>

          {product.image ? (
            <img
              src={product.image}
              alt={name}
              width={1100}
              height={1100}
              draggable={false}
              className="relative z-10 mx-auto h-auto w-[min(70%,290px)] drop-shadow-[0_30px_45px_rgba(0,0,0,0.6)]"
            />
          ) : (
            <div className="relative z-10 mx-auto grid aspect-square w-[min(52%,210px)] place-items-center rounded-full border border-line-soft bg-coal/50">
              <span className="font-display text-5xl text-amber/70">
                {name.slice(0, 2)}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col px-5 pb-4 pt-2 sm:px-7">
          <p className="eyebrow text-[9px] text-amber">{t.details.title}</p>
          <h2 className="mt-2 text-[clamp(1.7rem,6vw,2.4rem)] leading-none text-bone">
            {name}
          </h2>
          <p className="mt-3 text-[13px] leading-relaxed text-smoke">
            {product.description[locale]}
          </p>

          <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-line-soft pt-4">
            <span className="text-[12px] text-smoke">{t.details.base}</span>
            <span className="font-display text-lg tabular-nums text-bone">
              {formatPrice(product.price)} {t.hero.priceSuffix}
            </span>
          </div>

          <fieldset className="mt-6">
            <legend className="text-[12px] font-semibold text-bone">
              {t.details.extras}
              <span className="ms-2 text-[10px] font-normal text-ash">
                {t.details.extrasHint}
              </span>
            </legend>

            <div className="mt-3 flex flex-col gap-2">
              {extras.map((extra) => {
                const active = extraIds.includes(extra.id)
                return (
                  <label
                    key={extra.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 transition-colors duration-200 ${
                      active
                        ? 'border-amber/60 bg-amber/[0.07]'
                        : 'border-line-soft hover:border-line'
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={active}
                      onChange={() => toggleExtra(extra.id)}
                    />
                    <span
                      aria-hidden="true"
                      className={`grid size-4 shrink-0 place-items-center rounded-[4px] border transition-colors duration-200 ${
                        active
                          ? 'border-ember bg-ember text-void'
                          : 'border-line text-transparent'
                      }`}
                    >
                      <CheckIcon className="size-3" />
                    </span>
                    <span className="flex-1 text-[12.5px] text-bone">
                      {extra.name[locale]}
                    </span>
                    <span className="text-[11px] tabular-nums text-ash">
                      +{formatPrice(extra.price)}
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-line-soft pt-4">
            <span id="details-quantity" className="text-[12px] font-semibold text-bone">
              {t.details.quantity}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label={t.details.decrease}
                disabled={quantity <= 1}
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                className="grid size-9 place-items-center rounded-full border border-line-soft text-bone transition-colors duration-200 hover:border-amber/60 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <MinusIcon className="size-4" />
              </button>
              <span
                aria-live="polite"
                aria-labelledby="details-quantity"
                className="w-7 text-center font-display text-xl tabular-nums text-bone"
              >
                {quantity}
              </span>
              <button
                type="button"
                aria-label={t.details.increase}
                onClick={() => setQuantity((value) => Math.min(99, value + 1))}
                className="grid size-9 place-items-center rounded-full border border-line-soft text-bone transition-colors duration-200 hover:border-amber/60"
              >
                <PlusIcon className="size-4" />
              </button>
            </div>
          </div>

          <div className="sticky bottom-0 mt-6 border-t border-line-soft bg-[#0d0d0d]/95 pt-4 backdrop-blur">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[12px] text-smoke">{t.details.total}</span>
              <span
                aria-live="polite"
                className="font-display text-2xl tabular-nums text-bone"
              >
                {formatPrice(total)}{' '}
                <span className="text-[11px] font-medium text-ash">
                  {t.hero.priceSuffix}
                </span>
              </span>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ember px-6 text-sm font-semibold text-void transition-colors duration-300 hover:bg-amber"
            >
              {t.details.add}
              <PlusIcon className="size-4" />
            </button>

            <p className="mt-2.5 pb-2 text-[10px] leading-relaxed text-ash">
              {t.details.demoNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
