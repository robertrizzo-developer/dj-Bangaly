import { SOCIAL_LINKS } from "../../data/socials"
import { pageContainer, sectionY, sectionTitle } from "../../layout/patterns"
import { useLanguage } from "../../i18n/useLanguage"
import { Reveal } from "../Reveal"

const PLACEHOLDER_TILES = Array.from({ length: 8 }, (_, i) => i)

const SocialsSection = () => {
  const { t } = useLanguage()

  return (
    <section id="socials" className={`${sectionY} bg-brand-surface`}>
      <div className={`${pageContainer} max-w-5xl`}>
        <Reveal className="mb-12 text-center sm:mb-16">
          <h2 className={sectionTitle}>{t("socials.title")}</h2>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-brand-accent">
            {t("socials.handle")}
          </p>
        </Reveal>

        <Reveal className="mb-12 flex flex-wrap items-center justify-center gap-4">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold uppercase tracking-[0.2em] text-brand-text transition-colors hover:text-brand-accent sm:text-sm"
            >
              {link.label}
            </a>
          ))}
        </Reveal>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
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
