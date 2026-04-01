import StoryCard from "../components/StoryCard"

const FeaturedStories = () => {
  return (
    <section className="px-8 py-16">
      
      {/* Grid wrapper border */}
      <div className="grid md:grid-cols-2 gap-12 p-4">

        {/* Card 1 wrapper border */}
        <div className="border border-black-500 p-2">
          <StoryCard
            image="/src/assets/images/story1.jpg"
            title="Glamorous wedding at Biltmore Estate"
            couple="LISA + JACK"
            slug="lisa-jack"
          />
        </div>

        {/* Card 2 wrapper border */}
        <div className="border border-black-500 p-2">
          <StoryCard
            image="/src/assets/images/story2.jpg"
            title="Romantic countryside celebration"
            couple="EMMA + NOAH"
            slug="emma-noah"
          />
        </div>

      </div>

    </section>
  )
}

export default FeaturedStories