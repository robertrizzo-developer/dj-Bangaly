import { useState } from "react"

type FormFields = {
  name: string
  email: string
  date: string
  message: string
}

const initialForm: FormFields = {
  name: "",
  email: "",
  date: "",
  message: "",
}

/** Swap for `import contactVisual from '../assets/images/profile.jpg'` when the asset exists. */
const CONTACT_VISUAL_SRC =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80"

const inputClassName =
  "w-full border border-neutral-300 bg-white px-4 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 transition-shadow focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900"

const Contact = () => {
  const [form, setForm] = useState<FormFields>(initialForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormFields, string>>>(
    {},
  )

  const validate = (): Partial<Record<keyof FormFields, string>> => {
    const newErrors: Partial<Record<keyof FormFields, string>> = {}

    if (!form.name.trim()) newErrors.name = "Namn är obligatoriskt"

    if (!form.email.trim()) {
      newErrors.email = "E-post är obligatorisk"
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Ogiltig e-postadress"
    }

    if (!form.date.trim()) {
      newErrors.date = "Datum är obligatoriskt"
    } else if (!/^\d{4}\/\d{2}\/\d{2}$/.test(form.date)) {
      newErrors.date = "Format: YYYY/MM/DD"
    }

    if (!form.message.trim()) {
      newErrors.message = "Meddelande är obligatoriskt"
    }

    return newErrors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      console.log("Form submitted:", form)
    }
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

  return (
    <section
      className="min-h-dvh px-5 pb-12 pt-28 sm:px-8 sm:pb-14 sm:pt-32 md:px-10 md:pb-16 md:pt-32 lg:px-14 lg:pb-20 xl:px-16"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-5xl">
        {/* Equal columns; image centered in its cell */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-stretch md:gap-x-12 md:gap-y-0 lg:gap-x-14">
          <div className="flex w-full flex-col items-center justify-center">
            <figure className="w-full max-w-xl lg:max-w-2xl">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
                <img
                  src={CONTACT_VISUAL_SRC}
                  alt="Stämningsfullt bröllopsfoto i mjukt ljus"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>
          </div>

          {/* Right: title, copy, form — shared measure */}
          <div className="mx-auto flex w-full max-w-xl flex-col justify-start gap-10 md:mx-0 lg:max-w-2xl">
            <header className="w-full space-y-5 text-center md:text-left">
              <h1
                id="contact-heading"
                className="text-3xl font-light tracking-wide text-neutral-900 sm:text-4xl"
              >
                Kontakt
              </h1>
              <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
                Vad glad jag är att just du hittade hit! Jag tar mer än gärna
                emot förfrågningar, önskemål, funderingar och även förhoppningar
                i formuläret nedan. Skicka iväg ett meddelande så kan vi boka in
                ett första möte.
              </p>
            </header>

            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-6"
              noValidate
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="sr-only">
                  Namn
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Namn"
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
                  E-post
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="E-post"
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
                  htmlFor="contact-date"
                  className="text-center text-xs font-normal tracking-wide text-neutral-500 md:text-left"
                >
                  Bröllopsdatum
                </label>
                <input
                  id="contact-date"
                  name="date"
                  type="text"
                  inputMode="numeric"
                  placeholder="YYYY/MM/DD"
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
                  Meddelande
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="Berätta om er bröllopsdag"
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
                className="w-full border border-neutral-900 bg-neutral-900 px-6 py-3.5 text-sm font-normal tracking-wide text-white transition-colors hover:bg-neutral-800 md:w-auto md:self-start"
              >
                Skicka
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
