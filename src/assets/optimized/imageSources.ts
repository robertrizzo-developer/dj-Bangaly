import type { GalleryFolderId } from "../../data/galleryFolders"
import { getGalleryFolder } from "../../data/galleryFolders"
import { event1GalleryImages } from "../event1"

export type ImageFolder = GalleryFolderId | "portfolio"

export function getImagesByFolder(folder: ImageFolder): string[] {
  if (folder === "portfolio") {
    return [...event1GalleryImages]
  }

  return [...(getGalleryFolder(folder)?.images ?? [])]
}
