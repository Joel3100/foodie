import FeatureCard from "../ui/FeatureCard";

function FeaturesSection() {
  const features = [
    {
      id: 1,
      icon: "🚚",
      title: "Fast Delivery",
      description: "Get your food delivered in under 30 minutes.",
    },

    {
      id: 2,
      icon: "🥙",
      title: "Fresh Ingredients",
      description: "We use only fresh and high quality ingredients.",
    },

    {
      id: 3,
      icon: "💳",
      title: "Easy Payment",
      description: "Multiple secure payment methods available.",
    },
  ];

  return (
    <section id="features" className="pt-24 py-20 px-6 md:px-12 bg-gray-100">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why choose us?</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          We provide the best service to make your food experience amazing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature) => (
          <FeatureCard
            key={feature.id}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturesSection;
