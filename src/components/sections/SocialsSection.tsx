import { SOCIAL_LINKS } from "../../data/socials"
import { pageContainer, sectionY, sectionTitle } from "../../layout/patterns"
import { useLanguage } from "../../i18n/useLanguage"
import { Reveal } from "../Reveal"
import { GlowBox } from "../GlowBox"

const PLACEHOLDER_TILES = Array.from({ length: 8 }, (_, i) => i)

const SocialsSection = () => {
  const { t } = useLanguage()

  return (
    <section id="socials" className={`${sectionY} bg-brand-surface`}>
      <div className={`${pageContainer} max-w-5xl`}>
        <Reveal className="mb-10 text-center sm:mb-16">
          <h2 className={sectionTitle}>{t("socials.title")}</h2>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-brand-accent sm:text-base sm:tracking-[0.2em]">
            {t("socials.handle")}
          </p>
        </Reveal>

        <Reveal className="mb-10 grid grid-cols-2 gap-3 sm:mb-12 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
          {SOCIAL_LINKS.map((link) => (
            <GlowBox
              key={link.id}
              as="a"
              sectionId="socials"
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="section-link"
            >
              {link.label}
            </GlowBox>
          ))}
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3">
          {PLACEHOLDER_TILES.map((tile) => (
            <Reveal key={tile}>
              <div
                className="aspect-square bg-brand-surface-2"
                aria-hidden
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SocialsSection
