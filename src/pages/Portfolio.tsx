import { useMemo } from "react"
import ImageGrid from "../components/gallery/ImageGrid"
import { getImagesByFolder } from "../brollop_portfolio/imageSources"
import { useLanguage } from "../i18n/useLanguage"
import { belowNav, pageContainer } from "../layout/patterns"
import { Reveal } from "../components/Reveal"
import { shuffleImages } from "../utils/shuffleImages"

const Portfolio = () => {
  const { t } = useLanguage()
  const images = useMemo(
    () => shuffleImages(getImagesByFolder("portfolio")),
    [],
  )

  return (
    <>
      <section className={`${belowNav} pb-8 md:pb-10`}>
        <div className={`${pageContainer} max-w-3xl text-center`}>
          <Reveal>
            <h1 className="text-3xl font-light tracking-wide sm:text-4xl md:text-5xl">
              {t("portfolio.title")}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:mt-4 sm:text-base md:text-lg">
              {t("portfolio.subtitle")}
            </p>
          </Reveal>
        </div>
      </section>
      <ImageGrid images={images} />
    </>
  )
}

export default Portfolio
