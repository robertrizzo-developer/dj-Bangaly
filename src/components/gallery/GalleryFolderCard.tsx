import type { GalleryFolder } from "../../data/galleryFolders"
import { useLanguage } from "../../i18n/useLanguage"
import { GlowBox } from "../GlowBox"

type GalleryFolderCardProps = {
  folder: GalleryFolder
  onOpen: () => void
}

export function GalleryFolderCard({ folder, onOpen }: GalleryFolderCardProps) {
  const { t } = useLanguage()
  const count = folder.images.length

  return (
    <GlowBox
      as="button"
      type="button"
      sectionId="gallery"
      onClick={onOpen}
      className="group w-full cursor-pointer overflow-hidden border border-brand-border bg-brand-surface text-left transition-colors hover:border-brand-accent"
    >
      <div className="aspect-[4/3] overflow-hidden bg-brand-surface-2">
        <img
          src={folder.coverImage}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-brand-text sm:text-base">
          {t(`gallery.folders.${folder.id}.title`)}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-brand-muted sm:text-sm">
          {t(`gallery.folders.${folder.id}.description`)}
        </p>
        <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-brand-accent sm:text-xs">
          {count} {t("gallery.photoCount")} · {t("gallery.openFolder")}
        </p>
      </div>
    </GlowBox>
  )
}
