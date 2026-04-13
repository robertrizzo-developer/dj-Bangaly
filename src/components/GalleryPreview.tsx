import { pageContainer, sectionYCompact } from "../layout/patterns"

const GalleryPreview = () => {
  return (
    <section className={sectionYCompact}>
      <div className={pageContainer}>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 lg:gap-5">

          <div className="aspect-square bg-neutral-200" aria-hidden />

          <div className="aspect-square bg-neutral-200" aria-hidden />

          <div className="aspect-square bg-neutral-100" aria-hidden />

          <div className="aspect-square bg-neutral-200" aria-hidden />

          <div className="aspect-square bg-neutral-200" aria-hidden />

        </div>

      </div>
    </section>
  )
}

export default GalleryPreview