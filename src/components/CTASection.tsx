import { Link } from "react-router-dom"
import { pageContainer, sectionYCompact } from "../layout/patterns"
import { useLanguage } from "../i18n/useLanguage"
import { Reveal } from "./Reveal"

const CTASection = () => {
  const { t } = useLanguage()

  return (
    <section className={`${sectionYCompact} text-center`}>
      <div className={`${pageContainer} max-w-3xl space-y-5 sm:space-y-6 md:space-y-8`}>
        <Reveal>
          <h2 className="text-2xl font-light tracking-wide sm:text-3xl md:text-4xl lg:text-4xl">
            {t("cta.title")}
          </h2>
          <Link
            to="/contact"
            className="inline-flex mt-10 min-h-11 min-w-[8.5rem] items-center justify-center bg-neutral-900 px-6 py-2.5 text-sm text-white transition-colors hover:bg-neutral-800 sm:min-h-12 sm:px-8 sm:py-3 md:text-base"
          >
            {t("cta.button")}
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

export default CTASection
