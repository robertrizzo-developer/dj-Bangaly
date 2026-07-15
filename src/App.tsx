import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import ScrollToTopButton from "./components/ScrollToTopButton"
import ScrollToTopOnLoad from "./components/ScrollToTopOnLoad"
import { ActiveSectionProvider } from "./hooks/useActiveSection"

function App() {
  return (
    <Router>
      <ScrollToTopOnLoad />
      <ActiveSectionProvider>
        <Navbar />
        <main id="main-content" className="min-h-dvh">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
        <ScrollToTopButton />
        <Footer />
      </ActiveSectionProvider>
    </Router>
  )
}

export default App
