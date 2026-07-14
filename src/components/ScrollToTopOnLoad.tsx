import { useLayoutEffect } from "react"
import { scrollToSection } from "../utils/scrollToSection"

/**
 * Ensures fresh visits and reloads start at the top.
 * Keeps deep-link scroll only for booking links (?package=…#contact).
 */
const ScrollToTopOnLoad = () => {
  useLayoutEffect(() => {
    const previous = history.scrollRestoration
    history.scrollRestoration = "manual"

    const params = new URLSearchParams(window.location.search)
    const hash = window.location.hash.replace("#", "")
    const deepLinkContact = hash === "contact" && params.has("package")

    if (deepLinkContact) {
      requestAnimationFrame(() => scrollToSection("contact"))
      return () => {
        history.scrollRestoration = previous
      }
    }

    window.scrollTo(0, 0)

    const cleanUrl = `${window.location.pathname}${window.location.search}`
    if (window.location.hash) {
      history.replaceState(null, "", cleanUrl)
    }

    return () => {
      history.scrollRestoration = previous
    }
  }, [])

  return null
}

export default ScrollToTopOnLoad
