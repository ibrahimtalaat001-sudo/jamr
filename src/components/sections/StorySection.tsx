import { useLanguage } from '@/i18n/useLanguage'
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder'

export function StorySection() {
  const { t } = useLanguage()

  return (
    <section id="story" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12">
        <div data-reveal className="relative order-2 lg:order-1">
          <div
            aria-hidden="true"
            data-parallax="60"
            className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(255,138,0,0.1),transparent_68%)] blur-2xl"
          />
          <MediaPlaceholder
            label={t.sections.story.imageSlot}
            className="relative aspect-[4/3] w-full sm:aspect-[16/10]"
          />
        </div>

        <div data-reveal className="order-1 lg:order-2">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-ember" />
              <p className="eyebrow text-[9px] text-amber">{t.sections.story.eyebrow}</p>
            </div>
            <span className="rounded-full border border-amber/25 bg-amber/5 px-2.5 py-0.5 text-[9px] font-medium text-amber/90">
              {t.sections.story.badge}
            </span>
          </div>

          <h2 className="mt-4 text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] text-bone">
            {t.sections.story.title}
          </h2>

          <p className="mt-5 max-w-lg text-[13px] leading-relaxed text-smoke">
            {t.sections.story.body}
          </p>

          <blockquote className="mt-8 border-s-2 border-ember/60 ps-5">
            <p className="font-display text-xl leading-snug text-bone sm:text-2xl">
              {t.sections.story.quote}
            </p>
            <footer className="mt-2 text-[10px] tracking-wide text-ash">
              — {t.sections.story.note}
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
