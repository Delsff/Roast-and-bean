import { useCartStore } from "../../store/useCartStore";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { formatPrice } from "../../lib/api";

export const CartDrawer = () => {
  const {
    isOpen,
    toggleCart,
    items,
    updateQuantity,
    removeFromCart,
    getTotalPrice,
  } = useCartStore();
  const navigate = useNavigate();

  const handleCheckout = () => {
    toggleCart();
    navigate("/checkout");
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggleCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, toggleCart]);

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ${
        isOpen
          ? "opacity-100 pointer-events-auto visible"
          : "opacity-0 pointer-events-none invisible"
      }`}
    >
      <div
        onClick={toggleCart}
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-xs transition-opacity"
      />
      <div
        className={`absolute top-0 right-0 bg-white w-full max-w-md h-full flex flex-col border-l border-stone-200/80 shadow-2xl transform transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="px-6 py-5 border-b border-stone-200/80 flex justify-between items-center bg-stone-50/70">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-amber-700 mb-0.5">
              Shopping Bag {totalCount > 0 ? `· ${totalCount}` : ""}
            </span>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-stone-950">
              Your Cart
            </h2>
          </div>
          <button
            onClick={toggleCart}
            className="w-9 h-9 rounded-full border border-stone-200/90 bg-white flex items-center justify-center text-stone-500 hover:text-stone-950 hover:border-stone-900 transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <svg
              className="w-4 h-4 stroke-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-stone-100 border border-stone-200/80 flex items-center justify-center text-stone-400 mb-4">
                <svg
                  className="w-5 h-5 stroke-[1.8]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
                  />
                </svg>
              </div>
              <p className="font-serif text-lg font-bold text-stone-900 mb-1">
                Your cart is empty
              </p>
              <p className="text-xs text-stone-500">
                Select freshly roasted beans to begin
              </p>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="bg-stone-50/70 border border-stone-200/80 rounded-2xl p-4 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <h4 className="font-serif font-bold text-base text-stone-950 truncate">
                    {product.name}
                  </h4>
                  <p className="text-xs font-semibold text-amber-800 mt-0.5">
                    {formatPrice(product.price)}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <div className="inline-flex items-center bg-white border border-stone-200/90 rounded-full p-0.5 shadow-2xs">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      aria-label="Decrease quantity"
                      className="w-7 h-7 rounded-full flex items-center justify-center text-stone-600 hover:bg-stone-100 hover:text-stone-950 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      −
                    </button>
                    <span className="px-2.5 text-xs font-bold text-stone-900">
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      aria-label="Increase quantity"
                      className="w-7 h-7 rounded-full flex items-center justify-center text-stone-600 hover:bg-stone-100 hover:text-stone-950 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(product.id)}
                    aria-label="Remove item"
                    className="text-xs font-semibold text-stone-400 hover:text-rose-600 px-1.5 py-1 transition-colors cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-stone-200/80 bg-stone-50/80">
          <div className="flex justify-between items-baseline mb-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500">
              Total
            </span>
            <span className="font-serif text-2xl font-bold text-amber-800">
              {formatPrice(getTotalPrice())}
            </span>
          </div>
          <button
            disabled={items.length === 0}
            onClick={handleCheckout}
            className="w-full bg-linear-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 py-3.5 px-6 rounded-full font-semibold text-sm shadow-md shadow-amber-900/15 hover:shadow-amber-500/25 active:scale-[0.99] disabled:from-stone-200 disabled:to-stone-200 disabled:text-stone-400 disabled:shadow-none disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};
