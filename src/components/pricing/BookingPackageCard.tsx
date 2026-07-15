import type { Locale } from "../../i18n/translations"
import type { PricingPackage } from "../../data/pricing"
import { packageDescriptionLines, packageTitle } from "../../data/pricing"
import { Reveal } from "../Reveal"
import { GlowBox } from "../GlowBox"

type BookingPackageCardProps = {
  pkg: PricingPackage
  locale: Locale
  bookLabel: string
  requestCustomLabel: string
}

export function BookingPackageCard({
  pkg,
  locale,
  bookLabel,
  requestCustomLabel,
}: BookingPackageCardProps) {
  const title = packageTitle(pkg, locale)
  const summary = packageDescriptionLines(pkg, locale)[0] ?? ""
  const ctaText = pkg.id === "custom" ? requestCustomLabel : bookLabel
  const href = `/?package=${encodeURIComponent(pkg.id)}#contact`

  return (
    <Reveal>
      <GlowBox
        as="article"
        sectionId="events"
        className="flex h-full flex-col border border-brand-border bg-brand-surface p-6 sm:p-8"
      >
        <h3 className="text-lg font-bold uppercase tracking-[0.15em] text-brand-text sm:text-xl">
          {title}
        </h3>

        {pkg.price ? (
          <p className="mt-3 text-sm font-semibold tracking-[0.1em] text-brand-accent">
            {pkg.price}
          </p>
        ) : null}

        <p className="mt-4 flex-1 text-sm leading-relaxed text-brand-muted">
          {summary}
        </p>

        <GlowBox
          as="a"
          sectionId="events"
          href={href}
          className="mt-6 inline-flex min-h-11 items-center justify-center border border-brand-accent bg-brand-accent px-6 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-brand-bg transition-colors hover:bg-brand-accent-hover"
        >
          {ctaText}
        </GlowBox>
      </GlowBox>
    </Reveal>
  )
}
