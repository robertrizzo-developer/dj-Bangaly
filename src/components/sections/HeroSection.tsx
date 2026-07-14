import { homeHeroImage } from "../../assets/optimized/images"
import { useLanguage } from "../../i18n/useLanguage"
import { pageContainer } from "../../layout/patterns"
import { Reveal } from "../Reveal"

const HeroSection = () => {
  const { t } = useLanguage()

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-brand-bg pt-[calc(3.5rem+env(safe-area-inset-top,0px))]"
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

      <div className={`${pageContainer} relative z-10 py-16 text-center sm:py-24`}>
        <Reveal>
          <h1 className="text-[clamp(2.25rem,11vw,5rem)] font-bold uppercase leading-[1.05] tracking-[0.08em] text-brand-text sm:tracking-[0.14em] md:tracking-[0.2em]">
            Bangaly DJ
          </h1>
          <p className="mx-auto mt-5 max-w-[18rem] text-[0.7rem] font-semibold uppercase leading-relaxed tracking-[0.16em] text-brand-accent sm:mt-6 sm:max-w-none sm:text-sm sm:tracking-[0.28em] md:text-base md:tracking-[0.35em]">
            {t("hero.tagline")}
          </p>
        </Reveal>
      </div>

      <div className="absolute bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] left-1/2 z-10 -translate-x-1/2">
        <span className="text-caption text-brand-muted">{t("hero.scrollHint")}</span>
        <div className="mx-auto mt-2 h-8 w-px animate-pulse bg-brand-accent" />
      </div>
    </section>
  )
}

export default HeroSection
