import { useEffect } from "react"
import { useLocation } from "react-router-dom"

/**
 * Scrolls the document to the top on every client-side route change.
 */
const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
  }, [pathname])

  return null
}

export default ScrollToTop
