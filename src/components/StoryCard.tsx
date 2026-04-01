import { Link } from "react-router-dom"

type StoryCardProps = {
  image: string
  title: string
  couple: string
  slug: string
}

const StoryCard = ({ image, title, couple, slug }: StoryCardProps) => {
  return (
    <div className="space-y-4">
      
      <img
        src={image}
        alt={title}
        className="w-full h-[500px] object-cover"
      />

      <div className="text-center space-y-2">
        <h3 className="text-xl font-light tracking-wide">
          {title}
        </h3>

        <p className="text-sm text-gray-500">
          {couple}
        </p>

        <Link
          to={`/stories/${slug}`}
          className="inline-block mt-2 underline text-sm"
        >
          View story
        </Link>
      </div>

    </div>
  )
}

export default StoryCard