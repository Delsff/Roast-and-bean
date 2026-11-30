import { useState } from "react";
import { useCartStore } from "../../../store/useCartStore";
import { Link } from "react-router-dom";
import { formatPrice } from "../../../lib/api";
import { http } from "../../../lib/http";
import { useAuthStore } from "../../../store/useAuthStore";

export const CheckoutPage = () => {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const user = useAuthStore((s) => s.user);
  const [formData, setFormData] = useState({
    fullName: user?.name ?? "",
    email: user?.email ?? "",
    address: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const orderPayload = {
      customer: formData,
      items: items.map(({ product, quantity }) => ({
        productId: product.id,
        quantity,
      })),
    };

    try {
      const data = await http<{ id: string }>("/api/orders", {
        method: "POST",
        body: JSON.stringify(orderPayload),
      });
      setCreatedOrderId(data.id);
      clearCart();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to place order.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (createdOrderId) {
    return (
      <main className="max-w-2xl mx-auto px-5 py-16 sm:py-24">
        <div className="bg-stone-50/80 border border-stone-200/80 rounded-3xl p-8 sm:p-12 text-center shadow-xs">
          <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-700">
            <svg
              className="w-7 h-7 stroke-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
          </div>
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-700 mb-2">
            Order Confirmed
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-950 mb-3">
            Thank you for your order!
          </h2>
          <p className="inline-block px-3.5 py-1 rounded-full bg-stone-900 text-amber-300 text-xs font-semibold tracking-wider uppercase mb-5">
            Order ID: {createdOrderId}
          </p>
          <p className="text-stone-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed mb-8">
            We have received your order. Confirmation sent to{" "}
            <span className="font-semibold text-stone-900">
              {formData.email}
            </span>
            .
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-linear-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-semibold text-sm px-7 py-3 rounded-full shadow-md shadow-amber-900/15 active:scale-[0.98] transition-all duration-200"
            >
              Back to Catalog
            </Link>
            {user && (
              <Link
                to="/orders"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full border border-stone-300 text-stone-800 hover:border-stone-900 hover:bg-stone-900 hover:text-amber-300 text-sm font-semibold transition-all duration-200"
              >
                View my orders
              </Link>
            )}
          </div>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="max-w-2xl mx-auto px-5 py-16 sm:py-24">
        <div className="bg-stone-50/80 border border-dashed border-stone-300 rounded-3xl p-10 sm:p-14 text-center">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-400 mb-2">
            Shopping Bag
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 mb-3">
            Your cart is empty
          </h2>
          <p className="text-stone-500 text-sm sm:text-base max-w-md mx-auto mb-8">
            Add some specialty coffee to proceed with checkout.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-stone-900 text-amber-300 hover:bg-stone-800 px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.18em] shadow-sm transition-all duration-200"
          >
            Explore Coffee
          </Link>
        </div>
      </main>
    );
  }

  const inputStyles =
    "w-full bg-stone-50/70 border border-stone-200/90 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-600 transition-all";

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 sm:py-12">
      <div className="mb-9">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-700 mb-2">
          Final Step
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-950">
          Checkout Order
        </h2>
      </div>
      {error && (
        <div className="bg-rose-50/90 border border-rose-200 text-rose-900 px-5 py-4 rounded-2xl mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-0.5">
            Order Error
          </p>
          <p className="text-sm">{error}</p>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 space-y-5 bg-white p-6 sm:p-8 border border-stone-200/80 rounded-2xl shadow-xs"
        >
          <div className="pb-2 border-b border-stone-100">
            <h3 className="font-serif text-xl font-bold text-stone-950">
              Shipping Information
            </h3>
          </div>
          <div>
            <label
              htmlFor="fullName"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 mb-2"
            >
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Jane Doe"
              className={inputStyles}
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 mb-2"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="jane@example.com"
              className={inputStyles}
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          <div>
            <label
              htmlFor="address"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 mb-2"
            >
              Shipping Address
            </label>
            <textarea
              id="address"
              required
              rows={3}
              autoComplete="street-address"
              placeholder="Street, apartment, city, postal code..."
              className={inputStyles}
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-linear-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 py-3.5 px-6 rounded-full font-semibold text-sm shadow-md shadow-amber-900/15 hover:shadow-amber-500/25 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none transition-all duration-200 mt-2 cursor-pointer"
          >
            {isSubmitting
              ? "Processing Order..."
              : `Place Order · ${formatPrice(getTotalPrice())}`}
          </button>
        </form>
        <div className="lg:col-span-5 bg-stone-100/75 backdrop-blur-sm p-6 sm:p-8 border border-stone-200/80 rounded-2xl sticky top-24">
          <div className="pb-3 mb-5 border-b border-stone-200/80 flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-stone-950">
              Order Summary
            </h3>
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              {items.reduce((acc, i) => acc + i.quantity, 0)} items
            </span>
          </div>
          <div className="space-y-3.5 mb-6">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-baseline justify-between gap-4 text-sm"
              >
                <span className="text-stone-700 leading-snug">
                  <span className="font-medium text-stone-900">
                    {product.name}
                  </span>{" "}
                  <span className="text-xs font-semibold text-stone-400">
                    × {quantity}
                  </span>
                </span>
                <span className="font-semibold text-stone-900 whitespace-nowrap">
                  {formatPrice(product.price * quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-stone-200/90 pt-4 flex items-baseline justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
              Total Amount
            </span>
            <span className="font-serif text-2xl font-bold text-amber-800">
              {formatPrice(getTotalPrice())}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
};
