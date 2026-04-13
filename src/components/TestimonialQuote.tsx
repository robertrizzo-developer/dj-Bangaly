import { pageContainer, sectionYCompact } from "../layout/patterns"
import { useLanguage } from "../i18n/useLanguage"
import { Reveal } from "./Reveal"

const TestimonialQuote = () => {
  const { t } = useLanguage()

  return (
    <section className={sectionYCompact}>
      <div className={`${pageContainer} max-w-3xl text-center`}>
        <Reveal>
          <blockquote className="editorial-quote testimonial-quote xl:mx-auto xl:max-w-2xl">
            {t("testimonial.quote")}
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}

export default TestimonialQuote
