import { useMemo } from "react"
import { getImagesByFolder } from "../../assets/optimized/imageSources"
import { galleryContainer, pageContainer, sectionY, sectionTitle } from "../../layout/patterns"
import { useLanguage } from "../../i18n/useLanguage"
import { Reveal } from "../Reveal"
import { shuffleImages } from "../../utils/shuffleImages"

const GallerySection = () => {
  const { t } = useLanguage()
  const images = useMemo(
    () => shuffleImages(getImagesByFolder("portfolio")),
    [],
  )

  return (
    <section id="gallery" className={`${sectionY} bg-brand-bg`}>
      <div className={pageContainer}>
        <Reveal className="mb-12 text-center sm:mb-16">
          <h2 className={sectionTitle}>{t("gallery.title")}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-brand-muted sm:text-base">
            {t("gallery.subtitle")}
          </p>
        </Reveal>

        {images.length === 0 ? (
          <Reveal>
            <p className="text-center text-sm text-brand-muted">
              {t("gallery.emptyState")}
            </p>
          </Reveal>
        ) : (
          <div className={galleryContainer}>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 md:gap-4 lg:grid-cols-4">
              {images.map((src, i) => (
                <Reveal key={src}>
                  <div className="aspect-square overflow-hidden bg-brand-surface">
                    <img
                      src={src}
                      alt=""
                      loading={i < 4 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover transition-opacity duration-300 hover:opacity-80"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default GallerySection
