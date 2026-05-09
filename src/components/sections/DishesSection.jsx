import FoodCard from "../ui/FoodCard";

function DishesSection() {
  const dishes = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      name: "Margherita Pizza",
      description: "Classic delight with fresh tomatoes and mozzarella.",
      price: 12,
      rating: 4.8,
    },

    {
      id: 2,
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
      name: "Beef Burger",
      description: "Juicy grilled beef burger with fresh lettuce.",
      price: 10,
      rating: 4.6,
    },

    {
      id: 3,
      image: "https://images.unsplash.com/photo-1600891964092-4316c288032e",
      name: "Pasta Alfredo",
      description: "Creamy Alfredo pasta with parmesan cheese.",
      price: 14,
      rating: 4.7,
    },
  ];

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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 hover:-translate-y-2 border border-gray-100">
        {dishes.map((dish) => (
          <FoodCard
            key={dish.id}
            image={dish.image}
            name={dish.name}
            description={dish.description}
            price={dish.price}
            rating={dish.rating}
          />
        ))}
      </div>
    </section>
  );
}

export default DishesSection;
