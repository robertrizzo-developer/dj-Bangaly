import { Link } from "react-router-dom"
import type { Locale } from "../../i18n/translations"
import type { PricingPackage } from "../../data/pricing"
import {
  packageDescriptionLines,
  packageTitle,
} from "../../data/pricing"
import { Reveal } from "../Reveal"

type PricingSectionProps = {
  pkg: PricingPackage
  locale: Locale
  bookLabel: string
  requestCustomLabel: string
}

export function PricingSection({
  pkg,
  locale,
  bookLabel,
  requestCustomLabel,
}: PricingSectionProps) {
  const title = packageTitle(pkg, locale)
  const paragraphs = packageDescriptionLines(pkg, locale)
  const ctaText = pkg.id === "custom" ? requestCustomLabel : bookLabel
  const to = `/contact?package=${encodeURIComponent(pkg.id)}`

  return (
    <Reveal>
      <article
        className="group border-b border-neutral-200/80 py-16 sm:py-20 md:py-24 lg:py-28 last:border-b-0"
        aria-labelledby={`pricing-${pkg.id}-title`}
      >
        <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
          <h2
            id={`pricing-${pkg.id}-title`}
            className="font-serif text-3xl font-light tracking-[0.2em] text-neutral-900 sm:text-4xl md:text-5xl md:tracking-[0.22em]"
          >
            {title}
          </h2>

          {pkg.price ? (
            <p className="mt-8 text-sm font-light tracking-[0.18em] text-neutral-500 sm:mt-10 sm:text-base">
              {pkg.price}
            </p>
          ) : (
            <p className="mt-8 text-sm font-light tracking-wide text-neutral-400 sm:mt-10 sm:text-base">
              —
            </p>
          )}

          <div className="mt-10 space-y-6 text-left sm:mt-12 sm:space-y-7 md:mt-14">
            {paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-base font-light leading-[1.85] text-neutral-600 sm:text-lg sm:leading-[1.9] md:text-lg"
              >
                {p}
              </p>
            ))}
          </div>

          <div className="mt-12 sm:mt-14 md:mt-16">
            <Link
              to={to}
              className="inline-flex min-h-12 items-center justify-center border border-neutral-900 bg-white px-10 py-3 text-xs font-normal tracking-[0.2em] text-neutral-900 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-neutral-900 hover:text-white sm:min-h-[3.25rem] sm:px-12 sm:text-sm"
            >
              {ctaText}
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
