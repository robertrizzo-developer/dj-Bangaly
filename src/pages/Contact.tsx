import { useEffect, useRef, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { belowNav, pageContainer } from "../layout/patterns"
import { useLanguage } from "../i18n/useLanguage"
import { translate, type Locale } from "../i18n/translations"
import { Reveal } from "../components/Reveal"
import {
  PRICING_PACKAGES,
  getPackageById,
  isPackageId,
  packageTitle,
} from "../data/pricing"
import { homeHeroImage } from "../brollop_portfolio/images"

type FormFields = {
  name: string
  email: string
  package: string
  date: string
  message: string
}

const initialForm: FormFields = {
  name: "",
  email: "",
  package: "",
  date: "",
  message: "",
}

const CONTACT_EMAIL = "kolacostudio@gmail.com"

const CONTACT_VISUAL_SRC = homeHeroImage

const inputClassName =
  "min-h-12 w-full rounded-none border-0 border-b border-kp-border bg-transparent px-1 py-3 text-base text-kp-body placeholder:text-kp-subtle transition-colors focus:border-kp-cta focus:outline-none focus:ring-0 md:min-h-11 md:text-sm"

const selectClassName = `${inputClassName} cursor-pointer appearance-none bg-kp-page pr-8`

function interestMessage(packageId: string, loc: Locale): string {
  if (!isPackageId(packageId)) return ""
  const pkg = getPackageById(packageId)
  if (!pkg) return ""
  const prefix = translate(loc, "contact.interestPrefix")
  return `${prefix} ${packageTitle(pkg, loc)}`
}

const Contact = () => {
  const { locale, t } = useLanguage()
  const [searchParams] = useSearchParams()
  const [form, setForm] = useState<FormFields>(initialForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormFields, string>>>(
    {},
  )
  const [submitted, setSubmitted] = useState(false)
  const prevLocaleRef = useRef(locale)
  const lastPackageParamRef = useRef<string | null>(null)

  const packageParam = searchParams.get("package")

  useEffect(() => {
    if (!packageParam || !isPackageId(packageParam)) {
      lastPackageParamRef.current = packageParam
      return
    }
    const paramChanged = lastPackageParamRef.current !== packageParam
    lastPackageParamRef.current = packageParam

    setForm((f) => ({
      ...f,
      package: packageParam,
      message: paramChanged
        ? interestMessage(packageParam, locale)
        : f.message.trim() === ""
          ? interestMessage(packageParam, locale)
          : f.message,
    }))
  }, [packageParam, locale])

  useEffect(() => {
    const prev = prevLocaleRef.current
    if (prev === locale) return
    prevLocaleRef.current = locale

    setForm((f) => {
      if (!f.package || !isPackageId(f.package)) return f
      const oldMsg = interestMessage(f.package, prev)
      if (f.message.trim() === oldMsg.trim()) {
        return { ...f, message: interestMessage(f.package, locale) }
      }
      return f
    })
  }, [locale])

  const validate = (): Partial<Record<keyof FormFields, string>> => {
    const newErrors: Partial<Record<keyof FormFields, string>> = {}

    if (!form.name.trim()) newErrors.name = t("contact.errors.name")

    if (!form.email.trim()) {
      newErrors.email = t("contact.errors.emailRequired")
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = t("contact.errors.emailInvalid")
    }

    if (!form.date.trim()) {
      newErrors.date = t("contact.errors.dateRequired")
    } else if (!/^\d{4}\/\d{2}\/\d{2}$/.test(form.date)) {
      newErrors.date = t("contact.errors.dateFormat")
    }

    if (!form.message.trim()) {
      newErrors.message = t("contact.errors.message")
    }

    return newErrors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(false)

    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    const subject = encodeURIComponent(
      `Bröllopsförfrågan / Wedding inquiry — ${form.name}`,
    )
    const pkgLine =
      form.package && isPackageId(form.package)
        ? `\nPaket / Package: ${packageTitle(getPackageById(form.package)!, locale)}`
        : ""
    const body = encodeURIComponent(
      `Namn / Name: ${form.name}\nE-post / Email: ${form.email}${pkgLine}\nBröllopsdatum / Wedding date: ${form.date}\n\n${form.message}`,
    )
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`

    window.location.assign(mailto)
    setSubmitted(true)
    setForm(initialForm)
    lastPackageParamRef.current = null
  }

  const handleChange = (field: keyof FormFields, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

const handlePackageChange = (value: string) => {
  setForm((prev) => {
    const next: FormFields = { ...prev, package: value }

    // 👉 om användaren väljer "ingen"
    if (!value) {
      next.package = ""
      next.message = "" // eller behåll om du vill
      return next
    }

    if (isPackageId(value)) {
      const newInterest = interestMessage(value, locale)

      const prevInterest =
        prev.package && isPackageId(prev.package)
          ? interestMessage(prev.package, locale)
          : ""

      const isOldInterest =
        prev.message.trim() === prevInterest.trim()

      if (isOldInterest || !prev.message.trim()) {
        next.message = newInterest
      }
    }

    return next
  })
}

  return (
    <section
      className={`min-h-dvh pb-12 sm:pb-14 md:pb-16 lg:pb-20 ${belowNav}`}
      aria-labelledby="contact-heading"
    >
      <div className={`${pageContainer} max-w-6xl`}>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-stretch md:gap-x-10 md:gap-y-0 lg:gap-x-12 xl:gap-x-14">
          <Reveal className="flex w-full flex-col items-center justify-center">
            <figure className="w-full max-w-xl lg:max-w-2xl">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-kp-wash">
                <img
                  src={CONTACT_VISUAL_SRC}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>
          </Reveal>

          <div className="mx-auto flex w-full max-w-xl flex-col justify-start gap-10 md:mx-0 lg:max-w-2xl">
            <Reveal>
              <header className="w-full space-y-5 text-center md:text-left">
                <h1
                  id="contact-heading"
                  className="text-3xl font-light tracking-wide text-kp-heading sm:text-4xl md:text-4xl lg:text-5xl"
                >
                  {t("contact.title")}
                </h1>
                <p className="text-sm leading-relaxed text-kp-muted sm:text-base md:text-base lg:text-lg">
                  {t("contact.intro")}
                </p>
              </header>
            </Reveal>

            <Reveal>
              <form
                onSubmit={handleSubmit}
                className="flex w-full flex-col gap-6"
                noValidate
              >
                {submitted ? (
                  <div
                    className="space-y-2 rounded-sm bg-kp-wash px-4 py-4 text-sm text-kp-body"
                    role="status"
                  >
                    <p className="font-medium text-kp-heading">
                      {t("contact.successTitle")}
                    </p>
                    <p className="leading-relaxed text-kp-muted">
                      {t("contact.successBody")}
                    </p>
                    <p className="text-caption">{t("contact.openMailHint")}</p>
                  </div>
                ) : null}

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="sr-only">
                    {t("contact.namePh")}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder={t("contact.namePh")}
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className={inputClassName}
                    aria-invalid={errors.name ? "true" : "false"}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                  />
                  {errors.name ? (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="text-xs text-red-600"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="sr-only">
                    {t("contact.emailPh")}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder={t("contact.emailPh")}
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className={inputClassName}
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                  />
                  {errors.email ? (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="text-xs text-red-600"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-package"
                    className="text-center text-caption md:text-left"
                  >
                    {t("contact.packageLabel")}
                  </label>
                  <select
                    id="contact-package"
                    name="package"
                    value={form.package}
                    onChange={(e) => handlePackageChange(e.target.value)}
                    className={selectClassName}
                    aria-describedby={
                      form.package === "custom"
                        ? "contact-package-custom-hint"
                        : undefined
                    }
                  >
                    <option value="">{t("contact.packagePlaceholder")}</option>
                    {PRICING_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {packageTitle(pkg, locale)}
                      </option>
                    ))}
                  </select>
                  {form.package === "custom" ? (
                    <p
                      id="contact-package-custom-hint"
                      className="text-caption text-kp-subtle"
                    >
                      {t("contact.customHelper")}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-date"
                    className="text-center text-caption md:text-left"
                  >
                    {t("contact.weddingDateLabel")}
                  </label>
                  <input
                    id="contact-date"
                    name="date"
                    type="text"
                    inputMode="numeric"
                    placeholder={t("contact.datePh")}
                    value={form.date}
                    onChange={(e) => handleChange("date", e.target.value)}
                    className={inputClassName}
                    aria-invalid={errors.date ? "true" : "false"}
                    aria-describedby={
                      errors.date ? "contact-date-error" : undefined
                    }
                  />
                  {errors.date ? (
                    <p
                      id="contact-date-error"
                      role="alert"
                      className="text-xs text-red-600"
                    >
                      {errors.date}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="sr-only">
                    {t("contact.messagePh")}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    placeholder={t("contact.messagePh")}
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className={`${inputClassName} resize-none`}
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="text-xs text-red-600"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="min-h-12 w-full bg-kp-btn px-6 py-3 text-sm font-normal tracking-wide text-white transition-colors hover:bg-kp-btn-hover sm:text-base md:w-auto md:self-start md:py-3.5"
                >
                  {t("contact.submit")}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
