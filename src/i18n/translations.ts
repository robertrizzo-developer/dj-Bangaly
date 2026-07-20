export type Locale = "sv" | "en"

export type SectionId =
  | "home"
  | "about"
  | "events"
  | "music"
  | "gallery"
  | "socials"
  | "contact"

export type AboutFact = {
  label: string
  value: string
}

export type TranslationTree = {
  nav: Record<SectionId, string>
  hero: { tagline: string; scrollHint: string }
  about: {
    title: string
    intro: string
    facts: readonly AboutFact[]
  }
  events: {
    title: string
    emptyState: string
    bookingTitle: string
    bookPackage: string
    requestCustom: string
  }
  music: {
    title: string
    streamingTitle: string
    genresTitle: string
    openPlaylist: string
    comingSoon: string
    nowPlaying: string
    tracklist: string
  }
  gallery: {
    title: string
    subtitle: string
    emptyState: string
    openFolder: string
    closeModal: string
    photoCount: string
    folders: Record<
      "event1",
      {
        title: string
        description: string
      }
    >
  }
  socials: {
    title: string
    handle: string
    follow: string
  }
  contact: {
    title: string
    intro: string
    bookingTitle: string
    managementTitle: string
    namePh: string
    emailPh: string
    packageLabel: string
    packagePlaceholder: string
    customHelper: string
    interestPrefix: string
    eventDateLabel: string
    openCalendarLabel: string
    datePh: string
    messagePh: string
    submit: string
    successTitle: string
    successBody: string
    openMailHint: string
    errors: {
      name: string
      emailRequired: string
      emailInvalid: string
      dateRequired: string
      dateFormat: string
      message: string
    }
  }
  footer: {
    rights: string
    privacy: string
    terms: string
    cookies: string
  }
}

export const translations: Record<Locale, TranslationTree> = {
  sv: {
    nav: {
      home: "Hem",
      about: "Om",
      events: "Event",
      music: "Musik",
      gallery: "Galleri",
      socials: "Socialt",
      contact: "Kontakt",
    },
    hero: {
      tagline: "DJ & Musikproducent",
      scrollHint: "Scrolla",
    },
    about: {
      title: "Om Bangaly",
      intro:
        "Bangaly är DJ och musikproducent med fokus på energi, känsla och dansgolv som håller hela natten. Här är några snabba fakta om honom.",
      facts: [
        { label: "Baserad i", value: "Stockholm, Sverige" },
        { label: "Sound", value: "House, Techno, Drum & Bass & mer" },
        { label: "Erfarenhet", value: "10+ år bakom decks" },
        { label: "Spelar på", value: "Klubbar, festivaler & privata event" },
        { label: "Också", value: "Musikproducent & livesets" },
        { label: "Bokning", value: "Öppen för klubb, fest & företag" },
      ],
    },
    events: {
      title: "Event",
      emptyState:
        "Inga kommande event hittades just nu. Kom tillbaka senare!",
      bookingTitle: "Bokning",
      bookPackage: "Boka",
      requestCustom: "Skicka förfrågan",
    },
    music: {
      title: "Musik",
      streamingTitle: "Lyssna",
      genresTitle: "Genrer",
      openPlaylist: "Öppna spellista",
      comingSoon: "Kommer snart",
      nowPlaying: "Spelas nu",
      tracklist: "Spellista",
    },
    gallery: {
      title: "Galleri",
      subtitle: "Ögonblick från klubbar, festivaler och privata event.",
      emptyState: "Bilder kommer snart.",
      openFolder: "Visa bilder",
      closeModal: "Stäng",
      photoCount: "bilder",
      folders: {
        event1: {
          title: "Event 1",
          description: "Foton från ett live-set — klubb, dansgolv och stämning.",
        },
      },
    },
    socials: {
      title: "Socialt",
      handle: "@bangalydj",
      follow: "Följ",
    },
    contact: {
      title: "Kontakt",
      intro:
        "Vill du boka mig för ditt event? Skriv några rader om typ av tillställning, plats och datum så återkommer jag så snart jag kan.",
      bookingTitle: "Bokning",
      managementTitle: "Management",
      namePh: "Namn",
      emailPh: "E-post",
      packageLabel: "Paket",
      packagePlaceholder: "Välj paket",
      customHelper: "Beskriv vad du söker",
      interestPrefix: "Jag är intresserad av:",
      eventDateLabel: "Eventdatum",
      openCalendarLabel: "Öppna kalender",
      datePh: "ÅÅÅÅ/MM/DD",
      messagePh: "Berätta om ditt event — typ, plats, antal gäster",
      submit: "Skicka",
      successTitle: "Tack!",
      successBody:
        "Din förfrågan är redo att skickas. Öppna din e-postapp för att slutföra meddelandet.",
      openMailHint:
        "Om inget öppnas automatiskt, kontrollera att du har en e-postklient installerad.",
      errors: {
        name: "Namn är obligatoriskt",
        emailRequired: "E-post är obligatorisk",
        emailInvalid: "Ogiltig e-postadress",
        dateRequired: "Datum är obligatoriskt",
        dateFormat: "Format: YYYY/MM/DD",
        message: "Meddelande är obligatoriskt",
      },
    },
    footer: {
      rights: "Bangaly DJ",
      privacy: "Integritetspolicy",
      terms: "Villkor",
      cookies: "Cookies",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      events: "Events",
      music: "Music",
      gallery: "Gallery",
      socials: "Socials",
      contact: "Contact",
    },
    hero: {
      tagline: "DJ & Music Producer",
      scrollHint: "Scroll",
    },
    about: {
      title: "About Bangaly",
      intro:
        "Bangaly is a DJ and music producer focused on energy, emotion, and dance floors that stay alive all night. Here are a few quick facts to get to know him.",
      facts: [
        { label: "Based in", value: "Stockholm, Sweden" },
        { label: "Sound", value: "House, Techno, Drum & Bass & more" },
        { label: "Experience", value: "10+ years behind the decks" },
        { label: "Plays", value: "Clubs, festivals & private events" },
        { label: "Also", value: "Music producer & live sets" },
        { label: "Booking", value: "Open for club, party & corporate gigs" },
      ],
    },
    events: {
      title: "Events",
      emptyState:
        "No upcoming events found at this time. Please check back later!",
      bookingTitle: "Booking",
      bookPackage: "Book",
      requestCustom: "Request",
    },
    music: {
      title: "Music",
      streamingTitle: "Listen",
      genresTitle: "Genres",
      openPlaylist: "Open playlist",
      comingSoon: "Coming soon",
      nowPlaying: "Now playing",
      tracklist: "Tracklist",
    },
    gallery: {
      title: "Gallery",
      subtitle: "Moments from clubs, festivals, and private events.",
      emptyState: "Photos coming soon.",
      openFolder: "View photos",
      closeModal: "Close",
      photoCount: "photos",
      folders: {
        event1: {
          title: "Event 1",
          description: "Photos from a live set — club energy, dance floor, and vibe.",
        },
      },
    },
    socials: {
      title: "Socials",
      handle: "@bangalydj",
      follow: "Follow",
    },
    contact: {
      title: "Contact",
      intro:
        "Want to book me for your event? Send a few lines about the type of occasion, venue, and date — I'll get back to you as soon as I can.",
      bookingTitle: "Booking",
      managementTitle: "Management",
      namePh: "Name",
      emailPh: "Email",
      packageLabel: "Package",
      packagePlaceholder: "Select a package",
      customHelper: "Describe what you are looking for",
      interestPrefix: "I am interested in:",
      eventDateLabel: "Event date",
      openCalendarLabel: "Open calendar",
      datePh: "YYYY/MM/DD",
      messagePh: "Tell me about your event — type, venue, guest count",
      submit: "Send",
      successTitle: "Thank you!",
      successBody:
        "Your message is ready to send. Open your email app to complete it.",
      openMailHint:
        "If nothing opens, make sure you have a default email client set up.",
      errors: {
        name: "Name is required",
        emailRequired: "Email is required",
        emailInvalid: "Invalid email address",
        dateRequired: "Date is required",
        dateFormat: "Format: YYYY/MM/DD",
        message: "Message is required",
      },
    },
    footer: {
      rights: "Bangaly DJ",
      privacy: "Privacy policy",
      terms: "Terms & conditions",
      cookies: "Cookie settings",
    },
  },
}

export function translate(locale: Locale, path: string): string {
  const parts = path.split(".")
  let cur: unknown = translations[locale]
  for (const p of parts) {
    if (cur && typeof cur === "object" && p in (cur as object)) {
      cur = (cur as Record<string, unknown>)[p]
    } else {
      return path
    }
  }
  return typeof cur === "string" ? cur : path
}
