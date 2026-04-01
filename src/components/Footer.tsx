const Footer = () => {
  return (
    <footer className="px-8 py-12 border-t">

      <div className="max-w-6xl mx-auto space-y-10">

        {/* Top section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Left: Brand / Copyright */}
          <div className="text-center md:text-left space-y-2">
            <h3 className="text-lg font-light tracking-wide">
              Kolaco Rizzo
            </h3>
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} All rights reserved
            </p>
          </div>

          {/* Right: Instagram link */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm underline"
          >
            {/* Instagram SVG icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1.5" />
            </svg>

            Instagram
          </a>

        </div>

        {/* Instagram preview grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <img
            src="/src/assets/images/ig1.jpg"
            className="w-full h-[120px] object-cover"
          />
          <img
            src="/src/assets/images/ig2.jpg"
            className="w-full h-[120px] object-cover"
          />
          <img
            src="/src/assets/images/ig3.jpg"
            className="w-full h-[120px] object-cover"
          />
          <img
            src="/src/assets/images/ig4.jpg"
            className="w-full h-[120px] object-cover"
          />

        </div>

      </div>

    </footer>
  )
}

export default Footer