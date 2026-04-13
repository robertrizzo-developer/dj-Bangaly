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
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-5 right-4 z-[60] transition-opacity duration-300 md:bottom-auto md:right-6 md:top-24 lg:top-28 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-kp-page/95 text-kp-heading text-lg shadow-md backdrop-blur transition hover:scale-105 hover:bg-kp-cta hover:text-white md:h-11 md:w-11">
        ↑
      </span>
    </button>
  )
}

export default ScrollToTopButton
