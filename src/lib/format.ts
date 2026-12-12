/** Prices are demo values in EGP; keep the digits Latin for menu readability. */
export function formatPrice(value: number) {
  return value.toLocaleString('en-US', { maximumFractionDigits: 0 })
}
