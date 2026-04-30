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
      variant: number
      leftIndex: number
      rightIndex: number
    }
  | { type: "hero"; src: string; index: number }
  | { type: "single"; src: string; index: number }

function buildEditorialRows(images: readonly string[]): EditorialRow[] {
  const rows: EditorialRow[] = []
  let i = 0
  let pairVariant = 0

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
        variant: pairVariant % 2,
        leftIndex: i,
        rightIndex: i + 1,
      })
      pairVariant += 1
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

const rowGridBase =
  "grid w-full grid-cols-1 items-start gap-3 sm:gap-x-4 sm:gap-y-4 md:gap-x-5 md:gap-y-5 lg:gap-x-6 lg:gap-y-6 xl:gap-x-7 xl:gap-y-7 2xl:gap-x-8 2xl:gap-y-8"

const pairGridA = `${rowGridBase} sm:grid-cols-[3fr_2fr]`
const pairGridB = `${rowGridBase} sm:grid-cols-[2fr_3fr]`
const heroGrid = `${rowGridBase} sm:grid-cols-1`

const stackOuter =
  "flex w-full flex-col gap-3 sm:gap-4 md:gap-5 lg:gap-6 xl:gap-7 2xl:gap-8"

const cell = "group relative min-w-0 w-full"

/**
 * Shared gallery: portfolio + story pages.
 * Pair / hero rhythm with asymmetric column ratios (3fr/2fr alternating)
 * for an organic editorial feel. Responsive gaps scale from phone through 2xl.
 */
export function GalleryGrid({ images }: GalleryGridProps) {
  const rows = buildEditorialRows(images)

  return (
    <div className={`w-full ${stackOuter}`}>
      {rows.map((row, ri) => {
        if (row.type === "hero") {
          return (
            <div key={`row-${ri}-hero`} className={heroGrid}>
              <div className={cell}>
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
            <div key={`row-${ri}-single`} className={heroGrid}>
              <div
                className={`${cell} mx-auto w-full max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-[42rem] 2xl:max-w-[48rem]`}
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

        const gridClass = row.variant === 0 ? pairGridA : pairGridB

        return (
          <div key={`row-${ri}-pair`} className={gridClass}>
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
