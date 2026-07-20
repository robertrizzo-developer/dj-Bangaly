import heroImage from "./260717_BANGALY_0185 2.jpeg"

const galleryModules = import.meta.glob("./*.jpeg", {
  eager: true,
  import: "default",
}) as Record<string, string>

/** Hero background — waterfront DJ shot. */
export const event1HeroImage = heroImage

/** All event1 photos except the hero (shown in gallery). */
export const event1GalleryImages = Object.entries(galleryModules)
  .filter(([path]) => !path.includes("0185"))
  .map(([, url]) => url)
  .sort()
