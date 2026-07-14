import { useEffect, useState } from "react"

const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 240)
    }

    window.addEventListener("scroll", toggleVisibility, { passive: true })
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    window.history.replaceState(null, "", "#home")
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-[calc(1rem+env(safe-area-inset-right,0px))] z-[60] transition-opacity duration-300 md:bottom-8 md:right-6 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-accent text-base font-bold text-brand-bg shadow-lg transition hover:bg-brand-accent-hover md:h-12 md:w-12">
        ↑
      </span>
    </button>
  )
}

export default ScrollToTopButton
