import { firstSectionBelowNav, pageContainer } from "../../layout/patterns"
import { useLanguage } from "../../i18n/useLanguage"
import { Reveal } from "../Reveal"

const ServicesOverview = () => {
  const { t } = useLanguage()

  return (
    <section className={`${firstSectionBelowNav} text-center`}>
      <div className={`${pageContainer} max-w-3xl space-y-3 sm:space-y-4 md:space-y-5`}>
        <Reveal>
          <h1 className="text-3xl font-light tracking-wide sm:text-4xl md:text-5xl lg:text-5xl">
            {t("priser.title")}
          </h1>
          <p className="text-sm leading-relaxed text-neutral-600 sm:text-base md:text-lg">
            {t("priser.subtitle")}
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export default ServicesOverview
