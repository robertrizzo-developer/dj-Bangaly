import { NAV_OFFSET } from "../layout/patterns"

function scrollBehavior(): ScrollBehavior {
  if (typeof window === "undefined") return "auto"

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches

  return reducedMotion || coarsePointer ? "auto" : "smooth"
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return

  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
  window.scrollTo({ top, behavior: scrollBehavior() })
  window.history.replaceState(null, "", `#${id}`)
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: scrollBehavior() })
}
