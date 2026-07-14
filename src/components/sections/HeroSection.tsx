import { homeHeroImage } from "../../assets/optimized/images"
import { useLanguage } from "../../i18n/useLanguage"
import { pageContainer } from "../../layout/patterns"
import { Reveal } from "../Reveal"

const HeroSection = () => {
  const { t } = useLanguage()

  return (
    <section
      id="home"
      className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-brand-bg"
    >
      {homeHeroImage ? (
        <>
          <img
            src={homeHeroImage}
            alt=""
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-brand-bg/60" aria-hidden />
        </>
      ) : (
        <div
          className="absolute inset-0 bg-gradient-to-b from-brand-surface to-brand-bg"
          aria-hidden
        />
      )}

      <div className={`${pageContainer} relative z-10 py-24 text-center`}>
        <Reveal>
          <h1 className="text-5xl font-bold uppercase tracking-[0.2em] text-brand-text sm:text-6xl md:text-7xl lg:text-8xl">
            Bangaly DJ
          </h1>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.4em] text-brand-accent sm:text-sm md:text-base">
            {t("hero.tagline")}
          </p>
        </Reveal>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <span className="text-caption text-brand-muted">{t("hero.scrollHint")}</span>
        <div className="mx-auto mt-2 h-8 w-px animate-pulse bg-brand-accent" />
      </div>
    </section>
  )
}

export default HeroSection
