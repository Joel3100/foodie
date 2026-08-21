import { useState } from "react";
import type { MenuItem } from "../../types";
import { siteConfig } from "../../config/sites";
import { useCart } from "../../context/CartContext";

interface FoodCardProps {
  item: MenuItem;
}

function FoodCard({ item }: FoodCardProps) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem(item.id);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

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

          <button
            onClick={handleAdd}
            className={`px-4 py-2 rounded-lg text-white transition ${
              justAdded ? "bg-green-500" : "bg-brand-500 hover:bg-brand-600"
            }`}
          >
            {justAdded ? "Added ✓" : "Order"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
