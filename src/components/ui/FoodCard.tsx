import type { MenuItem } from "../../types";
import { siteConfig } from "../../config/sites";

interface FoodCardProps {
  item: MenuItem;
}

function FoodCard({ item }: FoodCardProps) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg hover:scale-105 transition duration-300 overflow-hidden">
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-xl font-semibold">{item.name}</h3>
          <span className="text-brand-500 font-bold">
            {siteConfig.currencySymbol}
            {item.price}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4">{item.description}</p>

        <div className="flex justify-between items-center">
          <span className="text-yellow-500">⭐ {item.rating.toFixed(1)}</span>

          <button className="bg-brand-500 text-white px-4 py-2 rounded-lg hover:bg-brand-600 transition">
            Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
