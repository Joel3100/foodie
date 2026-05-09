function FoodCard({ image, name, description, price, rating }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg hover:scale-105 transition duration-300 overflow-hidden">
     
      <img src={image} alt={name} className="w-full h-48 object-cover" />

      <div className="p-5">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-xl font-semibold">{name}</h3>
          <span className="text-orange-500 font-bold">${price}</span>
        </div>

        <p className="text-gray-600 text-sm mb-4">{description}</p>

        <div className="flex justify-between items-center">
          <span className="text-yellow-500">⭐{rating}</span>

          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition">
            Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
