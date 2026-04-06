import { useParams } from "react-router-dom"
import { firstSectionBelowNav, pageContainer } from "../../layout/patterns"
import { useLanguage } from "../../i18n/useLanguage"
import { Reveal } from "../Reveal"

const GalleryView = () => {
  const { id } = useParams()
  const { t } = useLanguage()

  return (
    <section className={firstSectionBelowNav}>
      <div className={pageContainer}>
        <Reveal>
          <h1 className="mb-6 text-2xl font-light tracking-wide sm:mb-8 sm:text-3xl md:text-4xl lg:mb-10">
            {t("gallery.title")} {id ? `· ${id}` : ""}
          </h1>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 md:gap-5 lg:gap-6">
            <div className="aspect-[4/3] bg-neutral-200 sm:aspect-square" />
            <div className="aspect-[4/3] bg-neutral-200 sm:aspect-square" />
            <div className="aspect-[4/3] bg-neutral-200 sm:aspect-square sm:col-span-2 md:col-span-1" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default GalleryView
