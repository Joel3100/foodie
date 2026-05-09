function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 px-6 md:px-12">
      {/* Top Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-orange-500 mb-4">Foodie</h2>
          <p className="text-gray-400">
            Delivering fresh and delicious meals to your doorstep. <br />
            Fast Service | Quality Food | Happy Customers.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
          <ul>
            <li className="hover:text-orange-500 cursor-pointer">Home</li>
            <li className="hover:text-orange-500 cursor-pointer">Menu</li>
            <li className="hover:text-orange-500 cursor-pointer">About</li>
            <li className="hover:text-orange-500 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Support</h3>
          <ul className="space-y-2">
            <li className="hover:text-orange-500 cursor-pointer">FAQs</li>
            <li className="hover:text-orange-500 cursor-pointer">
              Privacy Policy
            </li>
            <li className="hover:text-orange-500 cursor-pointer">
              Terms of Service
            </li>
          </ul>
        </div>
      </div>

      {/* Buttom */}
      <div className="border-t border-gray-700 pt-6 text-center text-sm">
        &copy; 2026 Foodie. All Right Reserved.
      </div>
    </footer>
  );
}

export default Footer;
