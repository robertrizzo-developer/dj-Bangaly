import type { StorySlug } from "../brollop_portfolio/images"

/** Translation path prefix for story copy (titles, couple line, intro). */
export function storyTranslationKey(slug: StorySlug): string {
  return slug === "kevin-emilia"
    ? "stories.kevinEmilia"
    : "stories.lovaMarkus"
}
