import { Link } from 'react-router-dom'

const CTASection = () => {
  return (
    <section className="p-16 text-center">
      <h2>Let's tell your story</h2>
      <Link to="/contact" className="mt-4 inline-block border px-6 py-2">
        Kontakt
      </Link>
    </section>
  )
}

export default CTASection
