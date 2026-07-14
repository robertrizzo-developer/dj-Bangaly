import { useEffect, useRef, useState } from "react"
import { pageContainer } from "../layout/patterns"
import { useLanguage } from "../i18n/useLanguage"
import type { SectionId } from "../i18n/translations"
import { useActiveSection } from "../hooks/useActiveSection"
import { scrollToSection } from "../utils/scrollToSection"

const SCROLL_THRESHOLD = 60

const SECTION_IDS: SectionId[] = [
  "home",
  "events",
  "music",
  "gallery",
  "socials",
  "contact",
]

function useScrollDirection() {
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const delta = y - lastY.current

      if (delta > SCROLL_THRESHOLD) {
        setHidden(true)
        lastY.current = y
      } else if (delta < -SCROLL_THRESHOLD / 2) {
        setHidden(false)
        lastY.current = y
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return hidden
}

const Navbar = () => {
  const { locale, setLocale, t } = useLanguage()
  const activeId = useActiveSection(SECTION_IDS)
  const hidden = useScrollDirection()

  const navLinkClass = (id: SectionId) =>
    `inline-flex items-center justify-center px-2 py-2 text-[0.65rem] font-bold uppercase tracking-[0.15em] transition-colors sm:px-3 sm:text-xs md:text-sm ${
      activeId === id
        ? "text-brand-accent"
        : "text-brand-muted hover:text-brand-text"
    }`

  const handleNavClick = (id: SectionId) => (e: React.MouseEvent) => {
    e.preventDefault()
    scrollToSection(id)
  }

  return (
    <nav
      className={`fixed top-0 z-50 w-full border-b border-brand-border/60 bg-brand-bg/85 backdrop-blur-md transition-transform duration-300 ease-out ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className={`${pageContainer} relative flex items-center justify-between gap-4 py-3 sm:py-4`}
      >
        <a
          href="#home"
          onClick={handleNavClick("home")}
          className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-brand-text transition-colors hover:text-brand-accent sm:text-sm"
        >
          Bangaly DJ
        </a>

        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-1 gap-y-1 sm:gap-x-2 md:gap-x-4">
          {SECTION_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={handleNavClick(id)}
              className={navLinkClass(id)}
            >
              {t(`nav.${id}`)}
            </a>
          ))}
        </div>

        <div
          className="flex shrink-0 items-center gap-1"
          role="group"
          aria-label="Language"
        >
          <button
            type="button"
            className={`px-1.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide transition-colors sm:text-xs ${
              locale === "sv"
                ? "text-brand-accent"
                : "text-brand-muted hover:text-brand-text"
            }`}
            onClick={() => setLocale("sv")}
            aria-pressed={locale === "sv"}
          >
            SE
          </button>
          <button
            type="button"
            className={`px-1.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide transition-colors sm:text-xs ${
              locale === "en"
                ? "text-brand-accent"
                : "text-brand-muted hover:text-brand-text"
            }`}
            onClick={() => setLocale("en")}
            aria-pressed={locale === "en"}
          >
            EN
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
