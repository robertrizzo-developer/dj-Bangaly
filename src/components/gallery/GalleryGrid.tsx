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
  "grid w-full grid-cols-1 items-start gap-6 sm:gap-x-8 sm:gap-y-8 md:gap-x-10 md:gap-y-10 lg:gap-x-12 lg:gap-y-12 xl:gap-x-14 xl:gap-y-14 2xl:gap-x-16 2xl:gap-y-16"

const pairGridA = `${rowGridBase} sm:grid-cols-[7fr_3fr]`
const pairGridB = `${rowGridBase} sm:grid-cols-[3fr_7fr]`
const heroGrid = `${rowGridBase} sm:grid-cols-1`

const stackOuter =
  "flex w-full flex-col gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-14 2xl:gap-16"

const cell = "group relative min-w-0 w-full"

const offsetUp = "sm:mt-6 md:mt-10 lg:mt-14"
const offsetNone = ""

/**
 * Mobile sizing: alternate between full-width, ~85%, and ~75% to break
 * the monotonous single-column stack. Applies only below sm breakpoint.
 */
const mobileSize = (globalIndex: number): string => {
  const pattern = globalIndex % 4
  switch (pattern) {
    case 0: return "w-full"
    case 1: return "w-[85%] ml-auto"
    case 2: return "w-full"
    case 3: return "w-[80%]"
    default: return "w-full"
  }
}

/**
 * Shared gallery: portfolio + story pages.
 * Pair / hero rhythm with asymmetric column ratios (3fr/2fr alternating)
 * for an organic editorial feel. Responsive gaps scale from phone through 2xl.
 * Subtle vertical offsets on pair rows avoid perfect alignment.
 * Mobile uses alternating widths for visual variety.
 */
export function GalleryGrid({ images }: GalleryGridProps) {
  const rows = buildEditorialRows(images)

  return (
    <div className={`w-full ${stackOuter}`}>
      {rows.map((row, ri) => {
        if (row.type === "hero") {
          return (
            <div key={`row-${ri}-hero`} className={heroGrid}>
              <div className={`${cell} ${mobileSize(row.index)} sm:w-full`}>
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
                className={`${cell} ${mobileSize(row.index)} sm:w-full mx-auto max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-[42rem] 2xl:max-w-[48rem]`}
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
        const rightOffset = row.variant === 0 ? offsetUp : offsetNone
        const leftOffset = row.variant === 0 ? offsetNone : offsetUp

        return (
          <div key={`row-${ri}-pair`} className={gridClass}>
            <div className={`${cell} ${mobileSize(row.leftIndex)} sm:w-full ${leftOffset}`}>
              <OptimizedImage
                src={row.left}
                alt=""
                layout="intrinsic"
                {...imgProps(row.leftIndex)}
              />
            </div>
            <div className={`${cell} ${mobileSize(row.rightIndex)} sm:w-full ${rightOffset}`}>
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
