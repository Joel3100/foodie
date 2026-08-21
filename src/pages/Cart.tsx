import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";
import { menuItems } from "../data/menu";
import { siteConfig } from "../config/sites";

function Cart() {
  const { currentUser } = useAuth();
  const { items, updateQuantity, removeItem, clearCart, totalPrice } = useCart();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();

  // Gate: browsing/adding to cart is open to everyone, but checking out
  // requires an account — matches "cart unlocks after registering".
  if (!currentUser) {
    return (
      <section className="px-6 py-20 text-center">
        <h1 className="mb-4 text-2xl font-bold">Create an account to check out</h1>
        <p className="mb-8 text-gray-600">
          Your cart is saved — register or log in to place your order.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/register"
            className="px-6 py-3 text-white transition rounded-lg bg-brand-500 hover:bg-brand-600"
          >
            Sign Up
          </Link>
          <Link
            to="/login"
            className="px-6 py-3 transition border border-gray-300 rounded-lg hover:border-brand-500"
          >
            Log In
          </Link>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="px-6 py-20 text-center">
        <h1 className="mb-4 text-2xl font-bold">Your cart is empty</h1>
        <Link
          to="/menu"
          className="inline-block px-6 py-3 text-white transition rounded-lg bg-brand-500 hover:bg-brand-600"
        >
          Browse the Menu
        </Link>
      </section>
    );
  }

  const handleCheckout = () => {
    const order = placeOrder(currentUser.id, items, totalPrice);
    clearCart();
    navigate(`/orders?justPlaced=${order.id}`);
  };

  return (
    <section className="px-6 py-20 md:px-12">
      <h1 className="mb-10 text-2xl font-bold text-center md:text-3xl">Your Cart</h1>

      <div className="max-w-2xl mx-auto">
        {items.map((cartItem) => {
          const menuItem = menuItems.find((m) => m.id === cartItem.menuItemId);
          if (!menuItem) return null;

          return (
            <div
              key={cartItem.menuItemId}
              className="flex items-center justify-between gap-4 py-4 border-b border-gray-200"
            >
              <img
                src={menuItem.image}
                alt={menuItem.name}
                className="object-cover w-16 h-16 rounded-lg"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{menuItem.name}</h3>
                <p className="text-sm text-gray-500">
                  {siteConfig.currencySymbol}
                  {menuItem.price} each
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(cartItem.menuItemId, cartItem.quantity - 1)}
                  className="w-8 h-8 border border-gray-300 rounded-full hover:border-brand-500"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-6 text-center">{cartItem.quantity}</span>
                <button
                  onClick={() => updateQuantity(cartItem.menuItemId, cartItem.quantity + 1)}
                  className="w-8 h-8 border border-gray-300 rounded-full hover:border-brand-500"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeItem(cartItem.menuItemId)}
                className="text-sm text-gray-400 hover:text-red-500"
              >
                Remove
              </button>
            </div>
          );
        })}

        <div className="flex items-center justify-between pt-6">
          <span className="text-lg font-semibold">Total</span>
          <span className="text-lg font-bold text-brand-600">
            {siteConfig.currencySymbol}
            {totalPrice.toFixed(2)}
          </span>
        </div>

        <button
          onClick={handleCheckout}
          className="w-full py-3 mt-6 text-white transition rounded-lg bg-brand-500 hover:bg-brand-600"
        >
          Place Order
        </button>
      </div>
    </section>
  );
}

export default Cart;
