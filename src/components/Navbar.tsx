import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full p-6 flex justify-center bg-white/70 backdrop-blur z-50">
      <div className="flex gap-6 text-sm">

        <Link
          to="/"
          className="px-3 py-1 transition-all duration-500 hover:bg-black hover:text-white hover:-translate-y-1 rounded-md"
        >
          Hem
        </Link>

        <Link
          to="/portfolio"
          className="px-3 py-1 transition-all duration-500 hover:bg-black hover:text-white hover:-translate-y-1 rounded-md"
        >
          Portfolio
        </Link>

        <Link
          to="/priser"
          className="px-3 py-1 transition-all duration-500 hover:bg-black hover:text-white hover:-translate-y-1 rounded-md"
        >
          Priser
        </Link>

        <Link
          to="/contact"
          className="px-3 py-1 transition-all duration-500 hover:bg-black hover:text-white hover:-translate-y-1 rounded-md"
        >
          Kontakt
        </Link>

      </div>
    </nav>
  )
}

export default Navbar