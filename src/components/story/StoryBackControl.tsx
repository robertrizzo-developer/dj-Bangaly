import { useNavigate } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { useLanguage } from "../../i18n/useLanguage"

/**
 * Fixed editorial back control for story pages only (mounted from StoryPage).
 */
export function StoryBackControl() {
  const navigate = useNavigate()
  const { t } = useLanguage()

  const goBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      navigate(-1)
    } else {
      navigate("/")
    }
  }

  const label = t("story.back")

  return (
    <button
      type="button"
      onClick={goBack}
      aria-label={label}
      className="fixed start-4 top-3.5 z-[60] flex items-center gap-2 rounded-sm border border-transparent bg-transparent px-1.5 py-1.5 text-kp-subtle backdrop-blur-[2px] transition-[color,background-color,border-color] duration-300 ease-out hover:border-kp-border/70 hover:bg-kp-page/35 hover:text-kp-heading sm:start-6 sm:top-4 md:start-8 md:top-4"
    >
      <ArrowLeft
        className="size-[1.125rem] shrink-0 sm:size-5"
        strokeWidth={1.25}
        aria-hidden
      />
      <span className="hidden font-serif text-[0.65rem] font-light uppercase tracking-[0.28em] sm:inline">
        {label}
      </span>
    </button>
  )
}
