import { useEffect, useState } from "react"
import { pageContainer } from "../layout/patterns"
import { useLanguage } from "../i18n/useLanguage"
import type { SectionId } from "../i18n/translations"
import { useActiveSection } from "../hooks/useActiveSection"
import { scrollToSection } from "../utils/scrollToSection"

const SECTION_IDS: SectionId[] = [
  "home",
  "about",
  "music",
  "events",
  "gallery",
  "socials",
  "contact",
]

const Navbar = () => {
  const { locale, setLocale, t } = useLanguage()
  const activeId = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const { style } = document.body
    style.position = ""
    style.top = ""
    style.left = ""
    style.right = ""
    style.width = ""
    style.overflow = ""
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    return () => {
      document.documentElement.style.overflow = previous
    }
  }, [menuOpen])

  const handleNavClick = (id: SectionId) => (e: React.MouseEvent) => {
    e.preventDefault()
    setMenuOpen(false)
    scrollToSection(id)
  }

  return (
    <>
      <header
        className="pointer-events-none fixed top-0 z-50 w-full pt-[env(safe-area-inset-top,0px)]"
        aria-label="Site header"
      >
        <div className={`${pageContainer} flex justify-end py-4 sm:py-5`}>
          <button
            type="button"
            className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center text-brand-text transition-colors hover:text-brand-accent"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="site-nav-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span className="relative block h-3.5 w-6">
              <span
                className={`absolute left-0 top-0 block h-px w-6 bg-current transition-transform duration-300 ${
                  menuOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] block h-px w-6 bg-current transition-opacity duration-300 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-3 block h-px w-6 bg-current transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {menuOpen ? (
        <nav
          id="site-nav-menu"
          className="fixed inset-0 z-40 flex flex-col bg-brand-bg"
          aria-label="Main"
        >
        <div className="flex flex-1 flex-col items-center justify-center gap-1 px-6 pb-[calc(2.5rem+env(safe-area-inset-bottom,0px))] pt-[calc(4.5rem+env(safe-area-inset-top,0px))]">
          {SECTION_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={handleNavClick(id)}
              tabIndex={menuOpen ? 0 : -1}
              className={`min-h-12 px-4 py-2 text-center text-base font-bold uppercase tracking-[0.22em] transition-colors sm:text-lg ${
                activeId === id
                  ? "text-brand-accent"
                  : "text-brand-text hover:text-brand-accent"
              }`}
            >
              {t(`nav.${id}`)}
            </a>
          ))}
        </div>

        <div
          className="flex items-center justify-center gap-6 border-t border-brand-border/40 px-6 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))]"
          role="group"
          aria-label="Language"
        >
          <button
            type="button"
            className={`min-h-11 px-3 text-xs font-bold uppercase tracking-[0.2em] transition-colors ${
              locale === "sv"
                ? "text-brand-accent"
                : "text-brand-muted hover:text-brand-text"
            }`}
            onClick={() => setLocale("sv")}
            aria-pressed={locale === "sv"}
            tabIndex={menuOpen ? 0 : -1}
          >
            SE
          </button>
          <span className="text-brand-border" aria-hidden>
            |
          </span>
          <button
            type="button"
            className={`min-h-11 px-3 text-xs font-bold uppercase tracking-[0.2em] transition-colors ${
              locale === "en"
                ? "text-brand-accent"
                : "text-brand-muted hover:text-brand-text"
            }`}
            onClick={() => setLocale("en")}
            aria-pressed={locale === "en"}
            tabIndex={menuOpen ? 0 : -1}
          >
            EN
          </button>
        </div>
        </nav>
      ) : null}
    </>
  )
}

export default Navbar
