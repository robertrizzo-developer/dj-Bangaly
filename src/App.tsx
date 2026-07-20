import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import ScrollToTopButton from "./components/ScrollToTopButton"
import ScrollToTopOnLoad from "./components/ScrollToTopOnLoad"
import { ActiveSectionProvider } from "./hooks/useActiveSection"
import { OverlayProvider } from "./hooks/useOverlayOpen"

function App() {
  return (
    <Router>
      <ScrollToTopOnLoad />
      <ActiveSectionProvider>
        <OverlayProvider>
          <Navbar />
          <main id="main-content" className="min-h-dvh">
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
          </main>
          <ScrollToTopButton />
          <Footer />
        </OverlayProvider>
      </ActiveSectionProvider>
    </Router>
  )
}

export default App
