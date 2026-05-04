import { galleryContainer } from "../../layout/patterns"
import { GalleryGrid } from "./GalleryGrid"

type ImageGridProps = {
  images: string[]
}

const ImageGrid = ({ images }: ImageGridProps) => {
  return (
    <section className="pb-12 sm:pb-14 md:pb-16 lg:pb-20 xl:pb-24">
      <div className={galleryContainer}>
        <GalleryGrid images={images} />
      </div>
    </section>
  )
}

export default ImageGrid
