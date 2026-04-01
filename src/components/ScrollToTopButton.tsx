import { useEffect, useState } from "react"

const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 200) {
        setVisible(true)
      } else {
        setVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <button
      onClick={scrollToTop}
      className={`fixed top-6 right-6 z-50 transition-opacity duration-300 hover:scale-105 transition duration-500
      ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
    >
      <div className="w-10 h-10 flex items-center justify-center border border-black/20 rounded-full bg-white/80 backdrop-blur hover:bg-black hover:text-white transition">
        ↑
      </div>
    </button>
  )
}

export default ScrollToTopButton