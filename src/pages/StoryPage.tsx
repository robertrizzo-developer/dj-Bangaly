import { useParams } from "react-router-dom"

const stories = {
  "lisa-jack": {
    title: "Glamorous wedding at Biltmore Estate",
    couple: "LISA + JACK",
    image: "/src/assets/images/story1.jpg",
  },
  "emma-noah": {
    title: "Romantic countryside celebration",
    couple: "EMMA + NOAH",
    image: "/src/assets/images/story2.jpg",
  },
}

const StoryPage = () => {
  const { slug } = useParams()

  const story = stories[slug as keyof typeof stories]

  if (!story) {
    return <div className="p-8">Story not found</div>
  }

  return (
    <div>

      {/* HERO FULL SCREEN */}
      <section className="relative w-full h-screen">
        <img
          src={story.image}
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black/20">
          <h1 className="text-4xl md:text-6xl font-light tracking-wide">
            {story.title}
          </h1>

          <p className="text-sm mt-4 tracking-wide">
            {story.couple}
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <div className="px-8 py-16 max-w-5xl mx-auto space-y-12">

        <p className="text-lg leading-relaxed text-gray-700">
          This is where your full wedding story will live. 
          You can describe the couple, the location, and the experience.
        </p>

        {/* Image grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <img src="/src/assets/images/sample1.jpg" className="w-full h-[400px] object-cover" />
          <img src="/src/assets/images/sample2.jpg" className="w-full h-[400px] object-cover" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <img src="/src/assets/images/sample3.jpg" className="w-full h-[400px] object-cover" />
          <img src="/src/assets/images/sample4.jpg" className="w-full h-[400px] object-cover" />
        </div>

      </div>

    </div>
  )
}

export default StoryPage