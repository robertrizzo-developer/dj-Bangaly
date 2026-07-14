import { NAV_OFFSET } from "../layout/patterns"

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return

  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
  window.scrollTo({ top, behavior: "smooth" })
  window.history.replaceState(null, "", `#${id}`)
}
