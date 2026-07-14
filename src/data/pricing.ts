import type { Locale } from "../i18n/translations"

export type PackageId =
  | "club-night"
  | "private-party"
  | "wedding-dj"
  | "corporate"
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
    id: "club-night",
    title: { sv: "Klubbkväll", en: "Club Night" },
    price: "från 8 000 kr",
    description: {
      sv: [
        "Tre till fyra timmars DJ-set på klubb, bar eller liknande venue.",
        "Professionell utrustning och en setlista anpassad efter publiken och stämningen.",
        "Perfekt för kvällar där dansgolvet ska vara i fokus.",
      ],
      en: [
        "Three to four hours of DJing at a club, bar, or similar venue.",
        "Professional equipment and a setlist tailored to the crowd and atmosphere.",
        "Perfect for nights where the dance floor is the priority.",
      ],
    },
  },
  {
    id: "private-party",
    title: { sv: "Privat fest", en: "Private Party" },
    price: "från 10 000 kr",
    description: {
      sv: [
        "Fyra till sex timmars musik för födelsedagar, husfester och privata firanden.",
        "Vi planerar musiken tillsammans så att stämningen matchar ditt sällskap.",
        "Flexibel uppläggning — från lounge till fullt dansgolv.",
      ],
      en: [
        "Four to six hours of music for birthdays, house parties, and private celebrations.",
        "We plan the music together so the vibe matches your crowd.",
        "Flexible setup — from lounge to full dance floor.",
      ],
    },
  },
  {
    id: "wedding-dj",
    title: { sv: "Bröllops-DJ", en: "Wedding DJ" },
    price: "från 15 000 kr",
    description: {
      sv: [
        "Komplett DJ-upplägg för bröllopsfesten — från middag till sista dansen.",
        "Vi går igenom önskemål, tidsplan och musikstil i förväg.",
        "Jag håller energin uppe och ser till att alla får en kväll att minnas.",
      ],
      en: [
        "Full DJ setup for the wedding reception — from dinner to the last dance.",
        "We go through requests, timeline, and music style in advance.",
        "I keep the energy up and make sure everyone has a night to remember.",
      ],
    },
  },
  {
    id: "corporate",
    title: { sv: "Företagsevent", en: "Corporate Event" },
    price: "från 12 000 kr",
    description: {
      sv: [
        "DJ för galor, konferenser, lanseringar och företagsfester.",
        "Anpassad musikprofil som passar er profil och publik.",
        "Diskret upplägg med fokus på professionell leverans.",
      ],
      en: [
        "DJ for galas, conferences, launches, and corporate parties.",
        "Tailored music profile that fits your brand and audience.",
        "Discreet setup with a focus on professional delivery.",
      ],
    },
  },
  {
    id: "custom",
    title: { sv: "Skräddarsytt paket", en: "Custom package" },
    price: null,
    description: {
      sv: [
        "Varje event är unikt. Passar inget av paketen kan vi forma upplägget tillsammans — tid, plats och musik efter dina önskemål.",
        "Skriv några rader om vad du söker, så återkommer jag med ett förslag.",
      ],
      en: [
        "Every event is unique. If none of these options fit, we can shape the setup together — timing, venue, and music tailored to you.",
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
