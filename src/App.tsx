import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { GarageDoorIntro } from '@/components/intro/GarageDoorIntro'
import { HeroSection } from '@/components/sections/HeroSection'
import { Marquee } from '@/components/sections/Marquee'
import { SignatureSection } from '@/components/sections/SignatureSection'
import { StorySection } from '@/components/sections/StorySection'
import { IngredientSection } from '@/components/sections/IngredientSection'
import { MenuSection } from '@/components/sections/MenuSection'
import { FinalCtaSection } from '@/components/sections/FinalCtaSection'
import { OrderDrawer } from '@/components/order/OrderDrawer'
import { useLanguage } from '@/i18n/useLanguage'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export default function App() {
  const { t } = useLanguage()
  // The entrance plays on every page load (refresh), by design.
  const [showIntro, setShowIntro] = useState(true)

  useScrollReveal()

  return (
    <>
      {showIntro && <GarageDoorIntro onDone={() => setShowIntro(false)} />}

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ember focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-void"
      >
        {t.a11y.skipToContent}
      </a>

      <Navbar />

      <main id="main">
        <HeroSection />
        <Marquee />
        <SignatureSection />
        <StorySection />
        <IngredientSection />
        <MenuSection />
        <FinalCtaSection />
      </main>

      <Footer />
      <OrderDrawer />
    </>
  )
}
