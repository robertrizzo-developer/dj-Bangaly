import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { LanguageContext } from "./languageContext"
import { type Locale, translate } from "./translations"

const STORAGE_KEY = "bangaly-locale"

function readStoredLocale(): Locale {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === "en" || raw === "sv") return raw
  } catch {
    /* ignore */
  }
  return "sv"
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => readStoredLocale())

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
    document.documentElement.lang = next === "sv" ? "sv" : "en"
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale === "sv" ? "sv" : "en"
  }, [locale])

  const t = useCallback((path: string) => translate(locale, path), [locale])

  const value = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}
