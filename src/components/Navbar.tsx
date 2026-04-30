import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { pageContainer } from "../layout/patterns"
import { useLanguage } from "../i18n/useLanguage"
import type { Locale } from "../i18n/translations"

const SCROLL_THRESHOLD = 60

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

const langBtn = (active: boolean) =>
  `px-1.5 py-0.5 text-xs tracking-wide transition-colors sm:text-sm ${
    active
      ? "text-kp-heading font-semibold underline underline-offset-4"
      : "text-kp-subtle hover:text-kp-heading"
  }`

const Navbar = () => {
  const { locale, setLocale, t } = useLanguage()
  const pick = (next: Locale) => () => setLocale(next)
  const location = useLocation()
  const isActive = (path: string) => location.pathname === path
  const hidden = useScrollDirection()

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center justify-center px-3 py-2 text-xs transition-all duration-300 sm:text-sm md:text-sm lg:text-base ${
      active
        ? "font-semibold text-kp-heading underline underline-offset-4"
        : "text-kp-muted hover:text-kp-heading hover:-translate-y-0.5"
    }`

  return (
    <nav
      className={`fixed top-0 z-50 w-full bg-kp-page/90 shadow-sm backdrop-blur-md transition-transform duration-300 ease-out supports-[backdrop-filter]:bg-kp-page/78 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className={`${pageContainer} relative flex items-center justify-center py-3 sm:py-3.5 md:py-4`}
      >
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 pe-14 sm:gap-x-4 sm:pe-16 md:gap-x-6 md:pe-20 lg:gap-x-8 lg:pe-24">
          <Link to="/" className={navLinkClass(isActive("/"))}>
            {t("nav.home")}
          </Link>
          <Link to="/portfolio" className={navLinkClass(isActive("/portfolio"))}>
            {t("nav.portfolio")}
          </Link>
          <Link to="/priser" className={navLinkClass(isActive("/priser"))}>
            {t("nav.pricing")}
          </Link>
          <Link to="/contact" className={navLinkClass(isActive("/contact"))}>
            {t("nav.contact")}
          </Link>
        </div>

        <div
          className="absolute end-3 top-1/2 flex -translate-y-1/2 items-center gap-0.5 sm:end-4 md:end-6"
          role="group"
          aria-label="Language"
        >
          <button
            type="button"
            className={langBtn(locale === "sv")}
            onClick={pick("sv")}
            aria-pressed={locale === "sv"}
          >
            SE
          </button>
          <button
            type="button"
            className={langBtn(locale === "en")}
            onClick={pick("en")}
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
