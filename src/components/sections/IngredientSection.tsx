import { useLanguage } from '@/i18n/useLanguage'

export function IngredientSection() {
  const { t } = useLanguage()

  return (
    <section id="ingredients" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-12">
        <div data-reveal>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-ember" />
            <p className="eyebrow text-[9px] text-amber">
              {t.sections.ingredients.eyebrow}
            </p>
          </div>
          <h2 className="mt-4 text-[clamp(2.1rem,4.6vw,3.8rem)] uppercase leading-[0.92] text-bone">
            {t.sections.ingredients.title}
          </h2>
          <p className="mt-5 max-w-xl text-[13px] leading-relaxed text-smoke">
            {t.sections.ingredients.body}
          </p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber/20 bg-amber/5 px-3 py-1.5 text-[10px] text-amber/90">
            <span aria-hidden="true" className="size-1 rounded-full bg-amber" />
            {t.sections.ingredients.note}
          </p>
        </div>

        <ol className="border-t border-line-soft">
          {t.sections.ingredients.items.map((item, index) => (
            <li
              key={item.title}
              data-reveal
              className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-b border-line-soft py-6 sm:gap-x-8 sm:py-7"
            >
              <span className="eyebrow pt-1 text-[10px] tabular-nums text-ember">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-xl leading-tight text-bone sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-md text-[12.5px] leading-relaxed text-ash">
                  {item.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
