import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import ScrollToTopButton from "./components/ScrollToTopButton"
import ScrollToTopOnLoad from "./components/ScrollToTopOnLoad"

function App() {
  return (
    <Router>
      <ScrollToTopOnLoad />
      <Navbar />
      <main id="main-content" className="min-h-dvh">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
      <ScrollToTopButton />
      <Footer />
    </Router>
  )
}

export default App
