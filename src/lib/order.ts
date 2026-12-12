import { products } from '@/data/products'
import { extras as allExtras } from '@/data/extras'
import { restaurant } from '@/data/restaurant'
import type { Extra, Locale, Product } from '@/types/menu'
import type { OrderLine } from '@/order/types'
import { formatPrice } from './format'
import { calculateItemTotal } from './pricing'

export function getProduct(productId: string): Product | undefined {
  return products.find((product) => product.id === productId)
}

export function getLineExtras(line: OrderLine): Extra[] {
  return line.extraIds
    .map((id) => allExtras.find((extra) => extra.id === id))
    .filter((extra): extra is Extra => Boolean(extra))
}

export function getLineTotal(line: OrderLine) {
  const product = getProduct(line.productId)
  if (!product) return 0
  return calculateItemTotal(product.price, getLineExtras(line), line.quantity)
}

export function getOrderTotal(lines: OrderLine[]) {
  return lines.reduce((total, line) => total + getLineTotal(line), 0)
}

export function getOrderCount(lines: OrderLine[]) {
  return lines.reduce((total, line) => total + line.quantity, 0)
}

export function currencyLabel(locale: Locale) {
  return locale === 'ar' ? 'ج.م' : 'EGP'
}

interface OrderMessageCopy {
  greeting: string
  total: string
  footer: string
}

/** Plain-text order summary — the body of the (demo) WhatsApp message. */
export function buildOrderMessage(
  lines: OrderLine[],
  locale: Locale,
  copy: OrderMessageCopy,
) {
  const currency = currencyLabel(locale)
  const rows = lines.map((line, index) => {
    const product = getProduct(line.productId)
    const name = product ? product.name[locale] : line.productId
    const chosen = getLineExtras(line)
    const extrasText =
      chosen.length > 0
        ? `\n${chosen.map((extra) => `   + ${extra.name[locale]}`).join('\n')}`
        : ''

    return `${index + 1}. ${name} × ${line.quantity}${extrasText}\n   ${formatPrice(
      getLineTotal(line),
    )} ${currency}`
  })

  return [
    copy.greeting,
    '',
    rows.join('\n\n'),
    '',
    `${copy.total}: ${formatPrice(getOrderTotal(lines))} ${currency}`,
    '',
    copy.footer,
  ].join('\n')
}

/**
 * Returns null while the restaurant number is missing — the send action stays
 * disabled and clearly labelled as a demo until a real number is configured.
 */
export function getWhatsAppHref(message: string) {
  const digits = restaurant.whatsapp.replace(/\D/g, '')
  if (!digits || restaurant.demoMode) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
