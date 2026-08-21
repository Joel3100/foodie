import { Link } from "react-router-dom";
import { siteConfig } from "../../config/sites";

function HeroSection() {
  return (
    <section
      id="home"
      className="flex flex-col items-center justify-between gap-10 px-6 py-16 md:flex-row md:px-12 bg-gray-50"
    >
      <div className="max-w-xl">
        <p className="mb-4 font-semibold text-brand-500">
          {siteConfig.tagline}
        </p>

        <h2 className="mb-6 text-3xl font-bold leading-tight md:text-5xl">
          Delicious Meals Delivered To Your Door
        </h2>

        <p className="mb-8 text-gray-600">{siteConfig.description}</p>

        <div className="flex gap-4">
          <Link
            to="/menu"
            className="px-6 py-3 text-white transition bg-brand-500 rounded-lg hover:bg-brand-600"
          >
            Order Now
          </Link>
          <Link
            to="/menu"
            className="px-6 py-3 transition border border-gray-300 rounded-lg hover:bg-gray-100 hover:border-brand-500"
          >
            View Menu
          </Link>
        </div>
      </div>

      <div>
        <img
          src={siteConfig.images.hero}
          alt="Food"
          className="w-full md:w-112.5 rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}

export default HeroSection;
