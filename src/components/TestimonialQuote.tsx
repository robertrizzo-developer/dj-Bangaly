import { pageContainer, sectionYCompact } from "../layout/patterns"
import { useLanguage } from "../i18n/useLanguage"
import { Reveal } from "./Reveal"

const TestimonialQuote = () => {
  const { t } = useLanguage()

  return (
    <section className={sectionYCompact}>
      <div className={`${pageContainer} max-w-3xl text-center`}>
        <Reveal>
          <blockquote className="font-serif text-lg font-light italic leading-relaxed text-neutral-700 sm:text-xl md:text-2xl lg:text-2xl xl:mx-auto xl:max-w-2xl">
            {t("testimonial.quote")}
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}

export default TestimonialQuote
