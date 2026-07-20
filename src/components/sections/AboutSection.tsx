import { pageContainer, sectionY, sectionTitle } from "../../layout/patterns"
import { useLanguage } from "../../i18n/useLanguage"
import { translations } from "../../i18n/translations"
import { Reveal } from "../Reveal"
import { GlowBox } from "../GlowBox"

const AboutSection = () => {
  const { locale } = useLanguage()
  const { title, intro, facts } = translations[locale].about

  return (
    <section id="about" className={`${sectionY} bg-brand-surface`}>
      <div className={`${pageContainer} max-w-5xl`}>
        <Reveal className="mb-8 text-center sm:mb-12">
          <h2 className={sectionTitle}>{title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-brand-muted sm:text-base">
            {intro}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((fact) => (
            <Reveal key={fact.label}>
              <GlowBox
                as="div"
                sectionId="about"
                className="border border-brand-border bg-brand-bg px-5 py-5 sm:px-6 sm:py-6"
              >
                <p className="text-caption text-brand-accent">{fact.label}</p>
                <p className="mt-2 text-base font-semibold leading-snug text-brand-text sm:text-lg">
                  {fact.value}
                </p>
              </GlowBox>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutSection
