import HeroIntro from '../components/HeroIntro'
import EditorialIntro from '../components/EditorialIntro';
import FeaturedStories from '../components/FeaturedStories'
import TestimonialQuote from '../components/TestimonialQuote'
import CTASection from '../components/CTASection'

const Home = () => {
  return (
    <>
      <HeroIntro />
      <EditorialIntro />
      <FeaturedStories />
      <TestimonialQuote />
      <CTASection />
    </>
  )
}

export default Home
