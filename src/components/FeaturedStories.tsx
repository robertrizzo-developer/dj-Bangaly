import StoryCard from "./StoryCard"
import { storyHeroBySlug, type StorySlug } from "../brollop_portfolio/images"
import { storyTranslationKey } from "../i18n/storyMeta"
import { pageContainer, sectionY } from "../layout/patterns"
import { RevealStagger } from "./Reveal"

const featuredSlugs: StorySlug[] = ["kevin-emilia", "lova-markus"]

const FeaturedStories = () => {
  return (
    <section className={sectionY}>
      <div className={pageContainer}>
        <RevealStagger className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8 lg:gap-10 xl:gap-12">
          {featuredSlugs.map((slug) => {
            const prefix = storyTranslationKey(slug)
            return (
              <div
                key={slug}
                className="w-full min-w-0 py-2 sm:py-3 md:py-4"
              >
                <StoryCard
                  image={storyHeroBySlug[slug]}
                  titleKey={`${prefix}.title`}
                  coupleKey={`${prefix}.couple`}
                  slug={slug}
                  layout="featuredLarge"
                />
              </div>
            )
          })}
        </RevealStagger>
      </div>
    </section>
  )
}

export default FeaturedStories
