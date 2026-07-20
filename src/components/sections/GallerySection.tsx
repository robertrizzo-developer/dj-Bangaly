import { useState } from "react"
import { galleryFolders, type GalleryFolderId } from "../../data/galleryFolders"
import { pageContainer, sectionY, sectionTitle } from "../../layout/patterns"
import { useLanguage } from "../../i18n/useLanguage"
import { GalleryFolderCard } from "../gallery/GalleryFolderCard"
import { GalleryModal } from "../gallery/GalleryModal"
import { Reveal } from "../Reveal"

const GallerySection = () => {
  const { t } = useLanguage()
  const [openFolderId, setOpenFolderId] = useState<GalleryFolderId | null>(null)
  const openFolder = openFolderId
    ? galleryFolders.find((folder) => folder.id === openFolderId)
    : undefined

  return (
    <section id="gallery" className={`${sectionY} bg-brand-bg`}>
      <div className={pageContainer}>
        <Reveal className="mb-10 text-center sm:mb-16">
          <h2 className={sectionTitle}>{t("gallery.title")}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-brand-muted sm:text-base">
            {t("gallery.subtitle")}
          </p>
        </Reveal>

        {galleryFolders.length === 0 ? (
          <Reveal>
            <p className="text-center text-sm text-brand-muted">
              {t("gallery.emptyState")}
            </p>
          </Reveal>
        ) : (
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
            {galleryFolders.map((folder) => (
              <Reveal key={folder.id}>
                <GalleryFolderCard
                  folder={folder}
                  onOpen={() => setOpenFolderId(folder.id)}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {openFolder ? (
        <GalleryModal
          folder={openFolder}
          onClose={() => setOpenFolderId(null)}
        />
      ) : null}
    </section>
  )
}

export default GallerySection
