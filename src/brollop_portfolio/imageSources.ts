import {
  galleryImagesForSlug,
  portfolioImages,
  type StorySlug,
} from "./images"

export type ImageFolderId = "portfolio" | StorySlug

export function getImagesByFolder(name: ImageFolderId): string[] {
  if (name === "portfolio") return [...portfolioImages]
  return [...galleryImagesForSlug(name)]
}

export type { StorySlug }
