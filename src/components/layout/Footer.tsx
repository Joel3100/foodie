import { Link } from "react-router-dom";
import { siteConfig, navLinks } from "../../config/sites";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 px-6 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
        <div>
          <h2 className="text-2xl font-bold text-brand-500 mb-4">
            {siteConfig.brandName}
          </h2>
          <p className="text-gray-400">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="hover:text-brand-500 cursor-pointer">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Support</h3>
          <ul className="space-y-2">
            <li className="hover:text-brand-500 cursor-pointer">FAQs</li>
            <li className="hover:text-brand-500 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-brand-500 cursor-pointer">Terms of Service</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 pt-6 text-center text-sm">
        &copy; {new Date().getFullYear()} {siteConfig.brandName}. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
