export type Locale = "sv" | "en"

export type TranslationTree = {
  nav: {
    home: string
    portfolio: string
    pricing: string
    contact: string
  }
  hero: { tagline: string; quote: string }
  editorial: {
    headline: string
    body: string
  }
  storyCard: { viewStory: string }
  story: { back: string }
  stories: {
    kevinEmilia: { title: string; couple: string; intro: string }
    lovaMarkus: { title: string; couple: string; intro: string }
  }
  storyNotFound: string
  testimonial: { quote: string }
  cta: { title: string; button: string }
  portfolio: { title: string; subtitle: string }
  gallery: { title: string }
  contact: {
    title: string
    intro: string
    namePh: string
    emailPh: string
    packageLabel: string
    packagePlaceholder: string
    customHelper: string
    interestPrefix: string
    weddingDateLabel: string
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
  footer: { rights: string; instagram: string }
  priser: {
    title: string
    subtitle: string
    bookPackage: string
    requestCustom: string
    steps: {
      s1t: string
      s1d: string
      s2t: string
      s2d: string
      s3t: string
      s3d: string
      s4t: string
      s4d: string
    }
  }
}

export const translations: Record<Locale, TranslationTree> = {
  sv: {
    nav: {
      home: "Hem",
      portfolio: "Portfolio",
      pricing: "Priser",
      contact: "Kontakt",
    },
    hero: {
      tagline: "Bröllopsfotograf",
      quote: "Varje kärlekshistoria förtjänar att berättas",
    },
    editorial: {
      headline: "Detta är en fin quote som betyder mycket",
      body: "Bröllopsfotograf med fokus på det som faktiskt händer. Bröllopsfotograf med fokus på det som faktiskt händer. Bröllopsfotograf med fokus på det som faktiskt händer. Bröllopsfotograf med fokus på det som faktiskt händer.",
    },
    storyCard: { viewStory: "Se berättelsen" },
    story: { back: "Tillbaka" },
    stories: {
      kevinEmilia: {
        title: "Bröllop i Nacka Kyrka", 
        couple: "KEVIN + EMILIA",
        intro:
          "Ett bröllop fyllt av värme, detaljer och ögonblick som förtjänar att minnas.",
      },
      lovaMarkus: {
        title: "Bohemiskt bröllop",
        couple: "LOVA + MARKUS",
        intro:
          "En mjuk, bohemisk stämning och äkta känslor genom hela dagen.",
      },
    },
    storyNotFound: "Berättelsen hittades inte.",
    testimonial: {
      quote: "“Det här var den bästa upplevelsen vi kunnat önska oss.”",
    },
    cta: {
      title: "Ska vi berätta er historia?",
      button: "Kontakt",
    },
    portfolio: {
      title: "Portfolio",
      subtitle: "Utvalda ögonblick från vigslar och firanden.",
    },
    gallery: { title: "Galleri" },
    contact: {
      title: "Kontakt",
      intro:
        "Vad roligt att du hittade hit! Jag tar mer än gärna emot förfrågningar, frågor och tankar kring er dag. Skriv några rader så återkommer jag så snart jag kan.",
      namePh: "Namn",
      emailPh: "E-post",
      packageLabel: "Paket",
      packagePlaceholder: "Välj paket",
      customHelper: "Beskriv vad ni söker",
      interestPrefix: "Jag är intresserad av:",
      weddingDateLabel: "Bröllopsdatum",
      datePh: "ÅÅÅÅ/MM/DD",
      messagePh: "Berätta om er bröllopsdag",
      submit: "Skicka",
      successTitle: "Tack!",
      successBody:
        "Din förfrågan är redo att skickas. Öppna din e-postapp för att slutföra meddelandet till oss.",
      openMailHint: "Om inget öppnas automatiskt, kontrollera att du har en e-postklient installerad.",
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
      rights: "Alla rättigheter förbehållna",
      instagram: "Instagram",
    },
    priser: {
      title: "Tjänster",
      subtitle: "Paket anpassade efter er bröllopsdag.",
      bookPackage: "Boka detta paket",
      requestCustom: "Skicka förfrågan",
      steps: {
        s1t: "01 — Förfrågan",
        s1d: "Hör av er och berätta om er dag.",
        s2t: "02 — Samtal",
        s2d: "Vi går igenom vision och detaljer tillsammans.",
        s3t: "03 — Er dag",
        s3d: "Jag finns där för att fånga varje ögonblick.",
        s4t: "04 — Leverans",
        s4d: "Ni får ert vackert redigerade galleri.",
      },
    },
  },
  en: {
    nav: {
      home: "Home",
      portfolio: "Portfolio",
      pricing: "Pricing",
      contact: "Contact",
    },
    hero: {
      tagline: "Wedding photographer",
      quote: "Every love story deserves to be told",
    },
    editorial: {
      headline:
        "This is a beautiful sentiment—one that lingers long after the day is done.",
      body: "Kolaco Rizzo captures love stories with a natural, romantic, and editorial approach. From intimate ceremonies to destination weddings, every story is told with intention and artistry.",
    },
    storyCard: { viewStory: "View story" },
    story: { back: "Back" },
    stories: {
      kevinEmilia: {
        title: "Wedding at Nacka Church",
        couple: "KEVIN + EMILIA",
        intro:
          "A wedding full of warmth, detail, and moments worth remembering.",
      },
      lovaMarkus: {
        title: "Bohemian wedding",
        couple: "LOVA + MARKUS",
        intro:
          "A soft, bohemian mood and genuine emotion from morning to night.",
      },
    },
    storyNotFound: "Story not found.",
    testimonial: {
      quote: "“This was the best experience we could have wished for.”",
    },
    cta: {
      title: "Let’s tell your story",
      button: "Contact",
    },
    portfolio: {
      title: "Portfolio",
      subtitle: "Selected moments from weddings and celebrations.",
    },
    gallery: { title: "Gallery" },
    contact: {
      title: "Contact",
      intro:
        "I’m so glad you’re here. I’d love to hear about your plans, questions, and hopes for your day. Send a message and I’ll get back to you as soon as I can.",
      namePh: "Name",
      emailPh: "Email",
      packageLabel: "Package",
      packagePlaceholder: "Select a package",
      customHelper: "Describe what you are looking for",
      interestPrefix: "I am interested in:",
      weddingDateLabel: "Wedding date",
      datePh: "YYYY/MM/DD",
      messagePh: "Tell me about your wedding day",
      submit: "Send",
      successTitle: "Thank you!",
      successBody:
        "Your message is ready to send. Open your email app to complete it to us.",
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
      rights: "All rights reserved",
      instagram: "Instagram",
    },
    priser: {
      title: "Services",
      subtitle: "Tailored packages for your wedding day.",
      bookPackage: "Book this package",
      requestCustom: "Request custom package",
      steps: {
        s1t: "01 — Inquiry",
        s1d: "Reach out and tell me about your day.",
        s2t: "02 — Consultation",
        s2d: "We’ll talk through your vision and details.",
        s3t: "03 — Your day",
        s3d: "I’ll be there to capture every moment.",
        s4t: "04 — Delivery",
        s4d: "Receive your beautifully edited gallery.",
      },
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
