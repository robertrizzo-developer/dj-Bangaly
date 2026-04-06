import { Link } from "react-router-dom"
import { useLanguage } from "../i18n/useLanguage"

export type StoryCardLayout = "default" | "featuredLarge" | "featuredCompact"

type StoryCardProps = {
  image: string
  titleKey: string
  coupleKey: string
  slug: string
  /** Featured homepage: asymmetric frames without fixed min-heights. */
  layout?: StoryCardLayout
}

function imageFrameClass(layout: StoryCardLayout): string {
  switch (layout) {
    case "featuredLarge":
      return "aspect-[4/5] w-full object-cover object-center sm:aspect-[3/4] md:aspect-[4/5]"
    case "featuredCompact":
      return "aspect-[3/4] w-full object-cover object-center md:aspect-[5/6]"
    default:
      return "aspect-[3/4] w-full object-cover object-center sm:aspect-[4/5]"
  }
}

const StoryCard = ({
  image,
  titleKey,
  coupleKey,
  slug,
  layout = "default",
}: StoryCardProps) => {
  const { t } = useLanguage()
  const title = t(titleKey)

  return (
    <div className="space-y-4 md:space-y-5">
      <div className="relative w-full overflow-hidden bg-neutral-100">
        <Link
        to={`/stories/${slug}`}
          className="inline-flex min-h-11 items-center justify-center text-sm underline underline-offset-4 transition-opacity hover:opacity-70 sm:min-h-0">
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className={imageFrameClass(layout)}
        />
        </Link>
      </div>

      <div className="space-y-2 text-center md:space-y-3">
        <h3 className="text-lg font-light tracking-wide sm:text-xl md:text-2xl">
          {title}
        </h3>

        <p className="text-caption">{t(coupleKey)}</p>

        <Link
          to={`/stories/${slug}`}
          className="inline-flex min-h-11 items-center justify-center text-sm underline underline-offset-4 transition-opacity hover:opacity-70 sm:min-h-0"
        >
          {t("storyCard.viewStory")}
        </Link>
      </div>
    </div>
  )
}

export default StoryCard
