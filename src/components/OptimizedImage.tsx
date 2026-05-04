import type { ImgHTMLAttributes } from "react"

type OptimizedImageProps = {
  src: string
  alt: string
  /** Classes on the <img> (e.g. hover). */
  className?: string
  /** Classes on the wrapper. */
  wrapperClassName?: string
  loading?: ImgHTMLAttributes<HTMLImageElement>["loading"]
  decoding?: ImgHTMLAttributes<HTMLImageElement>["decoding"]
  /**
   * `intrinsic` — natural aspect ratio, full width (gallery default; avoids letterboxing).
   * `fill` — stretch to parent box (parent must set height, e.g. aspect-ratio).
   */
  layout?: "intrinsic" | "fill"
}

/**
 * Gallery images: full photo visible, no cropping.
 * Intrinsic layout matches each image’s aspect ratio so cells don’t force empty bands.
 */
export function OptimizedImage({
  src,
  alt,
  className = "",
  wrapperClassName = "",
  loading = "lazy",
  decoding = "async",
  layout = "intrinsic",
}: OptimizedImageProps) {
  const imgExtras = `transition duration-500 ease-out ${className}`.trim()

  if (layout === "fill") {
    return (
      <div className={`absolute inset-0 ${wrapperClassName}`.trim()}>
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          className={`h-full w-full object-contain object-center ${imgExtras}`.trim()}
        />
      </div>
    )
  }

  return (
    <div className={wrapperClassName.trim()}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        className={`mx-auto block h-auto w-auto max-h-full max-w-full object-contain object-center ${imgExtras}`.trim()}
      />
    </div>
  )
}
