import type { Extra } from '@/types/menu'

/**
 * DEMO DATA — prices in Egyptian Pounds, used for the customization UI only.
 * Replace with the real extras list before launch.
 */
export const extras: Extra[] = [
  {
    id: 'extra-cheese',
    name: { ar: 'جبنة شيدر إضافية', en: 'Extra Cheddar' },
    price: 20,
  },
  {
    id: 'extra-patty',
    name: { ar: 'قطعة لحمة إضافية', en: 'Extra Beef Patty' },
    price: 45,
  },
  {
    id: 'bacon',
    name: { ar: 'شرائح بيكون', en: 'Bacon Strips' },
    price: 30,
  },
  {
    id: 'special-sauce',
    name: { ar: 'الصوص الخاص', en: 'Special Sauce' },
    price: 15,
  },
  {
    id: 'jalapenos',
    name: { ar: 'هالبينو', en: 'Jalapeños' },
    price: 10,
  },
]
