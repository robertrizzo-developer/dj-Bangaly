import { pageContainer, sectionYCompact } from "../../layout/patterns"
import { useLanguage } from "../../i18n/useLanguage"
import { Reveal } from "../Reveal"

const ProcessSteps = () => {
  const { t } = useLanguage()

  const steps = [
    { titleKey: "priser.steps.s1t", bodyKey: "priser.steps.s1d" },
    { titleKey: "priser.steps.s2t", bodyKey: "priser.steps.s2d" },
    { titleKey: "priser.steps.s3t", bodyKey: "priser.steps.s3d" },
    { titleKey: "priser.steps.s4t", bodyKey: "priser.steps.s4d" },
  ] as const

  return (
    <section className={`${sectionYCompact} pb-12 sm:pb-16 md:pb-20 lg:pb-24`}>
      <div className={`${pageContainer} max-w-2xl space-y-8 sm:space-y-9 md:space-y-10 lg:max-w-3xl`}>
        {steps.map(({ titleKey, bodyKey }) => (
          <Reveal key={titleKey}>
            <div className="space-y-2 text-center sm:text-left">
              <h3 className="text-base font-light sm:text-lg">
                {t(titleKey)}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
                {t(bodyKey)}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default ProcessSteps
