import { Link } from "react-router-dom";

function CTASection() {
  return (
    <section
      id="cta"
      className="py-20 px-6 md:px-12 bg-brand-500 text-white text-center"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-6">
        Ready To Order Your Favorite Meal?
      </h2>

      <p className="max-w-2xl mx-auto mb-8 text-brand-100">
        Join thousands of happy customers enjoying fast delivery and delicious
        meals every day.
      </p>

      <Link
        to="/menu"
        className="inline-block bg-white text-brand-500 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition duration-300"
      >
        Order Now
      </Link>
    </section>
  );
}

export default CTASection;
