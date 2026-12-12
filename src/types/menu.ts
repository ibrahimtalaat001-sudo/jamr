export type Locale = 'ar' | 'en'

/** Every user-facing string from the data layer carries both languages. */
export type Localized = Record<Locale, string>

export interface Category {
  id: string
  name: Localized
  description: Localized
}

export interface Extra {
  id: string
  name: Localized
  price: number
}

export interface Product {
  id: string
  name: Localized
  description: Localized
  price: number
  categoryId: string
  /** Transparent product shot. Empty until the real photography is provided. */
  image: string | null
  /** All menu content in this build is temporary sample data. */
  isDemo: boolean
  tag?: Localized
}

export interface SocialLinks {
  instagram: string
  facebook: string
  tiktok: string
}

export interface RestaurantConfig {
  name: Localized
  shortName: Localized
  currency: string
  whatsapp: string
  phone: string
  address: Localized
  workingHours: Localized
  social: SocialLinks
  /** When true the WhatsApp ordering action stays disabled and clearly marked as a demo. */
  demoMode: boolean
}
