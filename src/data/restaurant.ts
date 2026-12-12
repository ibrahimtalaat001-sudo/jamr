import type { RestaurantConfig } from '@/types/menu'

/**
 * Central restaurant configuration.
 * All contact details are intentionally empty until JAMR provides them —
 * nothing here is real business information.
 */
export const restaurant: RestaurantConfig = {
  name: { ar: 'جمر', en: 'JAMR' },
  shortName: { ar: 'جمر', en: 'JAMR' },
  currency: 'EGP',
  whatsapp: '',
  phone: '',
  address: { ar: '', en: '' },
  workingHours: { ar: '', en: '' },
  social: {
    instagram: '',
    facebook: '',
    tiktok: '',
  },
  demoMode: true,
}

export const restaurantCopy = {
  tagline: {
    ar: 'تجربة برجر سينمائية',
    en: 'A cinematic burger experience',
  },
} as const
