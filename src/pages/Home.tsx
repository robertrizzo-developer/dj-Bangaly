import HeroIntro from '../components/HeroIntro'
import EditorialIntro from '../components/EditorialIntro';
import FeaturedStories from '../components/FeaturedStories'
import CTASection from '../components/CTASection'

const Home = () => {
  return (
    <>
      <HeroIntro />
      <EditorialIntro />
      <FeaturedStories />
      <CTASection />
    </>
  )
}

export default Home
