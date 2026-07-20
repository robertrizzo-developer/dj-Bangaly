import type { ImgHTMLAttributes, ReactNode } from "react"
import { OptimizedImage } from "../OptimizedImage"
import { Reveal } from "../Reveal"

export type GalleryGridProps = {
  images: string[]
}

/** Max image size; `lg:` allows taller display on large screens (less empty under short sides). */
function imgProps(globalIndex: number): {
  loading: ImgHTMLAttributes<HTMLImageElement>["loading"]
  decoding: ImgHTMLAttributes<HTMLImageElement>["decoding"]
  className: string
} {
  return {
    loading: globalIndex < 3 ? "eager" : "lazy",
    decoding: "async",
    className:
      "opacity-100 transition-opacity duration-500 ease-out group-hover:opacity-90 " +
      "max-h-[667px] max-w-[448px] lg:max-h-[min(76vh,720px)]",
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

/** Hero / single: top-aligned */
const rowGridBase =
  "grid w-full grid-cols-1 items-start gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-8 md:gap-x-10 md:gap-y-10 lg:gap-x-12 lg:gap-y-12 xl:gap-x-14 xl:gap-y-14 2xl:gap-x-16 2xl:gap-y-16"

/** Pair rows: stretch so both columns share row height (reduces gap under the shorter image). */
const pairRowBase =
  "grid w-full grid-cols-1 items-stretch gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-8 md:gap-x-10 md:gap-y-10 lg:gap-x-12 lg:gap-y-12 xl:gap-x-14 xl:gap-y-14 2xl:gap-x-16 2xl:gap-y-16"

const pairGridA = `${pairRowBase} sm:grid-cols-[4fr_3fr]`
const pairGridB = `${pairRowBase} sm:grid-cols-[3fr_4fr]`
const heroGrid = `${rowGridBase} sm:grid-cols-1`

const stackOuter =
  "flex w-full flex-col gap-8 sm:gap-10 md:gap-12 lg:gap-14 xl:gap-16 2xl:gap-20"

const cell = "group relative min-w-0 w-full"

/** Pair cells fill row height from sm+ */
const pairCell = `${cell} sm:h-full`

/** Wrapper so intrinsic image can use column height (with object-contain). */
const pairImageWrapper = "flex h-full min-h-0 w-full items-center justify-center"

/** Two max image widths (448px) + largest column gap (2xl gap-x-16) */
const galleryContentMax = "mx-auto w-full max-w-[960px]"

/**
 * Minimum frame height — bump `lg:` / `xl:` / `2xl:` for taller “smallest” images on large screens.
 * (Max on `<img>` is in `imgProps`; pair rows also use stretch + `pairImageWrapper` to fill row height.)
 */
const galleryImageFrame =
  "mx-auto flex w-full min-w-0 flex-col items-center justify-center " +
  "min-w-[min(100%,280px)] min-h-[min(380px,82dvh)] " +
  "sm:min-w-[300px] sm:min-h-[412px] md:min-w-[328px] md:min-h-[440px] " +
  "lg:min-h-[500px] xl:min-h-[540px] 2xl:min-h-[560px]"

function GalleryImageFrame({
  children,
  stretch,
}: {
  children: ReactNode
  /** When true, frame fills stretched grid cell (pair rows). */
  stretch?: boolean
}) {
  const stretchCls = stretch ? " sm:h-full min-h-0" : ""
  return <div className={`${galleryImageFrame}${stretchCls}`.trim()}>{children}</div>
}

const mobileSize = () => "w-full"

/**
 * Shared gallery: portfolio + story pages.
 * Pair rows use items-stretch + full-height wrappers so short images grow with the row.
 */
export function GalleryGrid({ images }: GalleryGridProps) {
  const rows = buildEditorialRows(images)

  return (
    <div className={`${galleryContentMax} ${stackOuter}`}>
      {rows.map((row, ri) => {
        if (row.type === "hero") {
          return (
            <Reveal key={`row-${ri}-hero`}>
              <div className={heroGrid}>
                <div className={`${cell} ${mobileSize()} sm:w-full`}>
                  <GalleryImageFrame>
                    <OptimizedImage
                      src={row.src}
                      alt=""
                      layout="intrinsic"
                      {...imgProps(row.index)}
                    />
                  </GalleryImageFrame>
                </div>
              </div>
            </Reveal>
          )
        }

        if (row.type === "single") {
          return (
            <Reveal key={`row-${ri}-single`}>
              <div className={heroGrid}>
                <div
                  className={`${cell} ${mobileSize()} sm:w-full mx-auto max-w-full`}
                >
                  <GalleryImageFrame>
                    <OptimizedImage
                      src={row.src}
                      alt=""
                      layout="intrinsic"
                      {...imgProps(row.index)}
                    />
                  </GalleryImageFrame>
                </div>
              </div>
            </Reveal>
          )
        }

        const gridClass = row.variant === 0 ? pairGridA : pairGridB

        return (
          <Reveal key={`row-${ri}-pair`}>
            <div className={gridClass}>
              <div className={`${pairCell} ${mobileSize()} sm:w-full`}>
                <GalleryImageFrame stretch>
                  <OptimizedImage
                    src={row.left}
                    alt=""
                    layout="intrinsic"
                    wrapperClassName={pairImageWrapper}
                    {...imgProps(row.leftIndex)}
                  />
                </GalleryImageFrame>
              </div>
              <div className={`${pairCell} ${mobileSize()} sm:w-full`}>
                <GalleryImageFrame stretch>
                  <OptimizedImage
                    src={row.right}
                    alt=""
                    layout="intrinsic"
                    wrapperClassName={pairImageWrapper}
                    {...imgProps(row.rightIndex)}
                  />
                </GalleryImageFrame>
              </div>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
