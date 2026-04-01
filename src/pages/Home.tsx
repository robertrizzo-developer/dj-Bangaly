import HeroIntro from '../components/HeroIntro'
import EditorialIntro from '../components/EditorialIntro';
import FeaturedStories from '../components/FeaturedStories'
import TestimonialQuote from '../components/TestimonialQuote'
import GalleryPreview from '../components/GalleryPreview'
import CTASection from '../components/CTASection'

const Home = () => {
  return (
    <>
      <HeroIntro />
      <EditorialIntro />
      <FeaturedStories />
      <TestimonialQuote />
      <GalleryPreview />
      <CTASection />
    </>
  )
}

export default Home
