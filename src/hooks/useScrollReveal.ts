import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/lib/motion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Site-wide entrance + parallax layer.
 * - Every `[data-reveal]` element fades/slides in once when it enters view.
 * - `[data-parallax]` elements drift slightly with the scroll.
 * Everything is wrapped in a gsap.context so it is fully reverted on unmount.
 */
export function useScrollReveal() {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const revealItems = gsap.utils.toArray<HTMLElement>('[data-reveal]')
      gsap.set(revealItems, { opacity: 0, y: 34 })

      ScrollTrigger.batch(revealItems, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.08,
            overwrite: true,
          }),
      })

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
        const amount = Number(element.dataset.parallax ?? 40)
        gsap.fromTo(
          element,
          { y: -amount / 2 },
          {
            y: amount / 2,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          },
        )
      })

      ScrollTrigger.refresh()
    })

    return () => ctx.revert()
  }, [])
}
