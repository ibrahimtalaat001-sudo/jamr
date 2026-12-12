import { useCallback, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLanguage } from '@/i18n/useLanguage'
import { markIntroSeen, prefersReducedMotion } from '@/lib/motion'

const SLAT_COUNT = 15

interface GarageDoorIntroProps {
  onDone: () => void
}

/**
 * Cinematic restaurant entrance: a metallic rolling shutter set into a dark
 * industrial facade. The shutter rolls up to reveal the hero that is already
 * rendered behind it, then the facade fades away.
 *
 * Safety: the intro is rendered by React only, so a JS failure means no intro
 * at all. A fail-safe timer and the skip button both complete it immediately.
 */
export function GarageDoorIntro({ onDone }: GarageDoorIntroProps) {
  const { t, locale } = useLanguage()

  const rootRef = useRef<HTMLDivElement>(null)
  const facadeRef = useRef<HTMLDivElement>(null)
  const doorwayRef = useRef<HTMLDivElement>(null)
  const shutterRef = useRef<HTMLDivElement>(null)
  const brandRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const rollerRef = useRef<HTMLDivElement>(null)
  const finished = useRef(false)

  const finish = useCallback(() => {
    if (finished.current) return
    finished.current = true
    markIntroSeen()
    document.body.style.overflow = ''
    onDone()
  }, [onDone])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) {
      finish()
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const reduced = prefersReducedMotion()
    let timeline: gsap.core.Timeline | undefined

    const failSafe = window.setTimeout(() => {
      timeline?.kill()
      finish()
    }, 7000)

    const ctx = gsap.context(() => {
      if (reduced) {
        timeline = gsap
          .timeline({ onComplete: finish })
          .to(root, { opacity: 0, duration: 0.35, delay: 0.55 })
        return
      }

      timeline = gsap
        .timeline({ onComplete: finish, defaults: { ease: 'power3.out' } })
        .from(brandRef.current, { opacity: 0, y: 18, duration: 0.7 })
        .from(
          brandRef.current?.querySelectorAll<HTMLElement>('[data-intro-line]') ?? [],
          { opacity: 0, y: 14, duration: 0.55, stagger: 0.09 },
          0.05,
        )
        .to({}, { duration: 0.45 })
        .addLabel('open')
        .to(
          brandRef.current,
          { opacity: 0, y: -22, duration: 0.4, ease: 'power2.in' },
          'open',
        )
        .to(
          glowRef.current,
          { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
          'open',
        )
        .to(
          rollerRef.current,
          { rotate: 720, duration: 1.2, ease: 'power2.inOut' },
          'open',
        )
        .to(
          shutterRef.current,
          { yPercent: -101, duration: 1.25, ease: 'power4.inOut' },
          'open',
        )
        .to(
          doorwayRef.current,
          { scale: 1.015, duration: 1.25, ease: 'power2.inOut' },
          'open',
        )
        .to(
          facadeRef.current,
          { opacity: 0, scale: 1.03, duration: 0.75, ease: 'power2.inOut' },
          'open+=0.85',
        )
        .to(root, { opacity: 0, duration: 0.45 }, 'open+=1.0')
    }, root)

    return () => {
      window.clearTimeout(failSafe)
      ctx.revert()
      timeline?.kill()
      document.body.style.overflow = previousOverflow
    }
  }, [finish])

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={t.intro.entering}
      className="fixed inset-0 z-[100] overflow-hidden bg-void"
    >
      <div ref={facadeRef} className="absolute inset-0">
        {/* Facade: brick columns around a central metallic doorway */}
        <div className="absolute inset-0 flex">
          <div aria-hidden="true" className="intro-brick w-[5vw] min-w-[20px] shrink-0 border-e border-black/70" />
          <div className="relative flex-1">
            <div aria-hidden="true" className="intro-brick absolute inset-x-0 top-0 h-[17vh]" />
            <div aria-hidden="true" className="intro-brick absolute inset-x-0 bottom-0 h-[8vh]" />
            <div className="absolute inset-x-0 bottom-[8vh] top-[17vh] px-[1.5vw]">
              <div
                ref={doorwayRef}
                className="relative h-full w-full origin-bottom overflow-hidden bg-[#0b0907] shadow-[inset_0_0_120px_rgba(0,0,0,0.9)]"
              >
                {/* Warm interior light that spills out as the door opens */}
                <div
                  ref={glowRef}
                  aria-hidden="true"
                  className="absolute inset-0 scale-110 opacity-0 [background:radial-gradient(80%_70%_at_50%_120%,rgba(255,138,0,0.55),rgba(255,138,0,0.12)_45%,transparent_72%)]"
                />

                <div ref={rollerRef} aria-hidden="true" className="intro-roller absolute inset-x-0 top-0 z-30 h-4" />

                <div
                  ref={shutterRef}
                  className="absolute inset-0 z-20 flex flex-col will-change-transform"
                >
                  {Array.from({ length: SLAT_COUNT }, (_, index) => (
                    <div key={index} className="intro-slat relative flex-1" />
                  ))}

                  <div aria-hidden="true" className="intro-sheen pointer-events-none absolute inset-0 z-10" />

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 z-20 h-[6%] border-t border-white/10 bg-[linear-gradient(180deg,#3a3a3e_0%,#191919_45%,#0a0a0a_100%)] shadow-[0_-10px_30px_rgba(0,0,0,0.6)]"
                  >
                    <span className="absolute left-1/2 top-1/2 h-1.5 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/50" />
                  </div>
                </div>

                <div className="absolute inset-0 z-40 grid place-items-center px-6">
                  <div ref={brandRef} className="text-center">
                    <p className="eyebrow text-[9px] text-amber/90 sm:text-[11px]">
                      {t.intro.label}
                    </p>
                    <p
                      data-intro-line
                      className={`mt-5 font-display leading-none text-bone ${
                        locale === 'ar'
                          ? 'text-[5.5rem] sm:text-[8rem]'
                          : 'text-[5rem] tracking-[0.06em] sm:text-[7.5rem]'
                      }`}
                    >
                      {locale === 'ar' ? t.intro.brand : t.intro.latin}
                    </p>
                    <div data-intro-line className="mt-5 flex items-center justify-center gap-3">
                      <span aria-hidden="true" className="h-px w-8 bg-ember/70" />
                      <span className="eyebrow text-[8px] text-smoke">{t.intro.entering}</span>
                      <span aria-hidden="true" className="h-px w-8 bg-ember/70" />
                    </div>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-50 shadow-[inset_0_40px_80px_rgba(0,0,0,0.75),inset_0_-40px_90px_rgba(0,0,0,0.85)]"
                />
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="intro-brick w-[5vw] min-w-[20px] shrink-0 border-s border-black/70" />
        </div>

        <div aria-hidden="true" className="intro-vignette pointer-events-none absolute inset-0" />
      </div>

      <button
        type="button"
        onClick={finish}
        className="absolute bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-line px-5 py-2 text-[11px] font-medium tracking-wide text-smoke transition-colors duration-300 hover:border-amber/60 hover:text-bone"
      >
        {t.intro.skip}
      </button>
    </div>
  )
}
