import { UPCOMING_EVENTS } from "../../data/events"
import { PRICING_PACKAGES } from "../../data/pricing"
import { pageContainer, sectionY, sectionTitle } from "../../layout/patterns"
import { useLanguage } from "../../i18n/useLanguage"
import { Reveal } from "../Reveal"
import { GlowBox } from "../GlowBox"
import { BookingPackageCard } from "../pricing/BookingPackageCard"

const EventsSection = () => {
  const { locale, t } = useLanguage()

  return (
    <section id="events" className={`${sectionY} bg-brand-bg`}>
      <div className={`${pageContainer} max-w-6xl`}>
        <Reveal className="mb-10 text-center sm:mb-16">
          <h2 className={sectionTitle}>{t("events.title")}</h2>
        </Reveal>

        <Reveal>
          {UPCOMING_EVENTS.length === 0 ? (
            <p className="text-center text-sm leading-relaxed text-brand-muted sm:text-base md:max-w-xl md:mx-auto">
              {t("events.emptyState")}
            </p>
          ) : (
            <ul className="space-y-4">
              {UPCOMING_EVENTS.map((event) => (
                <GlowBox
                  key={event.id}
                  as="li"
                  sectionId="events"
                  className="flex flex-col gap-4 border border-brand-border bg-brand-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-2"
                >
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.1em] text-brand-text">
                      {event.date}
                    </p>
                    <p className="mt-1 text-sm text-brand-muted">
                      {event.venue} — {event.city}
                    </p>
                  </div>
                  {event.ticketUrl ? (
                    <GlowBox
                      as="a"
                      sectionId="events"
                      href={event.ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center self-start border border-brand-accent px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-accent transition-colors hover:bg-brand-accent hover:text-brand-bg sm:self-auto"
                    >
                      Tickets
                    </GlowBox>
                  ) : null}
                </GlowBox>
              ))}
            </ul>
          )}
        </Reveal>

        <Reveal className="mt-16 text-center sm:mt-20">
          <h3 className="text-xl font-bold uppercase tracking-[0.2em] text-brand-text sm:text-2xl">
            {t("events.bookingTitle")}
          </h3>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRICING_PACKAGES.map((pkg) => (
            <BookingPackageCard
              key={pkg.id}
              pkg={pkg}
              locale={locale}
              bookLabel={t("events.bookPackage")}
              requestCustomLabel={t("events.requestCustom")}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default EventsSection
