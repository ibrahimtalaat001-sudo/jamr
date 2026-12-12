import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { useLanguage } from '@/i18n/useLanguage'
import { useOrder } from '@/order/useOrder'
import { formatPrice } from '@/lib/format'
import { prefersReducedMotion } from '@/lib/motion'
import {
  buildOrderMessage,
  getLineExtras,
  getLineTotal,
  getOrderTotal,
  getProduct,
  getWhatsAppHref,
} from '@/lib/order'
import { useModalA11y } from '@/hooks/useModalA11y'
import {
  BagIcon,
  CloseIcon,
  CopyIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  WhatsAppIcon,
} from '@/components/ui/icons'

/** Mounted only while the drawer is open, so the dialog hooks stay stable. */
export function OrderDrawer() {
  const { isOpen } = useOrder()
  return isOpen ? <OrderDrawerPanel /> : null
}

function OrderDrawerPanel() {
  const { locale, t } = useLanguage()
  const { lines, count, closeOrder, setQuantity, removeLine, clear } = useOrder()

  const panelRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const copyTimer = useRef<number | undefined>(undefined)
  const [copied, setCopied] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  useModalA11y(closeOrder, panelRef)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const fromRight = locale !== 'ar'
    const panelTween = gsap.fromTo(
      panelRef.current,
      { xPercent: fromRight ? 100 : -100 },
      { xPercent: 0, duration: 0.5, ease: 'power3.out' },
    )
    const backdropTween = gsap.fromTo(
      backdropRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: 'power2.out' },
    )

    return () => {
      panelTween.kill()
      backdropTween.kill()
    }
  }, [locale])

  useLayoutEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
    }
  }, [])

  const message = useMemo(
    () =>
      buildOrderMessage(lines, locale, {
        greeting: t.whatsapp.greeting,
        total: t.whatsapp.total,
        footer: t.whatsapp.footer,
      }),
    [lines, locale, t],
  )
  const total = getOrderTotal(lines)
  const href = getWhatsAppHref(message)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setShowPreview(true)
    }
  }

  return (
    <div className="fixed inset-0 z-[85]">
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={closeOrder}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.order.title}
        tabIndex={-1}
        className="absolute inset-y-0 end-0 flex w-full max-w-[440px] flex-col border-s border-line-soft bg-[#0b0b0b] shadow-[0_0_90px_rgba(0,0,0,0.8)] outline-none"
      >
        <header className="flex items-center justify-between gap-4 border-b border-line-soft px-5 py-5">
          <div>
            <p className="eyebrow text-[9px] text-amber">{t.hero.selectedLabel}</p>
            <h2 className="mt-1.5 flex items-baseline gap-2 text-2xl leading-none text-bone">
              {t.order.title}
              {count > 0 ? (
                <span className="rounded-full bg-ember/15 px-2 py-0.5 text-[10px] font-medium tabular-nums text-amber">
                  {count} {count === 1 ? t.order.itemCount : t.order.items}
                </span>
              ) : null}
            </h2>
          </div>

          <button
            type="button"
            data-autofocus
            onClick={closeOrder}
            aria-label={t.order.close}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-line-soft text-smoke transition-colors duration-300 hover:border-amber/60 hover:text-bone"
          >
            <CloseIcon className="size-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span
                aria-hidden="true"
                className="grid size-16 place-items-center rounded-full border border-line-soft text-ash"
              >
                <BagIcon className="size-6" />
              </span>
              <p className="mt-5 font-display text-2xl text-bone">{t.order.empty}</p>
              <p className="mt-2 max-w-[16rem] text-[12px] leading-relaxed text-smoke">
                {t.order.emptyHint}
              </p>
              <button
                type="button"
                onClick={closeOrder}
                className="mt-6 inline-flex h-10 items-center rounded-full border border-line px-5 text-[12px] font-medium text-bone transition-colors duration-300 hover:border-amber/60 hover:text-amber"
              >
                {t.order.browse}
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {lines.map((line) => {
                const product = getProduct(line.productId)
                if (!product) return null
                const chosen = getLineExtras(line)

                return (
                  <li
                    key={line.id}
                    className="flex gap-3 rounded-2xl border border-line-soft bg-white/[0.02] p-3"
                  >
                    <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-coal/70">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt=""
                          width={1100}
                          height={1100}
                          className="h-full w-full object-contain p-1"
                        />
                      ) : (
                        <span className="font-display text-xl text-amber/70">
                          {product.name[locale].slice(0, 2)}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[13px] font-semibold leading-snug text-bone">
                          {product.name[locale]}
                        </p>
                        <p className="shrink-0 text-[12px] tabular-nums text-smoke">
                          {formatPrice(getLineTotal(line))} {t.hero.priceSuffix}
                        </p>
                      </div>

                      {chosen.length > 0 ? (
                        <p className="mt-1 text-[10.5px] leading-snug text-ash">
                          {chosen.map((extra) => extra.name[locale]).join(' · ')}
                        </p>
                      ) : null}

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-label={t.details.decrease}
                            disabled={line.quantity <= 1}
                            onClick={() => setQuantity(line.id, line.quantity - 1)}
                            className="grid size-7 place-items-center rounded-full border border-line-soft text-bone transition-colors duration-200 hover:border-amber/60 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <MinusIcon className="size-3" />
                          </button>
                          <span className="w-5 text-center text-[12px] tabular-nums text-bone">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={t.details.increase}
                            onClick={() => setQuantity(line.id, line.quantity + 1)}
                            className="grid size-7 place-items-center rounded-full border border-line-soft text-bone transition-colors duration-200 hover:border-amber/60"
                          >
                            <PlusIcon className="size-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeLine(line.id)}
                          aria-label={`${t.order.remove} — ${product.name[locale]}`}
                          className="grid size-7 place-items-center rounded-full text-ash transition-colors duration-200 hover:text-ember"
                        >
                          <TrashIcon className="size-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 ? (
          <div className="border-t border-line-soft bg-[#0d0d0d] px-5 pb-5 pt-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[13px] text-smoke">{t.order.total}</span>
              <span className="font-display text-3xl tabular-nums text-bone">
                {formatPrice(total)}{' '}
                <span className="text-[11px] font-medium text-ash">
                  {t.hero.priceSuffix}
                </span>
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2.5 rounded-full bg-ember px-5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-amber"
                >
                  <WhatsAppIcon className="size-4" />
                  {t.order.whatsapp}
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-describedby="order-demo-note"
                  className="flex h-12 cursor-not-allowed items-center justify-center gap-2.5 rounded-full bg-ember/30 px-5 text-sm font-semibold text-void/70"
                >
                  <WhatsAppIcon className="size-4" />
                  {t.order.whatsapp}
                  <span className="rounded-full border border-void/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em]">
                    Demo
                  </span>
                </button>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full border border-line-soft text-[11px] font-medium text-bone transition-colors duration-300 hover:border-amber/50"
                >
                  <CopyIcon className="size-3.5" />
                  {copied ? t.order.copied : t.order.copy}
                </button>
                <button
                  type="button"
                  onClick={() => setShowPreview((value) => !value)}
                  aria-expanded={showPreview}
                  className="flex h-10 items-center justify-center rounded-full border border-line-soft px-4 text-[11px] font-medium text-smoke transition-colors duration-300 hover:border-line hover:text-bone"
                >
                  {t.order.messageNote}
                </button>
              </div>
            </div>

            {showPreview ? (
              <pre
                dir="auto"
                className="mt-3 max-h-44 overflow-auto whitespace-pre-wrap rounded-xl border border-line-soft bg-black/40 p-3 text-[11px] leading-relaxed text-smoke"
              >
                {message}
              </pre>
            ) : null}

            <p id="order-demo-note" className="mt-3 text-[10px] leading-relaxed text-ash">
              {t.order.demoNotice}
            </p>

            <button
              type="button"
              onClick={clear}
              className="mt-2 text-[10px] font-medium text-ash underline-offset-4 transition-colors duration-200 hover:text-ember hover:underline"
            >
              {t.order.clear}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
