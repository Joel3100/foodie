import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrdersContext";
import { menuItems } from "../data/menu";
import { siteConfig } from "../config/sites";
import type { OrderStatus } from "../types";

const statusLabel: Record<OrderStatus, string> = {
  placed: "Order Placed",
  in_progress: "Order In Progress",
};

const statusStyle: Record<OrderStatus, string> = {
  placed: "bg-yellow-100 text-yellow-700",
  in_progress: "bg-blue-100 text-blue-700",
};

function Orders() {
  const { currentUser } = useAuth();
  const { getOrdersForUser } = useOrders();
  const [searchParams] = useSearchParams();
  const justPlacedId = searchParams.get("justPlaced");

  if (!currentUser) {
    return (
      <section className="px-6 py-20 text-center">
        <h1 className="mb-4 text-2xl font-bold">Log in to see your orders</h1>
        <Link
          to="/login"
          className="inline-block px-6 py-3 text-white transition rounded-lg bg-brand-500 hover:bg-brand-600"
        >
          Log In
        </Link>
      </section>
    );
  }

  const orders = getOrdersForUser(currentUser.id);

  if (orders.length === 0) {
    return (
      <section className="px-6 py-20 text-center">
        <h1 className="mb-4 text-2xl font-bold">No orders yet</h1>
        <Link
          to="/menu"
          className="inline-block px-6 py-3 text-white transition rounded-lg bg-brand-500 hover:bg-brand-600"
        >
          Browse the Menu
        </Link>
      </section>
    );
  }

  return (
    <section className="px-6 py-20 md:px-12">
      <h1 className="mb-10 text-2xl font-bold text-center md:text-3xl">Your Orders</h1>

      <div className="max-w-2xl mx-auto space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-500">
                Order #{order.id.slice(0, 8)}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusStyle[order.status]}`}>
                {statusLabel[order.status]}
              </span>
            </div>

            {order.id === justPlacedId && (
              <p className="mb-4 text-sm text-green-600">
                🎉 Thanks! Your order was placed successfully.
              </p>
            )}

            <ul className="mb-4 space-y-1 text-sm text-gray-600">
              {order.items.map((item) => {
                const menuItem = menuItems.find((m) => m.id === item.menuItemId);
                return (
                  <li key={item.menuItemId}>
                    {item.quantity}× {menuItem?.name ?? "Unknown item"}
                  </li>
                );
              })}
            </ul>

            <div className="flex justify-between pt-3 border-t border-gray-100">
              <span className="font-medium">Total</span>
              <span className="font-semibold text-brand-600">
                {siteConfig.currencySymbol}
                {order.total.toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Orders;
