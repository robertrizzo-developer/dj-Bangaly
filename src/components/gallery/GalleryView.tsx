import { useParams } from 'react-router-dom'

const GalleryView = () => {
  const { id } = useParams()

  return (
    <section className="p-8 pt-24">
      <h1 className="text-3xl font-light mb-8">Gallery {id}</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        <div className="h-[300px] bg-gray-200" />
        <div className="h-[300px] bg-gray-200" />
        <div className="h-[300px] bg-gray-200" />
      </div>
    </section>
  )
}

export default GalleryView
