import { useEffect, useId } from "react"
import type { GalleryFolder } from "../../data/galleryFolders"
import { useOverlayLock } from "../../hooks/useOverlayOpen"
import { useLanguage } from "../../i18n/useLanguage"
import ImageGrid from "./ImageGrid"

type GalleryModalProps = {
  folder: GalleryFolder
  onClose: () => void
}

export function GalleryModal({ folder, onClose }: GalleryModalProps) {
  const { t } = useLanguage()
  const titleId = useId()
  useOverlayLock()

  useEffect(() => {
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.documentElement.style.overflow = previous
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        aria-label={t("gallery.closeModal")}
        className="absolute inset-0 bg-brand-bg/90 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] pt-[calc(4.5rem+env(safe-area-inset-top,0px))] sm:px-6 md:px-8">
        <div className="mb-6 flex shrink-0 items-start justify-between gap-4 sm:mb-8">
          <div>
            <h3
              id={titleId}
              className="text-lg font-bold uppercase tracking-[0.14em] text-brand-text sm:text-xl"
            >
              {t(`gallery.folders.${folder.id}.title`)}
            </h3>
            <p className="mt-2 text-xs text-brand-muted sm:text-sm">
              {folder.images.length} {t("gallery.photoCount")}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-brand-border bg-brand-surface px-4 text-xs font-bold uppercase tracking-[0.14em] text-brand-text transition-colors hover:border-brand-accent hover:text-brand-accent"
          >
            {t("gallery.closeModal")}
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <ImageGrid images={[...folder.images]} />
        </div>
      </div>
    </div>
  )
}
