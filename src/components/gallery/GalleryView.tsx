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

          {/* CLEAN 2-COLUMN GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 lg:gap-6">
            
            <div className="aspect-[4/5] bg-kp-border/40" />
            <div className="aspect-[4/5] bg-kp-border/40" />

            <div className="aspect-[3/4] bg-kp-border/40" />
            <div className="aspect-[5/4] bg-kp-border/40" />

            <div className="aspect-[16/9] bg-kp-border/40" />

          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default GalleryView