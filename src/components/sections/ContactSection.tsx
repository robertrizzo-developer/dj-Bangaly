import { useEffect, useRef, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { pageContainer, sectionY, sectionTitle } from "../../layout/patterns"
import { useLanguage } from "../../i18n/useLanguage"
import { translate, type Locale } from "../../i18n/translations"
import { Reveal } from "../Reveal"
import { GlowBox, glowBoxClass, glowBoxStyle } from "../GlowBox"
import { DatePickerField } from "../DatePickerField"
import { useSectionLit } from "../../hooks/useActiveSection"
import {
  PRICING_PACKAGES,
  getPackageById,
  isPackageId,
  packageTitle,
} from "../../data/pricing"
import { CONTACT_EMAIL } from "../../data/contact"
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

const inputClassName =
  "min-h-12 w-full rounded-none border border-brand-border bg-brand-surface px-3 py-3 text-base text-brand-text placeholder:text-brand-muted transition-colors focus:border-brand-accent focus:outline-none focus:ring-0 md:min-h-11 md:text-sm"

function interestMessage(packageId: string, loc: Locale): string {
  if (!isPackageId(packageId)) return ""
  const pkg = getPackageById(packageId)
  if (!pkg) return ""
  const prefix = translate(loc, "contact.interestPrefix")
  return `${prefix} ${packageTitle(pkg, loc)}`
}

const ContactSection = () => {
  const { locale, t } = useLanguage()
  const contactLit = useSectionLit("contact")
  const fieldClass = (extra = "") =>
    glowBoxClass(contactLit, `${inputClassName} ${extra}`.trim())
  const fieldStyle = glowBoxStyle()
  const minEventDate = new Date().toISOString().slice(0, 10)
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

    const subject = encodeURIComponent(`DJ booking inquiry — ${form.name}`)
    const pkgLine =
      form.package && isPackageId(form.package)
        ? `\nPaket / Package: ${packageTitle(getPackageById(form.package)!, locale)}`
        : ""
    const body = encodeURIComponent(
      `Namn / Name: ${form.name}\nE-post / Email: ${form.email}${pkgLine}\nEventdatum / Event date: ${form.date}\n\n${form.message}`,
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

      if (!value) {
        next.package = ""
        next.message = ""
        return next
      }

      if (isPackageId(value)) {
        const newInterest = interestMessage(value, locale)
        const prevInterest =
          prev.package && isPackageId(prev.package)
            ? interestMessage(prev.package, locale)
            : ""
        const isOldInterest = prev.message.trim() === prevInterest.trim()

        if (isOldInterest || !prev.message.trim()) {
          next.message = newInterest
        }
      }

      return next
    })
  }

  return (
    <section id="contact" className={`${sectionY} bg-brand-bg`}>
      <div className={`${pageContainer} max-w-4xl`}>
        <Reveal className="mb-10 text-center sm:mb-16">
          <h2 className={sectionTitle}>{t("contact.title")}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-brand-muted sm:text-base">
            {t("contact.intro")}
          </p>
        </Reveal>

        <Reveal className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <GlowBox
            as="div"
            sectionId="contact"
            className="border border-brand-border bg-brand-surface p-6"
          >
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-accent">
              {t("contact.bookingTitle")}
            </h3>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-3 block text-sm text-brand-text transition-colors hover:text-brand-accent"
            >
              {CONTACT_EMAIL}
            </a>
          </GlowBox>
          <GlowBox
            as="div"
            sectionId="contact"
            className="border border-brand-border bg-brand-surface p-6"
          >
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-accent">
              {t("contact.managementTitle")}
            </h3>
            <p className="mt-3 text-sm text-brand-muted">—</p>
          </GlowBox>
        </Reveal>

        <Reveal>
          <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-5"
            noValidate
          >
            {submitted ? (
              <GlowBox
                as="div"
                sectionId="contact"
                className="space-y-2 border border-brand-border bg-brand-surface px-4 py-4 text-sm text-brand-text"
                role="status"
              >
                <p className="font-semibold uppercase tracking-[0.1em] text-brand-accent">
                  {t("contact.successTitle")}
                </p>
                <p className="leading-relaxed text-brand-muted">
                  {t("contact.successBody")}
                </p>
                <p className="text-caption">{t("contact.openMailHint")}</p>
              </GlowBox>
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
                className={fieldClass()}
                style={fieldStyle}
                aria-invalid={errors.name ? "true" : "false"}
              />
              {errors.name ? (
                <p role="alert" className="text-xs text-red-400">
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
                className={fieldClass()}
                style={fieldStyle}
                aria-invalid={errors.email ? "true" : "false"}
              />
              {errors.email ? (
                <p role="alert" className="text-xs text-red-400">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-package" className="text-caption">
                {t("contact.packageLabel")}
              </label>
              <select
                id="contact-package"
                name="package"
                value={form.package}
                onChange={(e) => handlePackageChange(e.target.value)}
                className={fieldClass("cursor-pointer appearance-none")}
                style={fieldStyle}
              >
                <option value="">{t("contact.packagePlaceholder")}</option>
                {PRICING_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {packageTitle(pkg, locale)}
                  </option>
                ))}
              </select>
              {form.package === "custom" ? (
                <p className="text-caption text-brand-muted">
                  {t("contact.customHelper")}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-date" className="text-caption">
                {t("contact.eventDateLabel")}
              </label>
              <DatePickerField
                id="contact-date"
                name="date"
                value={form.date}
                min={minEventDate}
                onChange={(value) => handleChange("date", value)}
                className={fieldClass()}
                style={fieldStyle}
                openCalendarLabel={t("contact.openCalendarLabel")}
                aria-invalid={errors.date ? "true" : "false"}
              />
              {errors.date ? (
                <p role="alert" className="text-xs text-red-400">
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
                className={fieldClass("resize-none")}
                style={fieldStyle}
                aria-invalid={errors.message ? "true" : "false"}
              />
              {errors.message ? (
                <p role="alert" className="text-xs text-red-400">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <GlowBox
              as="button"
              type="submit"
              sectionId="contact"
              className="min-h-12 w-full border border-brand-accent bg-brand-accent px-6 py-3 text-sm font-bold uppercase tracking-[0.15em] text-brand-bg transition-colors hover:bg-brand-accent-hover md:w-auto md:self-start"
            >
              {t("contact.submit")}
            </GlowBox>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export default ContactSection
