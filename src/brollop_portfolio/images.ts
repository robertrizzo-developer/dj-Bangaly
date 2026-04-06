export type StorySlug = "kevin-emilia" | "lova-markus"

function sortedUrls(modules: Record<string, string>): string[] {
  return Object.keys(modules)
    .sort((a, b) =>
      a.localeCompare(b, undefined, { sensitivity: "base", numeric: true }),
    )
    .map((key) => modules[key])
}

/** Match glob *keys* (stable paths); built asset URLs are hashed and must not be matched by filename. */
function pickUrlBySourceFilename(
  modules: Record<string, string>,
  filename: string,
  sortedKeys: string[],
): string {
  const key = sortedKeys.find((k) => k.endsWith(filename) || k.includes(`/${filename}`))
  if (key) return modules[key]!
  const first = sortedKeys[0]
  return first ? modules[first]! : ""
}

const editorialModules = import.meta.glob<string>(
  "../assets/optimized/editorialIntro/*.webp",
  { eager: true, import: "default" },
)

const homeHeroModules = import.meta.glob<string>(
  "../assets/optimized/hero/*.webp",
  { eager: true, import: "default" },
)

const kevinModules = import.meta.glob<string>(
  "../assets/optimized/featuresStories/Kevin och Emilia/JPEG/*.webp",
  { eager: true, import: "default" },
)

const lovaModules = import.meta.glob<string>(
  "../assets/optimized/featuresStories/LOVA_MARKUS_LEVERANS/*.webp",
  { eager: true, import: "default" },
)

const portfolioModules = import.meta.glob<string>(
  "../assets/optimized/portfolio/**/*.webp",
  { eager: true, import: "default" },
)

export const editorialIntroImages = sortedUrls(editorialModules)

/** Homepage full-bleed hero (first image in `hero/`, sorted by path). */
export const homeHeroImage = sortedUrls(homeHeroModules)[0] ?? ""

const kevinKeys = Object.keys(kevinModules).sort((a, b) =>
  a.localeCompare(b, undefined, { sensitivity: "base", numeric: true }),
)
const lovaKeys = Object.keys(lovaModules).sort((a, b) =>
  a.localeCompare(b, undefined, { sensitivity: "base", numeric: true }),
)

const kevinEmiliaImages = kevinKeys.map((k) => kevinModules[k]!)
const lovaMarkusImages = lovaKeys.map((k) => lovaModules[k]!)

/** Representative / hero frames (swap filenames here to change hero + home card). */
const KEVIN_HERO_FILE = "250830_KEVIN_EMILIA_5041.webp"
const LOVA_HERO_FILE = "250614_LOVA_MARKUS_322.webp"

export const storyHeroBySlug: Record<StorySlug, string> = {
  "kevin-emilia": pickUrlBySourceFilename(
    kevinModules,
    KEVIN_HERO_FILE,
    kevinKeys,
  ),
  "lova-markus": pickUrlBySourceFilename(
    lovaModules,
    LOVA_HERO_FILE,
    lovaKeys,
  ),
}

export const storyImagesBySlug: Record<StorySlug, string[]> = {
  "kevin-emilia": kevinEmiliaImages,
  "lova-markus": lovaMarkusImages,
}

export const portfolioImages = sortedUrls(portfolioModules)

export function galleryImagesForSlug(slug: StorySlug): string[] {
  const hero = storyHeroBySlug[slug]
  return storyImagesBySlug[slug].filter((src) => src !== hero)
}
