import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"

/** Matches scroll order on Home */
const DEFAULT_IDS = ["home", "about", "music", "events", "gallery", "socials", "contact"]

/** Viewport anchor — section nearest this line becomes active */
const VIEWPORT_ANCHOR_RATIO = 0.33

type ActiveSectionContextValue = {
  activeSectionId: string
}

const ActiveSectionContext = createContext<ActiveSectionContextValue | null>(
  null,
)

type ActiveSectionProviderProps = {
  children: ReactNode
  sectionIds?: string[]
}

function pickClosestSection(sectionIds: string[]): string {
  const anchor = window.innerHeight * VIEWPORT_ANCHOR_RATIO
  let bestId = sectionIds[0] ?? "home"
  let bestDistance = Infinity

  for (const id of sectionIds) {
    const el = document.getElementById(id)
    if (!el) continue

    const rect = el.getBoundingClientRect()
    if (rect.bottom <= 0 || rect.top >= window.innerHeight) continue

    const center = rect.top + rect.height / 2
    const distance = Math.abs(center - anchor)

    if (distance < bestDistance) {
      bestDistance = distance
      bestId = id
    }
  }

  return bestId
}

export function ActiveSectionProvider({
  children,
  sectionIds = DEFAULT_IDS,
}: ActiveSectionProviderProps) {
  const [activeSectionId, setActiveSectionId] = useState(
    sectionIds[0] ?? "home",
  )
  const ratiosRef = useRef<Map<string, number>>(new Map())

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el != null)

    if (elements.length === 0) return

    for (const id of sectionIds) {
      ratiosRef.current.set(id, 0)
    }

    const resolveActive = () => {
      let maxRatio = 0
      let bestByRatio = sectionIds[0] ?? "home"

      for (const id of sectionIds) {
        const ratio = ratiosRef.current.get(id) ?? 0
        if (ratio > maxRatio) {
          maxRatio = ratio
          bestByRatio = id
        }
      }

      const next =
        maxRatio >= 0.08 ? bestByRatio : pickClosestSection(sectionIds)

      setActiveSectionId((prev) => (prev === next ? prev : next))
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id
          if (!id) continue
          ratiosRef.current.set(
            id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          )
        }
        resolveActive()
      },
      {
        rootMargin: "-12% 0px -50% 0px",
        threshold: [0, 0.05, 0.1, 0.25, 0.5, 0.75, 1],
      },
    )

    for (const el of elements) observer.observe(el)

    let raf = 0
    const onScrollOrResize = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(resolveActive)
    }

    resolveActive()
    window.addEventListener("scroll", onScrollOrResize, { passive: true })
    window.addEventListener("resize", onScrollOrResize, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener("scroll", onScrollOrResize)
      window.removeEventListener("resize", onScrollOrResize)
    }
  }, [sectionIds])

  return (
    <ActiveSectionContext.Provider value={{ activeSectionId }}>
      {children}
    </ActiveSectionContext.Provider>
  )
}

export function useActiveSection(): string {
  const ctx = useContext(ActiveSectionContext)
  if (!ctx) {
    throw new Error(
      "useActiveSection must be used within ActiveSectionProvider",
    )
  }
  return ctx.activeSectionId
}

export function useSectionLit(sectionId: string): boolean {
  return useActiveSection() === sectionId
}
