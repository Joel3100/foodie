function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow">
      <h1 className="text-2xl font-bold text-orange-500">Foodie</h1>

      <ul className="flex gap-6 font-medium">
        <li>
          <a href="#home" className="hover:text-orange-500 cursor-pointer">
            Home
          </a>
        </li>
        <li>
          <a href="#features" className="hover:text-orange-500 cursor-pointer">
            Features
          </a>
        </li>
        <li>
          <a href="#dishes" className="hover:text-orange-500 cursor-pointer">
            Dishes
          </a>
        </li>
        <li>
          <a
            href="#testimonials"
            className="hover:text-orange-500 cursor-pointer"
          >
            Reviews
          </a>
        </li>
        <li>
          <a href="#cta" className="hover:text-orange-500 cursor-pointer">
            Order
          </a>
        </li>
      </ul>

      <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition">
        Order Now
      </button>
    </nav>
  );
}

export default Navbar;
