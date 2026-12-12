import type { Category } from '@/types/menu'

/** DEMO DATA — replace with the real menu categories later. */
export const categories: Category[] = [
  {
    id: 'beef',
    name: { ar: 'برجر لحمة', en: 'Beef Burgers' },
    description: {
      ar: 'قطعيات لحمة متبّلة ومشوية على الجريل.',
      en: 'Seasoned beef patties, seared on the grill.',
    },
  },
  {
    id: 'plant',
    name: { ar: 'نباتي', en: 'Plant Based' },
    description: {
      ar: 'خيارات نباتية بدون أي لحوم.',
      en: 'Plant-based options with no meat.',
    },
  },
  {
    id: 'sides',
    name: { ar: 'أطباق جانبية', en: 'Sides' },
    description: {
      ar: 'بطاطس، حلقات بصل، وصوصات.',
      en: 'Fries, onion rings and dips.',
    },
  },
  {
    id: 'drinks',
    name: { ar: 'مشروبات', en: 'Drinks' },
    description: {
      ar: 'مشروبات باردة وساخنة.',
      en: 'Cold and hot drinks.',
    },
  },
]
