export type StorySlug = "kevin-emilia" | "lova-markus"

function sortedUrls(modules: Record<string, string>): string[] {
  return Object.keys(modules)
    .sort((a, b) =>
      a.localeCompare(b, undefined, { sensitivity: "base", numeric: true }),
    )
    .map((key) => modules[key]!)
}

function pickUrlBySourceFilename(
  modules: Record<string, string>,
  filename: string,
  sortedKeys: string[],
): string {
  const key = sortedKeys.find(
    (k) => k.endsWith(filename) || k.includes(`/${filename}`),
  )
  if (key) return modules[key]!
  const first = sortedKeys[0]
  return first ? modules[first]! : ""
}

const editorialModules = import.meta.glob<string>(
  "./editorialIntro/*.{webp,jpg,jpeg,png,JPG,JPEG,PNG}",
  { eager: true, import: "default" },
)

const homeHeroModules = import.meta.glob<string>(
  "./hero/*.{webp,jpg,jpeg,png,JPG,JPEG,PNG}",
  { eager: true, import: "default" },
)

const kevinModules = import.meta.glob<string>(
  "./featuresStories/kevin-emilia/**/*.{webp,jpg,jpeg,png,JPG,JPEG,PNG}",
  { eager: true, import: "default" },
)

const lovaModules = import.meta.glob<string>(
  "./featuresStories/lova-markus/**/*.{webp,jpg,jpeg,png,JPG,JPEG,PNG}",
  { eager: true, import: "default" },
)

const portfolioModules = import.meta.glob<string>(
  "./portfolio/**/*.{webp,jpg,jpeg,png,JPG,JPEG,PNG}",
  { eager: true, import: "default" },
)

export const editorialIntroImages = sortedUrls(editorialModules)

export const homeHeroImage = sortedUrls(homeHeroModules)[0] ?? ""

const kevinKeys = Object.keys(kevinModules).sort((a, b) =>
  a.localeCompare(b, undefined, { sensitivity: "base", numeric: true }),
)
const lovaKeys = Object.keys(lovaModules).sort((a, b) =>
  a.localeCompare(b, undefined, { sensitivity: "base", numeric: true }),
)

const kevinEmiliaImages = kevinKeys.map((k) => kevinModules[k]!)
const lovaMarkusImages = lovaKeys.map((k) => lovaModules[k]!)

/** Homepage featured-story covers (match filenames in each slug folder). */
const KEVIN_HERO_FILE = "frontImagekevin-emilia.jpg"
const LOVA_HERO_FILE = "frontImagelova-markus.jpg"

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
