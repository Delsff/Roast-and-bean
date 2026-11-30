import { useEffect, useState } from "react";
import { http } from "../../lib/http";
import { formatPrice } from "../../lib/api";
import type { Order, OrderStatus } from "../../types/types";

const STATUSES: OrderStatus[] = ["pending", "processing", "completed"];

const statusBadgeStyles: Record<OrderStatus, string> = {
  pending: "bg-amber-50/90 text-amber-800 border-amber-200/90",
  processing: "bg-sky-50/90 text-sky-800 border-sky-200/90",
  completed: "bg-emerald-50/90 text-emerald-800 border-emerald-200/90",
};

const statusDotStyles: Record<OrderStatus, string> = {
  pending: "bg-amber-500",
  processing: "bg-sky-500",
  completed: "bg-emerald-500",
};

export const OrderPage = ({ admin = false }: { admin?: boolean }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    http<Order[]>(admin ? "/api/orders" : "/api/orders/my")
      .then(setOrders)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [admin]);

  const changeStatus = async (id: string, status: OrderStatus) => {
    try {
      const updated = await http<Order>(`/api/orders/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update");
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-5 py-10 sm:py-12">
      <div className="mb-9">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-700 mb-2">
          {admin ? "Store Management" : "Order History"}
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-950">
          {admin ? "All orders" : "My orders"}
        </h1>
      </div>
      {loading && (
        <div className="space-y-4 animate-pulse">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-stone-100/70 border border-stone-200/80 rounded-2xl p-6 space-y-4"
            >
              <div className="flex justify-between items-center">
                <div className="space-y-2">
                  <div className="h-4 bg-stone-200/80 rounded-full w-28" />
                  <div className="h-3 bg-stone-200/80 rounded-full w-40" />
                </div>
                <div className="h-7 bg-stone-200/80 rounded-full w-24" />
              </div>
              <div className="h-12 bg-stone-200/60 rounded-xl w-full" />
            </div>
          ))}
        </div>
      )}
      {error && (
        <div className="bg-rose-50/90 border border-rose-200 text-rose-900 px-5 py-4 rounded-2xl mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-0.5">
            Error
          </p>
          <p className="text-sm">{error}</p>
        </div>
      )}
      {!loading && orders.length === 0 && (
        <div className="text-center py-20 bg-stone-50/80 rounded-3xl border border-dashed border-stone-300">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-400 mb-2">
            Empty
          </span>
          <p className="font-serif text-2xl font-bold text-stone-900 mb-1.5">
            No orders yet
          </p>
          <p className="text-sm text-stone-500">
            {admin
              ? "Customer orders will appear here once placed."
              : "Your freshly roasted coffee orders will appear here."}
          </p>
        </div>
      )}
      <div className="space-y-5">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 shadow-xs hover:border-stone-300/90 transition-colors"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 mb-4 border-b border-stone-100">
              <div>
                <div className="flex items-center gap-2.5">
                  <p className="font-serif text-lg font-bold tracking-tight text-stone-950">
                    Order #{order.id.slice(-8).toUpperCase()}
                  </p>
                </div>
                <p className="text-xs font-medium text-stone-400 mt-0.5">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              {admin ? (
                <div className="flex items-center gap-2">
                  <label
                    htmlFor={`status-${order.id}`}
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400"
                  >
                    Status
                  </label>
                  <select
                    id={`status-${order.id}`}
                    value={order.status}
                    onChange={(e) =>
                      changeStatus(order.id, e.target.value as OrderStatus)
                    }
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider border focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all cursor-pointer ${
                      statusBadgeStyles[order.status] ??
                      "bg-stone-100 text-stone-800 border-stone-200"
                    }`}
                  >
                    {STATUSES.map((s) => (
                      <option
                        key={s}
                        value={s}
                        className="bg-white text-stone-900"
                      >
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <span
                  className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] px-3.5 py-1.5 rounded-full border ${
                    statusBadgeStyles[order.status] ??
                    "bg-stone-100 text-stone-700 border-stone-200"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      statusDotStyles[order.status] ?? "bg-stone-500"
                    }`}
                  />
                  {order.status}
                </span>
              )}
            </div>
            {admin && (
              <div className="bg-stone-50/90 border border-stone-200/70 rounded-xl px-4 py-2.5 mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-600">
                <span className="font-semibold text-stone-900">
                  {order.customerName}
                </span>
                <span className="text-stone-300">•</span>
                <span>{order.customerEmail}</span>
                <span className="text-stone-300">•</span>
                <span className="text-stone-500">{order.customerAddress}</span>
              </div>
            )}
            <ul className="text-sm space-y-2.5 mb-5">
              {order.items.map((i) => (
                <li
                  key={i.id}
                  className="flex items-baseline justify-between gap-4"
                >
                  <span className="text-stone-700">
                    <span className="font-medium text-stone-900">
                      {i.productName}
                    </span>{" "}
                    <span className="text-xs font-semibold text-stone-400">
                      × {i.quantity}
                    </span>
                  </span>
                  <span className="font-semibold text-stone-800 whitespace-nowrap">
                    {formatPrice(i.price * i.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="pt-3.5 border-t border-stone-100 flex items-baseline justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">
                Total Amount
              </span>
              <span className="font-serif text-xl font-bold text-amber-800">
                {formatPrice(order.totalAmount)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};
