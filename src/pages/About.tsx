import { siteConfig } from "../config/sites";

function About() {
  return (
    <section className="px-6 py-20 md:px-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-3xl font-bold md:text-4xl">
          About {siteConfig.brandName}
        </h1>
        <p className="max-w-xl mx-auto text-gray-600">{siteConfig.description}</p>
      </div>

      <div className="flex flex-col items-center gap-10 mb-16 md:flex-row">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
          alt={`${siteConfig.brandName} kitchen`}
          className="md:w-1/2 rounded-xl shadow-lg"
        />
        <div className="md:w-1/2">
          <h2 className="mb-4 text-2xl font-bold">Our Story</h2>
          <p className="mb-4 text-gray-600">
            {siteConfig.brandName} started with one goal: bring restaurant-quality
            meals to your door, fast. What began as a small kitchen has grown
            into a delivery service trusted by hundreds of happy customers.
          </p>
          <p className="text-gray-600">
            We believe good food shouldn't mean a long wait or a complicated
            order — just fresh ingredients, honest recipes, and delivery you
            can count on.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="p-6 text-center bg-gray-100 rounded-xl">
          <div className="mb-3 text-3xl">🎯</div>
          <h3 className="mb-2 font-semibold">Our Mission</h3>
          <p className="text-sm text-gray-600">
            Make quality food accessible and convenient for everyone.
          </p>
        </div>
        <div className="p-6 text-center bg-gray-100 rounded-xl">
          <div className="mb-3 text-3xl">🌱</div>
          <h3 className="mb-2 font-semibold">Our Values</h3>
          <p className="text-sm text-gray-600">
            Freshness, honesty, and respect for every customer's time.
          </p>
        </div>
        <div className="p-6 text-center bg-gray-100 rounded-xl">
          <div className="mb-3 text-3xl">🤝</div>
          <h3 className="mb-2 font-semibold">Our Promise</h3>
          <p className="text-sm text-gray-600">
            If you're not happy with an order, we'll make it right.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
