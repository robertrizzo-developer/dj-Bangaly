import { pageContainer } from "../../layout/patterns"
import { OptimizedImage } from "../OptimizedImage"

type ImageGridProps = {
  images: string[]
}

/** Repeating 12-col editorial rhythm: asymmetric pairs, full-bleed row, triptych. */
const PORTFOLIO_PATTERN = [
  { span: "sm:col-span-7", aspect: "aspect-[4/5]" },
  { span: "sm:col-span-5", aspect: "aspect-[3/4]" },
  { span: "sm:col-span-5", aspect: "aspect-[3/4]" },
  { span: "sm:col-span-7", aspect: "aspect-[5/4]" },
  { span: "sm:col-span-12", aspect: "aspect-[5/3]" },
  { span: "sm:col-span-4", aspect: "aspect-square" },
  { span: "sm:col-span-4", aspect: "aspect-[4/5]" },
  { span: "sm:col-span-4", aspect: "aspect-[3/4]" },
] as const

function portfolioCellClass(index: number): string {
  const { span, aspect } = PORTFOLIO_PATTERN[index % PORTFOLIO_PATTERN.length]!
  return `group relative overflow-hidden ${span} ${aspect}`
}

const ImageGrid = ({ images }: ImageGridProps) => {
  return (
    <section className="pb-12 sm:pb-14 md:pb-16 lg:pb-20 xl:pb-24">
      <div className={pageContainer}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-5 md:gap-6 lg:max-w-7xl lg:gap-8">
          {images.map((img, index) => (
            <div key={`${index}-${img}`} className={portfolioCellClass(index)}>
              <OptimizedImage
                src={img}
                alt=""
                wrapperClassName="absolute inset-0 overflow-hidden"
                className="group-hover:scale-[1.02]"
                loading={index < 3 ? "eager" : "lazy"}
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ImageGrid
