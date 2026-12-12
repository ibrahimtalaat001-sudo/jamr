import type { Extra } from '@/types/menu'

/**
 * The single pricing function used by the product panel and the order list.
 * Base price + chosen extras, multiplied by quantity.
 */
export function calculateItemTotal(
  basePrice: number,
  selectedExtras: Pick<Extra, 'price'>[],
  quantity: number,
) {
  const extrasTotal = selectedExtras.reduce((sum, extra) => sum + extra.price, 0)
  return (basePrice + extrasTotal) * Math.max(1, Math.floor(quantity))
}
