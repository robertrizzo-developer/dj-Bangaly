import { Link } from "react-router-dom"
import { useLanguage } from "../i18n/useLanguage"

const BackButton = () => {
  const { t } = useLanguage()

  return (
    <div className="mb-8 md:mb-12">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
      >
        <span aria-hidden="true">←</span>
        <span>{t("backHome")}</span>
      </Link>
    </div>
  )
}

export default BackButton