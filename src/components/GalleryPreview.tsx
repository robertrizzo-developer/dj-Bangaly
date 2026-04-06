import { pageContainer, sectionYCompact } from "../layout/patterns"

const GalleryPreview = () => {
  return (
    <section className={sectionYCompact}>
      <div className={pageContainer}>
        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 md:gap-4 lg:gap-5">
          {/* Placeholder cells — swap for real preview images */}
          <div className="aspect-square bg-neutral-200" aria-hidden />
          <div className="aspect-square bg-neutral-200" aria-hidden />
          <div className="col-span-2 aspect-[2/1] bg-neutral-100 md:col-span-1 md:aspect-square" aria-hidden />
          <div className="aspect-square bg-neutral-200 md:col-span-1" aria-hidden />
          <div className="aspect-square bg-neutral-200" aria-hidden />
        </div>
      </div>
    </section>
  )
}

export default GalleryPreview
