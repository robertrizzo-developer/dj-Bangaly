const images = [
  "/src/assets/images/p1.jpg",
  "/src/assets/images/p2.jpg",
  "/src/assets/images/p3.jpg",
  "/src/assets/images/p4.jpg",
  "/src/assets/images/p5.jpg",
  "/src/assets/images/p6.jpg",
]

const ImageGrid = () => {
  return (
    <section className="p-8 pt-24">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        {images.map((img, index) => (
          <div key={index} className="overflow-hidden">
            <img
              src={img}
              className="w-full h-[400px] object-cover hover:scale-105 transition duration-500"
            />
          </div>
        ))}

      </div>

    </section>
  )
}

export default ImageGrid