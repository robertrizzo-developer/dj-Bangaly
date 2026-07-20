import {
  event1GalleryImages,
  event1HeroImage,
} from "../assets/event1"

export type GalleryFolderId = "event1"

export type GalleryFolder = {
  id: GalleryFolderId
  coverImage: string
  images: readonly string[]
}

export const galleryFolders: GalleryFolder[] = [
  {
    id: "event1",
    coverImage: event1GalleryImages[0] ?? event1HeroImage,
    images: event1GalleryImages,
  },
]

export function getGalleryFolder(id: GalleryFolderId): GalleryFolder | undefined {
  return galleryFolders.find((folder) => folder.id === id)
}
