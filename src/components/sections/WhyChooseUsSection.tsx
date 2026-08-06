import { useRef, useState } from "react";
import FeatureCard from "../ui/FeatureCard";
import { features } from "../../data/features";

function WhyChooseUsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const cardWidth = container.firstElementChild?.clientWidth ?? 1;
    const gap = 16; // matches gap-4 below
    const index = Math.round(container.scrollLeft / (cardWidth + gap));
    setActiveIndex(index);
  };

  const scrollToIndex = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;

    const card = container.children[index] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <section id="why-choose-us" className="py-20 px-6 md:px-12 bg-gray-100">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Why choose our <span className="text-brand-500">Food</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Five reasons our customers keep coming back.
        </p>
      </div>

      {/* Mobile: horizontal scroll-snap carousel. Desktop (md+): full grid, no scroll. */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 scrollbar-hide md:grid md:grid-cols-3 lg:grid-cols-5 md:overflow-visible md:mx-0 md:px-0 md:pb-0"
      >
        {features.map((feature) => (
          <div
            key={feature.id}
            className="shrink-0 w-[80%] snap-center md:w-auto"
          >
            <FeatureCard feature={feature} />
          </div>
        ))}
      </div>

      {/* Dot indicators — mobile only */}
      <div className="flex justify-center gap-2 mt-6 md:hidden">
        {features.map((feature, index) => (
          <button
            key={feature.id}
            aria-label={`Go to ${feature.title}`}
            onClick={() => scrollToIndex(index)}
            className={`h-2 rounded-full transition-all ${
              index === activeIndex ? "w-6 bg-brand-500" : "w-2 bg-brand-200"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
