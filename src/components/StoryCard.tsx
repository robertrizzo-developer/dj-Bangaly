import { Link } from "react-router-dom"
import { useLanguage } from "../i18n/useLanguage"

export type StoryCardLayout = "default" | "featuredLarge" | "featuredCompact"

type StoryCardProps = {
  image: string
  titleKey: string
  coupleKey: string
  slug: string
  /** Homepage featured pair uses featuredLarge for both; compact/large for other layouts. */
  layout?: StoryCardLayout
}

/** Wrapper controls aspect and clipping; image fills via absolute inset. */
function frameClass(layout: StoryCardLayout): string {
  const base = "relative w-full overflow-hidden bg-neutral-100"
  switch (layout) {
    case "featuredLarge":
      return `${base} aspect-[4/5] sm:aspect-[3/4] md:aspect-[4/5]`
    case "featuredCompact":
      return `${base} aspect-[3/4] md:aspect-[5/6]`
    default:
      return `${base} aspect-[3/4] sm:aspect-[4/5]`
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
      <div className={frameClass(layout)}>
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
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
