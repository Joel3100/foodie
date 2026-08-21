import { useState } from "react";
import { NavLink as RouterNavLink, Link } from "react-router-dom";
import { siteConfig, navLinks } from "../../config/sites";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const { totalItems } = useCart();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `hover:text-brand-500 cursor-pointer transition ${
      isActive ? "text-brand-500 font-semibold" : ""
    }`;

  return (
    <nav className="relative flex items-center justify-between px-6 py-4 bg-white shadow md:px-8">
      <RouterNavLink to="/" className="text-2xl font-bold text-brand-500">
        {siteConfig.brandName}
      </RouterNavLink>

      {/* Desktop links */}
      <ul className="hidden gap-6 font-medium md:flex">
        {navLinks.map((link) => (
          <li key={link.path}>
            <RouterNavLink to={link.path} end={link.path === "/"} className={linkClass}>
              {link.label}
            </RouterNavLink>
          </li>
        ))}
      </ul>

      {/* Desktop right side: auth + cart */}
      <div className="items-center hidden gap-4 md:flex">
        {currentUser ? (
          <>
            <Link to="/orders" className="text-sm font-medium hover:text-brand-500">
              My Orders
            </Link>
            <Link to="/cart" className="relative">
              <span className="text-2xl">🛒</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={logout}
              className="text-sm text-gray-500 hover:text-red-500"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm font-medium hover:text-brand-500">
              Log In
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 text-white transition rounded-lg bg-brand-500 hover:bg-brand-600"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>

      {/* Hamburger */}
      <button
        className="flex flex-col items-center justify-center w-8 h-8 gap-1.5 md:hidden"
        aria-label="Toggle menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span
          className={`h-0.5 w-6 bg-gray-800 transition-transform ${
            isOpen ? "translate-y-2 rotate-45" : ""
          }`}
        />
        <span
          className={`h-0.5 w-6 bg-gray-800 transition-opacity ${
            isOpen ? "opacity-0" : ""
          }`}
        />
        <span
          className={`h-0.5 w-6 bg-gray-800 transition-transform ${
            isOpen ? "-translate-y-2 -rotate-45" : ""
          }`}
        />
      </button>

      {/* Mobile dropdown */}
      {isOpen && (
        <div className="absolute left-0 flex flex-col gap-4 px-6 py-6 bg-white shadow-lg top-full md:hidden">
          {navLinks.map((link) => (
            <RouterNavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={linkClass}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </RouterNavLink>
          ))}

          <hr className="border-gray-100" />

          {currentUser ? (
            <>
              <Link to="/orders" className="hover:text-brand-500" onClick={() => setIsOpen(false)}>
                My Orders
              </Link>
              <Link
                to="/cart"
                className="hover:text-brand-500"
                onClick={() => setIsOpen(false)}
              >
                Cart {totalItems > 0 && `(${totalItems})`}
              </Link>
              <button
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                className="text-left text-gray-500 hover:text-red-500"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-brand-500" onClick={() => setIsOpen(false)}>
                Log In
              </Link>
              <Link
                to="/register"
                className="w-full px-4 py-2 text-center text-white transition rounded-lg bg-brand-500 hover:bg-brand-600"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
