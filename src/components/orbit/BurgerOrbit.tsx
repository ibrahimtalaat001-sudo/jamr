import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import gsap from 'gsap'
import type { Product } from '@/types/menu'
import { useLanguage } from '@/i18n/useLanguage'
import { formatPrice } from '@/lib/format'
import { prefersReducedMotion } from '@/lib/motion'
import { ArrowIcon } from '@/components/ui/icons'
import { OrbitBurger } from './OrbitBurger'

/** Horizontal pixels → radians. Tuned so one screen-width drag ≈ one full turn. */
const RAD_PER_PX = 0.0075
/** Cap how far a fling can travel, in orbit steps. */
const MAX_FLING_STEPS = 3

const mod = (value: number, base: number) => ((value % base) + base) % base

interface BurgerOrbitProps {
  products: Product[]
  onOpenProduct: (product: Product) => void
  onInteract?: () => void
}

/**
 * Mathematical burger orbit.
 *
 * Every burger is placed on an ellipse:
 *   x = cx + rx * sin(θ), y = cy + ry * cos(θ), depth = (cos θ + 1) / 2
 * so the maths — not a slider — decides position, scale and stacking.
 *
 * Interaction: pointer/touch drag with momentum + snapping, prev/next,
 * pagination dots, arrow keys, Home/End. The component keeps its own rotation
 * state, so opening product details never resets the orbit.
 */
export function BurgerOrbit({
  products,
  onOpenProduct,
  onInteract,
}: BurgerOrbitProps) {
  const { locale, t } = useLanguage()
  const count = products.length
  const step = useMemo(() => (Math.PI * 2) / Math.max(1, count), [count])

  const [selected, setSelected] = useState(0)
  const [dragging, setDragging] = useState(false)

  const stageRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const sizeRef = useRef({ w: 0, h: 0 })
  const rotationRef = useRef(0)
  const selectedRef = useRef(0)
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const proxyRef = useRef({ value: 0 })
  const dragRef = useRef<{
    id: number
    startX: number
    startRotation: number
    lastX: number
    lastTime: number
    velocity: number
    distance: number
  } | null>(null)
  const suppressClickRef = useRef(false)

  /** Write the current rotation to the DOM. Called on drag + every tween frame. */
  const applyLayout = useCallback(
    (rotation: number) => {
      const size = sizeRef.current
      if (!size.w || !size.h) return

      const cx = size.w / 2
      const cy = size.h * 0.44
      const rx = size.w * 0.33
      const ry = size.h * 0.22

      for (let index = 0; index < count; index += 1) {
        const node = itemRefs.current[index]
        if (!node) continue

        const angle = rotation + index * step
        const cos = Math.cos(angle)
        const sin = Math.sin(angle)
        const x = cx + rx * sin
        const y = cy + ry * cos
        const depth = (cos + 1) / 2

        const scale = 0.34 + 0.66 * Math.pow(depth, 1.15)
        const opacity = 0.3 + 0.7 * depth
        const brightness = 0.66 + 0.34 * depth

        node.style.transform =
          `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) ` +
          `translate(-50%, -50%) scale(${scale.toFixed(4)})`
        node.style.opacity = opacity.toFixed(3)
        node.style.zIndex = String(Math.round(depth * 100))
        node.style.filter = `brightness(${brightness.toFixed(3)})`
      }

      if (ringRef.current) {
        ringRef.current.style.width = `${rx * 2}px`
        ringRef.current.style.height = `${ry * 2}px`
        ringRef.current.style.left = `${cx - rx}px`
        ringRef.current.style.top = `${cy - ry}px`
      }

      if (glowRef.current) {
        glowRef.current.style.width = `${rx * 2.8}px`
        glowRef.current.style.height = `${ry * 2.3}px`
        glowRef.current.style.left = `${cx - rx * 1.4}px`
        glowRef.current.style.top = `${cy - ry * 1.15 + size.h * 0.06}px`
      }
    },
    [count, step],
  )

  const syncSelected = useCallback(() => {
    const next = mod(Math.round(-rotationRef.current / step), count)
    if (next !== selectedRef.current) {
      selectedRef.current = next
      setSelected(next)
    }
  }, [count, step])

  const animateTo = useCallback(
    (target: number, duration = 0.7) => {
      tweenRef.current?.kill()

      if (prefersReducedMotion()) {
        rotationRef.current = target
        applyLayout(target)
        syncSelected()
        return
      }

      const proxy = proxyRef.current
      proxy.value = rotationRef.current
      const distance = Math.abs(target - proxy.value)

      tweenRef.current = gsap.to(proxy, {
        value: target,
        duration: Math.min(duration, 0.28 + distance * 0.13),
        ease: 'power3.out',
        overwrite: true,
        onUpdate: () => {
          rotationRef.current = proxy.value
          applyLayout(proxy.value)
          syncSelected()
        },
        onComplete: () => {
          rotationRef.current = target
          applyLayout(target)
          syncSelected()
        },
      })
    },
    [applyLayout, syncSelected],
  )

  const nearestSnap = useCallback(
    () => Math.round(rotationRef.current / step) * step,
    [step],
  )

  const stepBy = useCallback(
    (direction: number) => {
      onInteract?.()
      animateTo(nearestSnap() - direction * step, 0.6)
    },
    [animateTo, nearestSnap, onInteract, step],
  )

  const goTo = useCallback(
    (index: number) => {
      onInteract?.()
      const current = mod(Math.round(-rotationRef.current / step), count)
      let diff = mod(index - current + count / 2, count) - count / 2
      if (!Number.isFinite(diff)) diff = 0
      animateTo(nearestSnap() - diff * step, 0.75)
    },
    [animateTo, count, nearestSnap, onInteract, step],
  )

  const focusItem = useCallback((index: number) => {
    window.requestAnimationFrame(() => {
      itemRefs.current[index]?.focus({ preventScroll: true })
    })
  }, [])

  const registerRef = useCallback((index: number, node: HTMLButtonElement | null) => {
    itemRefs.current[index] = node
  }, [])

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      const nextKey = locale === 'ar' ? 'ArrowLeft' : 'ArrowRight'
      const prevKey = locale === 'ar' ? 'ArrowRight' : 'ArrowLeft'

      if (event.key === nextKey) {
        event.preventDefault()
        onInteract?.()
        animateTo(nearestSnap() - step, 0.6)
        focusItem(mod(selectedRef.current + 1, count))
      } else if (event.key === prevKey) {
        event.preventDefault()
        onInteract?.()
        animateTo(nearestSnap() + step, 0.6)
        focusItem(mod(selectedRef.current - 1, count))
      } else if (event.key === 'Home') {
        event.preventDefault()
        goTo(0)
        focusItem(0)
      } else if (event.key === 'End') {
        event.preventDefault()
        goTo(count - 1)
        focusItem(count - 1)
      }
    },
    [animateTo, count, focusItem, goTo, locale, nearestSnap, onInteract, step],
  )

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return

      tweenRef.current?.kill()
      suppressClickRef.current = false
      dragRef.current = {
        id: event.pointerId,
        startX: event.clientX,
        startRotation: rotationRef.current,
        lastX: event.clientX,
        lastTime: event.timeStamp,
        velocity: 0,
        distance: 0,
      }
      setDragging(true)
      onInteract?.()
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    [onInteract],
  )

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current
      if (!drag || drag.id !== event.pointerId) return

      const deltaX = event.clientX - drag.startX
      const deltaTime = Math.max(1, event.timeStamp - drag.lastTime)

      drag.distance = Math.max(drag.distance, Math.abs(deltaX))
      drag.velocity = (event.clientX - drag.lastX) / deltaTime
      drag.lastX = event.clientX
      drag.lastTime = event.timeStamp

      rotationRef.current = drag.startRotation + deltaX * RAD_PER_PX
      applyLayout(rotationRef.current)
      syncSelected()
    },
    [applyLayout, syncSelected],
  )

  const endDrag = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current
      if (!drag || drag.id !== event.pointerId) return

      dragRef.current = null
      setDragging(false)
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId)
      }

      if (drag.distance > 8) suppressClickRef.current = true

      const base = rotationRef.current
      const nearest = Math.round(base / step) * step

      if (drag.distance < 4) {
        animateTo(nearest, 0.55)
        return
      }

      const projected = base + drag.velocity * 160 * RAD_PER_PX
      const target = Math.min(
        base + MAX_FLING_STEPS * step,
        Math.max(base - MAX_FLING_STEPS * step, Math.round(projected / step) * step),
      )
      animateTo(target, 0.85)
    },
    [animateTo, step],
  )

  // Measure the stage and keep the ellipse in sync on resize.
  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const measure = () => {
      const rect = stage.getBoundingClientRect()
      sizeRef.current = { w: rect.width, h: rect.height }
      applyLayout(rotationRef.current)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [applyLayout])

  // Animate the selected product info whenever the choice changes.
  useEffect(() => {
    const node = infoRef.current
    if (!node || prefersReducedMotion()) return

    const tween = gsap.fromTo(
      node,
      { opacity: 0.15, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: true,
      },
    )
    return () => {
      tween.kill()
    }
  }, [selected])

  useEffect(() => {
    return () => {
      tweenRef.current?.kill()
    }
  }, [])

  const activeProduct = products[mod(selected, count)] ?? products[0]

  return (
    <div className="relative mx-auto w-full max-w-[min(94vw,660px)]">
      <div
        ref={stageRef}
        role="group"
        aria-roledescription="carousel"
        aria-label={t.orbit.label}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(event) => {
          if (suppressClickRef.current) {
            suppressClickRef.current = false
            event.preventDefault()
            event.stopPropagation()
          }
        }}
        style={{ touchAction: 'pan-y' }}
        className={`relative h-[clamp(280px,42vh,470px)] w-full touch-pan-y select-none rounded-[40%] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber/60 ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,138,0,0.2),rgba(255,138,0,0.04)_55%,transparent_72%)] blur-2xl"
        />

        <div
          ref={ringRef}
          aria-hidden="true"
          className="orbit-ring pointer-events-none absolute rounded-[50%]"
        />

        {products.map((product, index) => (
          <OrbitBurger
            key={product.id}
            product={product}
            locale={locale}
            index={index}
            selected={index === selected}
            onSelect={goTo}
            onOpen={onOpenProduct}
            registerRef={registerRef}
          />
        ))}
      </div>

      <div ref={infoRef} aria-live="polite" className="relative z-10 text-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="eyebrow text-[9px] text-amber">{t.hero.selectedLabel}</span>
          {activeProduct?.tag ? (
            <span className="rounded-full border border-line-soft px-2.5 py-0.5 text-[10px] text-smoke">
              {activeProduct.tag[locale]}
            </span>
          ) : null}
          <span className="rounded-full border border-amber/25 bg-amber/5 px-2.5 py-0.5 text-[9px] font-medium tracking-wide text-amber/90">
            {t.orbit.demo}
          </span>
        </div>

        <p className="mt-2 font-display text-[clamp(1.85rem,5vw,3rem)] leading-none text-bone">
          {activeProduct?.name[locale]}
        </p>

        <div className="mt-2.5 flex items-baseline justify-center gap-1.5">
          <span className="font-display text-2xl tabular-nums text-amber sm:text-[28px]">
            {activeProduct ? formatPrice(activeProduct.price) : ''}
          </span>
          <span className="text-[10px] font-medium tracking-wide text-ash">
            {t.hero.priceSuffix}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            if (activeProduct) onOpenProduct(activeProduct)
          }}
          className="mt-3 inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-[12px] font-medium text-bone transition-colors duration-300 hover:border-amber/60 hover:text-amber"
        >
          {t.orbit.details}
          <ArrowIcon className="size-3.5 rtl:-scale-x-100" />
        </button>
      </div>

      <div className="mt-5 flex items-center justify-center gap-4 sm:gap-6">
        <button
          type="button"
          aria-label={t.orbit.prev}
          onClick={() => stepBy(-1)}
          className="grid size-9 shrink-0 place-items-center rounded-full border border-line-soft text-smoke transition-colors duration-300 hover:border-amber/60 hover:text-amber"
        >
          <ArrowIcon className="size-4 rotate-180 rtl:rotate-0" />
        </button>

        <div className="flex items-center gap-2">
          {products.map((product, index) => (
            <button
              key={product.id}
              type="button"
              aria-label={product.name[locale]}
              aria-current={index === selected ? 'true' : undefined}
              onClick={() => goTo(index)}
              className="group grid size-6 place-items-center"
            >
              <span
                aria-hidden="true"
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === selected
                    ? 'w-6 bg-ember'
                    : 'w-2 bg-white/25 group-hover:bg-white/50'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label={t.orbit.next}
          onClick={() => stepBy(1)}
          className="grid size-9 shrink-0 place-items-center rounded-full border border-line-soft text-smoke transition-colors duration-300 hover:border-amber/60 hover:text-amber"
        >
          <ArrowIcon className="size-4 rtl:-scale-x-100" />
        </button>
      </div>
    </div>
  )
}
