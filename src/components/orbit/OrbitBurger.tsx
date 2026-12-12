import { memo } from 'react'
import type { Product } from '@/types/menu'
import type { Locale } from '@/types/menu'

interface OrbitBurgerProps {
  product: Product
  locale: Locale
  index: number
  selected: boolean
  onSelect: (index: number) => void
  onOpen: (product: Product) => void
  registerRef: (index: number, node: HTMLButtonElement | null) => void
}

/**
 * One burger on the orbit. Position, scale and depth are written imperatively
 * by <BurgerOrbit> on every frame, so this component only renders the markup.
 */
export const OrbitBurger = memo(function OrbitBurger({
  product,
  locale,
  index,
  selected,
  onSelect,
  onOpen,
  registerRef,
}: OrbitBurgerProps) {
  const label = product.name[locale]

  return (
    <button
      ref={(node) => registerRef(index, node)}
      type="button"
      data-orbit-item={index}
      aria-label={label}
      aria-pressed={selected}
      tabIndex={selected ? 0 : -1}
      onClick={() => {
        if (selected) {
          onOpen(product)
        } else {
          onSelect(index)
        }
      }}
      className="orbit-burger absolute left-0 top-0 w-[clamp(150px,20vw,270px)] origin-center will-change-transform focus-visible:outline-offset-8"
      style={{ transform: 'translate3d(-50%, -50%, 0) scale(0.4)' }}
    >
      <span className="relative block">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[12%] bottom-[4%] h-[18%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,138,0,0.32),transparent_70%)] blur-2xl"
        />
        {product.image ? (
          <img
            src={product.image}
            alt=""
            width={1100}
            height={1100}
            draggable={false}
            decoding="async"
            fetchPriority={index === 0 ? 'high' : 'auto'}
            className="relative w-full select-none drop-shadow-[0_32px_38px_rgba(0,0,0,0.55)]"
          />
        ) : (
          <span className="grid aspect-square w-full place-items-center rounded-full border border-line-soft text-[10px] text-ash">
            {label}
          </span>
        )}
        {selected ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[6%] rounded-full shadow-[0_0_90px_20px_rgba(255,138,0,0.18)]"
          />
        ) : null}
      </span>
    </button>
  )
})
