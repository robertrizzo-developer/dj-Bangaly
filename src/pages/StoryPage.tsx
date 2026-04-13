import { useMemo } from "react"
import { useParams } from "react-router-dom"
import { getImagesByFolder, type StorySlug } from "../brollop_portfolio/imageSources"
import { storyHeroBySlug, storyImagesBySlug } from "../brollop_portfolio/images"
import { useLanguage } from "../i18n/useLanguage"
import { storyTranslationKey } from "../i18n/storyMeta"
import { pageContainer, belowNav, sectionY } from "../layout/patterns"
import { OptimizedImage } from "../components/OptimizedImage"
import { Reveal } from "../components/Reveal"
import { StoryBackControl } from "../components/story/StoryBackControl"
import { shuffleImages } from "../utils/shuffleImages"

function isStorySlug(s: string | undefined): s is StorySlug {
  return s === "kevin-emilia" || s === "lova-markus"
}

/** Editorial mosaic: varied spans and aspects; images use object-contain in cells. */
function storyGalleryCellClass(index: number): string {
  const r = index % 8
  const patterns = [
    "md:col-span-7 aspect-[3/4]",
    "md:col-span-5 aspect-[5/4]",
    "md:col-span-5 aspect-[3/4]",
    "md:col-span-7 aspect-[3/2]",
    "md:col-span-4 aspect-square",
    "md:col-span-4 aspect-[4/5]",
    "md:col-span-4 aspect-[3/2]",
    "md:col-span-12 aspect-[12/5]",
  ]
  return `relative overflow-hidden ${patterns[r] ?? patterns[0]}`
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
          className={`${pageContainer} ${belowNav} py-16 text-center text-neutral-600`}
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
          <h1 className="max-w-4xl text-3xl font-light leading-tight tracking-wide sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
            {title}
          </h1>

          <p className="mt-3 text-xs tracking-[0.2em] text-white/90 sm:mt-4 sm:text-sm md:text-base">
            {couple}
          </p>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-12 md:py-14">
        <div className={pageContainer}>
          <Reveal>
            <p className="mx-auto max-w-2xl text-center text-lg leading-relaxed text-neutral-700 sm:text-xl md:text-2xl">
              {intro}
            </p>
          </Reveal>
        </div>
      </section>

      <section className={`${sectionY} bg-neutral-50`}>
        <div className={`${pageContainer} max-w-6xl`}>
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12 md:gap-6 lg:gap-8">
            {gallery.map((src, galleryIndex) => (
              <div
                key={`${galleryIndex}-${src}`}
                className={storyGalleryCellClass(galleryIndex)}
              >
                <OptimizedImage
                  src={src}
                  alt=""
                  wrapperClassName="absolute inset-0 overflow-hidden"
                  className=""
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}

export default StoryPage
