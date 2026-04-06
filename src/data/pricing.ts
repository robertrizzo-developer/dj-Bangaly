import type { Locale } from "../i18n/translations"

export type PackageId =
  | "heldag"
  | "halvdag"
  | "portraits-ceremony"
  | "portraits-or-ceremony"
  | "custom"

export type LocalizedString = { sv: string; en: string }

export type PricingPackage = {
  id: PackageId
  title: LocalizedString
  /** Display price; omit on custom with `null` */
  price: string | null
  description: { sv: string[]; en: string[] }
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: "heldag",
    title: { sv: "Heldag", en: "Full Day" },
    price: "30 000 kr",
    description: {
      sv: [
        "Tio timmars fotografering med mig vid er sida — från de första förberedelserna till middagen.",
        "Inkluderar konsultation och planering så att vi kan fokusera på känslan och ögonblicken när dagen kommer.",
        "Ni får ett komplett bröllop, levererat inom fyra veckor, med trehundra noggrant redigerade bilder.",
      ],
      en: [
        "Ten hours of photography with me alongside you — from the first preparations through dinner.",
        "Includes consultation and planning so we can stay present with feeling and moments when the day arrives.",
        "You receive full wedding coverage, delivered within four weeks, with three hundred carefully edited images.",
      ],
    },
  },
  {
    id: "halvdag",
    title: { sv: "Halvdag", en: "Half Day" },
    price: "20 000 kr",
    description: {
      sv: [
        "Fem timmars täckning med flexibel tidsplan — perfekt när ni vill prioritera vigsel, porträtt och en del av festen.",
        "Vigsel och porträtt ingår; vi anpassar efter er dag och ljuset.",
        "Tvåhundra redigerade bilder som sammanfattar ert valda kapitel.",
      ],
      en: [
        "Five hours of coverage with a flexible schedule — ideal when you want to prioritize ceremony, portraits, and part of the celebration.",
        "Ceremony and portraits are included; we shape the timeline around your day and the light.",
        "Two hundred edited images that reflect the chapter you choose.",
      ],
    },
  },
  {
    id: "portraits-ceremony",
    title: { sv: "Porträtt & vigsel", en: "Portraits & Ceremony" },
    price: "15 000 kr",
    description: {
      sv: [
        "Tre timmar för porträtt och vigsel — ett samlat paket när ni vill ha både känslan runt altaret och tid för varandra.",
        "Sjuttio utvalda bilder, redigerade i samma lugna, redaktionella ton som genomsyrar mitt arbete.",
      ],
      en: [
        "Three hours for portraits and ceremony — a cohesive option when you want both the atmosphere at the altar and time together.",
        "Seventy selected images, edited in the same calm, editorial tone that runs through my work.",
      ],
    },
  },
  {
    id: "portraits-or-ceremony",
    title: { sv: "Porträtt eller vigsel", en: "Portraits or Ceremony" },
    price: "10 000 kr",
    description: {
      sv: [
        "En och en halv timme — antingen porträtt eller vigsel, beroende på vad som passar er bäst.",
        "Femtio bilder som fångar det ögonblick ni vill bära med er.",
      ],
      en: [
        "One and a half hours — either portraits or ceremony, depending on what suits you best.",
        "Fifty images that hold the moment you want to keep.",
      ],
    },
  },
  {
    id: "custom",
    title: { sv: "Skräddarsytt paket", en: "Custom package" },
    price: null,
    description: {
      sv: [
        "Varje bröllop är unikt. Passar inget av paketen er dag kan vi forma täckning tillsammans — tid, platser och leverans efter era önskemål.",
        "Skriv några rader om vad ni söker, så återkommer jag med ett förslag.",
      ],
      en: [
        "Every wedding is unique. If none of these options fit your day, we can shape coverage together — timeline, locations, and deliverables tailored to you.",
        "Share a few lines about what you are looking for, and I will return with a proposal.",
      ],
    },
  },
]

export function isPackageId(value: string): value is PackageId {
  return PRICING_PACKAGES.some((p) => p.id === value)
}

export function getPackageById(id: string): PricingPackage | undefined {
  return PRICING_PACKAGES.find((p) => p.id === id)
}

export function packageTitle(pkg: PricingPackage, locale: Locale): string {
  return pkg.title[locale]
}

export function packageDescriptionLines(
  pkg: PricingPackage,
  locale: Locale,
): string[] {
  return pkg.description[locale]
}
