import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Gallery from './pages/Gallery'
import StoryPage from './pages/StoryPage'
import Priser from './pages/Priser'
import Contact from './pages/Contact'
import ScrollToTopButton from './components/ScrollToTopButton'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <main id="main-content" className="min-h-dvh">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/stories/:slug" element={<StoryPage />} />
          <Route path="/portfolio/:id" element={<Gallery />} />
          <Route path="/priser" element={<Priser />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <ScrollToTopButton />
      <Footer />
    </Router>
  )
}

export default App
