import { useMemo } from "react"
import { useParams } from "react-router-dom"
import { getImagesByFolder, type StorySlug } from "../brollop_portfolio/imageSources"
import { storyHeroBySlug, storyImagesBySlug } from "../brollop_portfolio/images"
import { useLanguage } from "../i18n/useLanguage"
import { storyTranslationKey } from "../i18n/storyMeta"
import { GalleryGrid } from "../components/gallery/GalleryGrid"
import { pageContainer, galleryContainer, belowNav, sectionY } from "../layout/patterns"
import { Reveal } from "../components/Reveal"
import { StoryBackControl } from "../components/story/StoryBackControl"
import { shuffleImages } from "../utils/shuffleImages"

function isStorySlug(s: string | undefined): s is StorySlug {
  return s === "kevin-emilia" || s === "lova-markus"
}

const StoryPage = () => {
  const { slug } = useParams()
  const { t } = useLanguage()

  const shuffledGallery = useMemo(() => {
    if (!isStorySlug(slug)) return []
    return shuffleImages(getImagesByFolder(slug))
  }, [slug])

  if (!isStorySlug(slug) || !storyImagesBySlug[slug].length) {
    return (
      <>
        <StoryBackControl />
        <div
          className={`${pageContainer} ${belowNav} py-16 text-center text-kp-muted`}
        >
          {t("storyNotFound")}
        </div>
      </>
    )
  }

  const prefix = storyTranslationKey(slug)
  const title = t(`${prefix}.title`)
  const couple = t(`${prefix}.couple`)
  const intro = t(`${prefix}.intro`)
  const heroSrc = storyHeroBySlug[slug]
  const gallery = shuffledGallery

  return (
    <article>
      <StoryBackControl />
      <section className="relative min-h-[min(100dvh,56rem)] w-full sm:min-h-dvh">
        <img
          src={heroSrc}
          alt=""
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/25 px-4 text-center text-white sm:px-6 md:px-8">
          <h1 className="max-w-4xl text-3xl font-light leading-tight tracking-wide text-white sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
            {title}
          </h1>

          <p className="mt-3 text-xs tracking-[0.2em] text-white sm:mt-4 sm:text-sm md:text-base">
            {couple}
          </p>
        </div>
      </section>

      <section className="bg-kp-page py-10 sm:py-12 md:py-14">
        <div className={pageContainer}>
          <Reveal>
            <p className="mx-auto max-w-2xl text-center text-lg leading-relaxed text-kp-body sm:text-xl md:text-2xl">
              {intro}
            </p>
          </Reveal>
        </div>
      </section>

      <section className={`${sectionY} bg-kp-wash`}>
        <div className={galleryContainer}>
          <GalleryGrid images={gallery} />
        </div>
      </section>
    </article>
  )
}

export default StoryPage
