import { homeHeroImage } from "../brollop_portfolio/images"
import { useLanguage } from "../i18n/useLanguage"

const HeroIntro = () => {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-dvh w-full overflow-hidden bg-neutral-900">
      {homeHeroImage ? (
        <img
          src={homeHeroImage}
          alt=""
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : null}

      <div className="absolute inset-0 bg-black/20" aria-hidden />

      <div className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-4 text-center text-white md:px-6 lg:px-8">
        <div className="max-w-4xl space-y-3 sm:space-y-4">
          <h1 className="text-6xl font-light tracking-[0.2em] sm:text-5xl md:text-6xl text-white lg:text-7xl xl:text-8xl">
            Kolaco Rizzo
          </h1>
          <p className="text-s font-bold uppercase tracking-[0.35em] text-white/90 sm:text-sm md:text-base">
            {t("hero.tagline")}
          </p>
          <blockquote className="editorial-signature-quote !text-[#d4c5b0] pt-4 sm:pt-6">
            {t("hero.quote")}
          </blockquote>
        </div>
      </div>
    </section>
  )
}

export default HeroIntro
