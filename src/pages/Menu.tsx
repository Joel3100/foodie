import { useState } from "react";
import FoodCard from "../components/ui/FoodCard";
import { menuItems } from "../data/menu";
import type { MenuItem } from "../types";

type CategoryFilter = MenuItem["category"] | "all";

const categories: CategoryFilter[] = [
  "all",
  "pizza",
  "burger",
  "pasta",
  "drink",
  "dessert",
];

function Menu() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");

  const visibleItems =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section className="px-6 py-20 md:px-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-3xl font-bold md:text-4xl">Our Full Menu</h1>
        <p className="max-w-xl mx-auto text-gray-600">
          Browse every dish we offer, freshly made to order.
        </p>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full capitalize transition border ${
              activeCategory === category
                ? "bg-brand-500 text-white border-brand-500"
                : "bg-white text-gray-700 border-gray-300 hover:border-brand-500"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {visibleItems.length === 0 ? (
        <p className="text-center text-gray-500">
          No dishes in this category yet — check back soon.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {visibleItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Menu;
