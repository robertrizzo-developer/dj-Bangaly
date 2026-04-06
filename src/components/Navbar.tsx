import { Link } from "react-router-dom"
import { pageContainer } from "../layout/patterns"
import { useLanguage } from "../i18n/useLanguage"
import type { Locale } from "../i18n/translations"

const linkClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-3 py-2 text-xs transition-all duration-300 sm:min-h-0 sm:min-w-0 sm:px-3 sm:py-1.5 sm:text-sm md:text-sm lg:text-base hover:-translate-y-0.5 hover:bg-neutral-900 hover:text-white"

const langBtn = (active: boolean) =>
  `min-h-9 min-w-9 rounded-sm px-2 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
    active
      ? "bg-neutral-900 text-white"
      : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
  }`

const Navbar = () => {
  const { locale, setLocale, t } = useLanguage()

  const pick = (next: Locale) => () => setLocale(next)

  return (
    <nav className="fixed top-0 z-50 w-full bg-white/85 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-white/70">
      <div
        className={`${pageContainer} relative flex items-center justify-center py-3 sm:py-3.5 md:py-4`}
      >
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 pe-14 sm:gap-x-4 sm:pe-16 md:gap-x-6 md:pe-20 lg:gap-x-8 lg:pe-24">
          <Link to="/" className={linkClass}>
            {t("nav.home")}
          </Link>
          <Link to="/portfolio" className={linkClass}>
            {t("nav.portfolio")}
          </Link>
          <Link to="/priser" className={linkClass}>
            {t("nav.pricing")}
          </Link>
          <Link to="/contact" className={linkClass}>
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
