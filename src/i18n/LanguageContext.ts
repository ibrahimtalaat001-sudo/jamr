import { createContext } from 'react'
import type { Locale } from '@/types/menu'
import type { Dictionary } from './translations'

export interface LanguageContextValue {
  locale: Locale
  dir: 'rtl' | 'ltr'
  t: Dictionary
  setLocale: (locale: Locale) => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
