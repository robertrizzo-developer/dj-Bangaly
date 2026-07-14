import { pageContainer, sectionYCompact } from "../layout/patterns"
import { useLanguage } from "../i18n/useLanguage"
import { Reveal } from "./Reveal"

const Footer = () => {
  const { t } = useLanguage()

  return (
    <footer className={`border-t border-brand-border bg-brand-bg pb-[env(safe-area-inset-bottom,0px)] ${sectionYCompact}`}>
      <div className={pageContainer}>
        <Reveal>
          <div className="flex flex-col items-center gap-6 text-center">
            <nav
              aria-label="Legal"
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
            >
              <span className="text-caption cursor-default">{t("footer.privacy")}</span>
              <span className="text-caption cursor-default">{t("footer.terms")}</span>
              <span className="text-caption cursor-default">{t("footer.cookies")}</span>
            </nav>

            <p className="text-caption">
              © {new Date().getFullYear()} {t("footer.rights")}
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}

export default Footer
