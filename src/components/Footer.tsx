import { editorialIntroImages } from "../brollop_portfolio/images"
import { pageContainer, sectionYCompact } from "../layout/patterns"
import { useLanguage } from "../i18n/useLanguage"
import { Reveal } from "./Reveal"

const footerStripImages = editorialIntroImages.slice(0, 4)

const Footer = () => {
  const { t } = useLanguage()

  return (
    <footer className={`bg-neutral-50/80 ${sectionYCompact}`}>
      <div className={`${pageContainer} space-y-8 md:space-y-10 lg:space-y-12`}>
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-start md:gap-8">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-base font-light tracking-wide md:text-lg lg:text-xl">
                Kolaco Rizzo
              </h3>
              <p className="text-caption">
                © {new Date().getFullYear()} {t("footer.rights")}
              </p>
            </div>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
                aria-hidden
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1.5" />
              </svg>
              {t("footer.instagram")}
            </a>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-5">
            {footerStripImages.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-24 w-full object-cover sm:h-28 md:h-32 lg:h-36 xl:h-40"
              />
            ))}
          </div>
        </Reveal>
      </div>
    </footer>
  )
}

export default Footer
