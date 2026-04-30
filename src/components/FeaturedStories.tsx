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
        <RevealStagger className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-12 lg:gap-14 xl:gap-16">
          {featuredSlugs.map((slug) => {
            const prefix = storyTranslationKey(slug)
            return (
              <div
                key={slug}
                className="w-full min-w-0 py-4 sm:py-6 md:py-8"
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
