import ServicesOverview from "../components/services/ServicesOverview"
import ProcessSteps from "../components/services/ProcessSteps"
import { PricingSection } from "../components/pricing/PricingSection"
import { PRICING_PACKAGES } from "../data/pricing"
import { pageContainer, sectionY } from "../layout/patterns"
import { useLanguage } from "../i18n/useLanguage"

const Priser = () => {
  const { locale, t } = useLanguage()

  return (
    <>
      <ServicesOverview />
      <section
        className={`${sectionY} bg-kp-page`}
        aria-label={t("priser.title")}
      >
        <div className={`${pageContainer} max-w-4xl`}>
          {PRICING_PACKAGES.map((pkg) => (
            <PricingSection
              key={pkg.id}
              pkg={pkg}
              locale={locale}
              bookLabel={t("priser.bookPackage")}
              requestCustomLabel={t("priser.requestCustom")}
            />
          ))}
        </div>
      </section>
      <ProcessSteps />
    </>
  )
}

export default Priser
