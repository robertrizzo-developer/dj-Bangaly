import type { ImgHTMLAttributes } from "react"
import { OptimizedImage } from "../OptimizedImage"

export type GalleryGridProps = {
  images: string[]
}

function imgProps(globalIndex: number): {
  loading: ImgHTMLAttributes<HTMLImageElement>["loading"]
  decoding: ImgHTMLAttributes<HTMLImageElement>["decoding"]
  wrapperClassName: string
  className: string
} {
  return {
    loading: globalIndex < 3 ? "eager" : "lazy",
    decoding: "async",
    wrapperClassName: "absolute inset-0 overflow-hidden",
    className:
      "h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]",
  }
}

/**
 * Shared 2-column gallery: portfolio + story pages.
 * Edit this file to change layout for all consumers.
 */
export function GalleryGrid({ images }: GalleryGridProps) {
  return (
    <div className="mx-auto grid max-w-6xl grid-flow-row grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:gap-6 lg:max-w-7xl lg:gap-8">
      {images.map((img, index) => (
        <div
          key={`${index}-${img}`}
          className="group relative col-span-1 row-span-1 aspect-[4/5] w-full min-h-0 overflow-hidden"
        >
          <OptimizedImage src={img} alt="" {...imgProps(index)} />
        </div>
      ))}
    </div>
  )
}
