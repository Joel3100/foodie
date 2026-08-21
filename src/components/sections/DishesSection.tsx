import FoodCard from "../ui/FoodCard";
import { menuItems } from "../../data/menu";

function DishesSection() {
  return (
    <section id="dishes" className="py-20 px-6 md:px-12 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Our Popular Dishes
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Explore our most loved dishes by customers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {menuItems.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default DishesSection;
