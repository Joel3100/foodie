import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import type { CartItem, Order } from "../types";

/**
 * SIMULATED ORDERS — TEMPLATE DEMO ONLY.
 * Orders are stored in localStorage. Status automatically advances from
 * "placed" to "in_progress" a few seconds after creation, purely to
 * demonstrate the UI — there is no real kitchen/delivery system behind this.
 * A real implementation would update status from a backend/webhook.
 */

interface OrdersContextValue {
  orders: Order[];
  placeOrder: (userId: string, items: CartItem[], total: number) => Order;
  getOrdersForUser: (userId: string) => Order[];
}

const OrdersContext = createContext<OrdersContextValue | undefined>(undefined);
const ORDERS_KEY = "foodie_demo_orders";
const SIMULATED_PROGRESS_DELAY_MS = 6000;

function getStoredOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(() => getStoredOrders());
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  // Clean up any pending timers on unmount
  useEffect(() => {
    return () => {
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const placeOrder: OrdersContextValue["placeOrder"] = (userId, items, total) => {
    const newOrder: Order = {
      id: crypto.randomUUID(),
      userId,
      items,
      total,
      status: "placed",
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [...prev, newOrder]);

    const timer = setTimeout(() => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === newOrder.id ? { ...o, status: "in_progress" } : o
        )
      );
    }, SIMULATED_PROGRESS_DELAY_MS);
    timers.current.push(timer);

    return newOrder;
  };

  const getOrdersForUser = (userId: string) =>
    orders
      .filter((o) => o.userId === userId)
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

  return (
    <OrdersContext.Provider value={{ orders, placeOrder, getOrdersForUser }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used within an OrdersProvider");
  return ctx;
}
