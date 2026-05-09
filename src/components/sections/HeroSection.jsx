function HeroSection() {
  return (
    <section id="home" className="flex flex-col items-center justify-between gap-10 px-6 py-16 md:flex-row md:px-12 bg-gray-50">
      {/* Left Side */}
      <div className="max-w-xl">
        <p className="mb-4 font-semibold text-orange-500">
          Fast & Fresh Delivery
        </p>

        <h2 className="mb-6 text-3xl font-bold leading-tight md:text-5xl">
          Delicious Meals Delivered To Your Door
        </h2>

        <p className="mb-8 text-gray-600">
          Order your favorite food from the best restaurants near you. <br />
          Fresh Ingredients | Fast Delivery | Amazing Taste.
        </p>

        <div className="flex gap-4">
          <button className="px-6 py-3 text-white transition bg-orange-500 rounded-lg hover:bg-orange-600">
            Order Now
          </button>
          <button className="px-6 py-3 transition border border-gray-300 rounded-lg hover:bg-gray-100 hover:border-orange-500">
            View Menu
          </button>
        </div>
      </div>

      {/* Right Side*/}
      <div>
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          alt="Food"
          className="w-full md:w-[450px] rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}

export default HeroSection;
