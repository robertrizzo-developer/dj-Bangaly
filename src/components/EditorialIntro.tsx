const EditorialIntro = () => {
  return (
    <section className="w-full py-12 px-6 md:px-16 bg-white text-black">
      <div className="max-w-6xl mx-auto">

        {/* Headline */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-4xl font-light leading-tight tracking-wide">
            fabulous<br />
            harmonious<br />
            photography
          </h2>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-12 items-center">

          {/* Images */}
          <div className="w-full grid grid-cols-2 gap-4">
            <img
              src="/src/assets/images/sample1.jpg"
              alt=""
              className="w-full h-[400px] object-cover"
            />
            <img
              src="/src/assets/images/sample2.jpg"
              alt=""
              className="w-full h-[400px] object-cover"
            />
            <img
              src="/src/assets/images/sample3.jpg"
              alt=""
              className="w-full h-[400px] object-cover"
            />
            <img
              src="/src/assets/images/sample4.jpg"
              alt=""
              className="w-full h-[400px] object-cover"
            />
          </div>

        {/* Text */}
        <div className="max-w-md mx-auto mt-6">
        <p className="text-lg leading-relaxed text-gray-700 text-center">
            Kolaco Rizzo is a wedding photographer capturing love stories
            with a natural, romantic, and editorial approach. From intimate
            ceremonies to destination weddings, every story is told with
            intention and artistry.
        </p>
        </div>

        </div>
      </div>
    </section>
  )
}

export default EditorialIntro