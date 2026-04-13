import type { ImgHTMLAttributes } from "react"
import { OptimizedImage } from "../OptimizedImage"

export type GalleryGridProps = {
  images: string[]
}

function imgProps(globalIndex: number): {
  loading: ImgHTMLAttributes<HTMLImageElement>["loading"]
  decoding: ImgHTMLAttributes<HTMLImageElement>["decoding"]
  className: string
} {
  return {
    loading: globalIndex < 3 ? "eager" : "lazy",
    decoding: "async",
    className: "opacity-100 transition-opacity duration-500 ease-out group-hover:opacity-90",
  }
}

/** Two pair rows, then a full-width hero — repeats (editorial rhythm). */
type EditorialRow =
  | {
      type: "pair"
      left: string
      right: string
      leftIndex: number
      rightIndex: number
    }
  | { type: "hero"; src: string; index: number }
  | { type: "single"; src: string; index: number }

function buildEditorialRows(images: readonly string[]): EditorialRow[] {
  const rows: EditorialRow[] = []
  let i = 0

  while (i < images.length) {
    const nextIsHero = rows.length % 3 === 2

    if (nextIsHero) {
      rows.push({
        type: "hero",
        src: images[i]!,
        index: i,
      })
      i += 1
      continue
    }

    if (i + 1 < images.length) {
      rows.push({
        type: "pair",
        left: images[i]!,
        right: images[i + 1]!,
        leftIndex: i,
        rightIndex: i + 1,
      })
      i += 2
    } else {
      rows.push({
        type: "single",
        src: images[i]!,
        index: i,
      })
      i += 1
    }
  }

  return rows
}

/** Phone → tablet → laptop → xl: column count and gaps scale; items-start avoids stretching mismatched heights. */
const rowGrid =
  "grid w-full grid-cols-1 items-start gap-2 sm:grid-cols-2 sm:gap-x-2.5 sm:gap-y-2.5 md:gap-x-3 md:gap-y-3 lg:gap-x-4 lg:gap-y-4 xl:gap-x-5 xl:gap-y-5 2xl:gap-x-6 2xl:gap-y-6"

const stackOuter =
  "flex w-full flex-col gap-2 sm:gap-2.5 md:gap-3 lg:gap-4 xl:gap-5 2xl:gap-6"

const cell = "group relative min-w-0 w-full"

/**
 * Shared gallery: portfolio + story pages.
 * Pair / hero rhythm unchanged; images use intrinsic height so spacing comes from the
 * photo itself (no large empty bands inside fixed aspect boxes). Responsive gaps scale
 * from phone through 2xl.
 */
export function GalleryGrid({ images }: GalleryGridProps) {
  const rows = buildEditorialRows(images)

  return (
    <div className={`w-full ${stackOuter}`}>
      {rows.map((row, ri) => {
        if (row.type === "hero") {
          return (
            <div key={`row-${ri}-hero`} className={rowGrid}>
              <div className={`${cell} sm:col-span-2`}>
                <OptimizedImage
                  src={row.src}
                  alt=""
                  layout="intrinsic"
                  {...imgProps(row.index)}
                />
              </div>
            </div>
          )
        }

        if (row.type === "single") {
          return (
            <div key={`row-${ri}-single`} className={rowGrid}>
              <div
                className={`${cell} sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-[42rem] 2xl:max-w-[48rem]`}
              >
                <OptimizedImage
                  src={row.src}
                  alt=""
                  layout="intrinsic"
                  {...imgProps(row.index)}
                />
              </div>
            </div>
          )
        }

        return (
          <div key={`row-${ri}-pair`} className={rowGrid}>
            <div className={cell}>
              <OptimizedImage
                src={row.left}
                alt=""
                layout="intrinsic"
                {...imgProps(row.leftIndex)}
              />
            </div>
            <div className={cell}>
              <OptimizedImage
                src={row.right}
                alt=""
                layout="intrinsic"
                {...imgProps(row.rightIndex)}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
