import { Link } from "react-router-dom";
import { siteConfig } from "../../config/sites";

function AboutSection() {
  return (
    <section
      id="about"
      className="flex flex-col items-center gap-10 px-6 py-20 md:flex-row md:px-12 bg-white"
    >
      <div className="md:w-1/2">
        <img
          src={siteConfig.images.about}
          alt={`Inside ${siteConfig.brandName}`}
          className="w-full rounded-xl shadow-lg"
        />
      </div>

      <div className="md:w-1/2">
        <p className="mb-3 font-semibold text-brand-500">About Us</p>
        <h2 className="mb-6 text-3xl font-bold md:text-4xl">
          Made With Passion, Delivered With Care
        </h2>
        <p className="mb-8 text-gray-600">
          {siteConfig.brandName} started with one goal: bring restaurant-quality
          meals to your door, fast. Every dish is prepared fresh daily using
          ingredients we'd be proud to serve our own families.
        </p>
        <Link
          to="/about"
          className="inline-block px-6 py-3 text-white transition bg-brand-500 rounded-lg hover:bg-brand-600"
        >
          Learn More
        </Link>
      </div>
    </section>
  );
}

export default AboutSection;
