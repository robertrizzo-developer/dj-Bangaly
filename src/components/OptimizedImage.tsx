import type { ImgHTMLAttributes } from "react"

type OptimizedImageProps = {
  src: string
  alt: string
  /** Classes on the <img> (e.g. hover scale). */
  className?: string
  /** Classes on the wrapper (e.g. absolute inset-0). */
  wrapperClassName?: string
  loading?: ImgHTMLAttributes<HTMLImageElement>["loading"]
  decoding?: ImgHTMLAttributes<HTMLImageElement>["decoding"]
}

/**
 * Portfolio and story-gallery cells: full image visible (object-contain), centered.
 * No fill color on the wrapper so letterboxing matches the parent section.
 */
export function OptimizedImage({
  src,
  alt,
  className = "",
  wrapperClassName = "",
  loading = "lazy",
  decoding = "async",
}: OptimizedImageProps) {
  return (
    <div className={wrapperClassName.trim()}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        className={`h-full w-full object-contain object-center transition duration-500 ease-out ${className}`.trim()}
      />
    </div>
  )
}
