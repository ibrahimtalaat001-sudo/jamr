import type { Product } from '@/types/menu'

/**
 * Resolve a public asset against Vite's base path, so the build also works
 * under a sub-path such as GitHub Pages' /<repo>/ (dev keeps BASE_URL "/").
 */
const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

/**
 * DEMO MENU — every item below is sample content for the UI build.
 * None of it represents the real JAMR menu, prices or descriptions.
 *
 * Product shots are free-licence photos (see docs/ASSETS.md) with the
 * background removed locally. Replace both this file and the images in
 * `public/assets/burgers/` with the real brand photography before launch.
 */
const menu: Product[] = [
  {
    id: 'jamr-classic',
    name: { ar: 'كلاسيك جمر', en: 'JAMR Classic' },
    description: {
      ar: 'لحمة مشوية، جبنة شيدر سايحة، مخلل، وبصل، مع صوص جمر.',
      en: 'Grilled beef, melted cheddar, pickles, onion and JAMR sauce.',
    },
    price: 165,
    categoryId: 'beef',
    image: '/assets/burgers/jamr-classic.webp',
    isDemo: true,
    tag: { ar: 'الأكثر طلبًا', en: 'Most ordered' },
  },
  {
    id: 'double-smoke',
    name: { ar: 'دوبل سموك', en: 'Double Smoke' },
    description: {
      ar: 'قطعتين لحمة، جبنة مدخنة، بصل كراميل، وصوص باربكيو.',
      en: 'Two beef patties, smoked cheese, caramelized onion and BBQ sauce.',
    },
    price: 215,
    categoryId: 'beef',
    image: '/assets/burgers/double-smoke.webp',
    isDemo: true,
    tag: { ar: 'قطعتين لحمة', en: 'Double patty' },
  },
  {
    id: 'spicy-jamr',
    name: { ar: 'سبايسي جمر', en: 'Spicy JAMR' },
    description: {
      ar: 'لحمة متبّلة، جبنة، بيضة، خس وطماطم، مع صوص جمر الحار.',
      en: 'Seasoned beef, cheese, fried egg, lettuce and tomato with hot JAMR sauce.',
    },
    price: 185,
    categoryId: 'beef',
    image: '/assets/burgers/spicy-jamr.webp',
    isDemo: true,
    tag: { ar: 'حار', en: 'Spicy' },
  },
  {
    id: 'cheese-overload',
    name: { ar: 'تشيز أوفرلود', en: 'Cheese Overload' },
    description: {
      ar: 'لحمة مشوية مع موتزاريلا وجبنة شيدر وطماطم وخس.',
      en: 'Grilled beef with mozzarella, cheddar, tomato and lettuce.',
    },
    price: 195,
    categoryId: 'beef',
    image: '/assets/burgers/cheese-overload.webp',
    isDemo: true,
    tag: { ar: 'تلات أنواع جبنة', en: 'Triple cheese' },
  },
  {
    id: 'argentine',
    name: { ar: 'أرجنتين جمر', en: 'JAMR Argentine' },
    description: {
      ar: 'لحمة مشوية، خس وطماطم طازة، وصوص جمر.',
      en: 'Grilled beef, fresh lettuce and tomato, finished with JAMR sauce.',
    },
    price: 175,
    categoryId: 'beef',
    image: '/assets/burgers/argentine.webp',
    isDemo: true,
    tag: { ar: 'كلاسيك', en: 'Classic' },
  },
  {
    id: 'mushroom-swiss',
    name: { ar: 'مشروم سويس', en: 'Mushroom Swiss' },
    description: {
      ar: 'لحمة مشوية، مشروم مقلي بالزبدة، جبنة سويس، وصوص ثوم.',
      en: 'Grilled beef, butter-sautéed mushrooms, Swiss cheese and garlic sauce.',
    },
    price: 205,
    categoryId: 'beef',
    image: '/assets/burgers/mushroom-swiss.webp',
    isDemo: true,
  },
  {
    id: 'bbq-brisket',
    name: { ar: 'باربكيو بريسكيت', en: 'BBQ Brisket' },
    description: {
      ar: 'لحمة مفرومة مع بريسكيت مدخن، بصل مقرمش، وصوص باربكيو.',
      en: 'Ground beef with smoked brisket, crispy onion and BBQ sauce.',
    },
    price: 245,
    categoryId: 'beef',
    image: '/assets/burgers/bbq-brisket.webp',
    isDemo: true,
    tag: { ar: 'مدخن', en: 'Smoked' },
  },
  {
    id: 'plant-jamr',
    name: { ar: 'بلانت جمر', en: 'Plant JAMR' },
    description: {
      ar: 'قرص نباتي، جبنة نباتية، خس، طماطم، وصوص نباتي.',
      en: 'Plant-based patty, vegan cheese, lettuce, tomato and plant sauce.',
    },
    price: 145,
    categoryId: 'plant',
    image: '/assets/burgers/plant-jamr.webp',
    isDemo: true,
    tag: { ar: 'نباتي', en: 'Plant based' },
  },
  {
    id: 'fries',
    name: { ar: 'بطاطس مقرمشة', en: 'Crispy Fries' },
    description: {
      ar: 'بطاطس طازة مقطّعة يدويًا مع ملح البحر.',
      en: 'Hand-cut fresh potatoes with sea salt.',
    },
    price: 60,
    categoryId: 'sides',
    image: null,
    isDemo: true,
  },
  {
    id: 'onion-rings',
    name: { ar: 'حلقات بصل', en: 'Onion Rings' },
    description: {
      ar: 'حلقات بصل مقرمشة مع صوص جمر.',
      en: 'Crispy onion rings with JAMR dip.',
    },
    price: 75,
    categoryId: 'sides',
    image: null,
    isDemo: true,
  },
  {
    id: 'cola',
    name: { ar: 'كولا مثلجة', en: 'Iced Cola' },
    description: {
      ar: 'كوب كولا مثلج.',
      en: 'A chilled cup of cola.',
    },
    price: 35,
    categoryId: 'drinks',
    image: null,
    isDemo: true,
  },
  {
    id: 'lemon-mint',
    name: { ar: 'ليمون بالنعناع', en: 'Lemon Mint' },
    description: {
      ar: 'ليمون طازج مع نعناع وثلج.',
      en: 'Fresh lemon with mint and ice.',
    },
    price: 45,
    categoryId: 'drinks',
    image: null,
    isDemo: true,
  },
]

export const products: Product[] = menu.map((product) => ({
  ...product,
  image: product.image ? withBase(product.image) : null,
}))

/**
 * The five burgers that live on the hero orbit.
 *
 * The five supplied art files were byte-identical, so the orbit currently uses
 * the same temporary image for these five slots (see scripts/import-user-burgers.py
 * and docs/ASSETS.md). Replace the five WebPs in public/assets/burgers/ with the
 * real shots and the orbit updates without any code change.
 */
const ORBIT_IDS = [
  'jamr-classic',
  'double-smoke',
  'spicy-jamr',
  'cheese-overload',
  'argentine',
] as const

export const orbitProducts = ORBIT_IDS.map((id) =>
  products.find((product) => product.id === id),
).filter((product): product is Product => Boolean(product))
