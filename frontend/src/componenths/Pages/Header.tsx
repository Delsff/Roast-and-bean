import { Link } from "react-router-dom";
import { useCartStore } from "../../store/useCartStore";
import { useAuthStore } from "../../store/useAuthStore";

export const Header = () => {
  const toggleCart = useCartStore((s) => s.toggleCart);
  const totalItems = useCartStore((s) => s.getTotalItems());
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navLink =
    "relative text-sm font-medium text-stone-300 hover:text-amber-300 transition-colors duration-200 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-amber-400 after:transition-all after:duration-300 hover:after:w-full";

  return (
    <header className="sticky top-0 z-40 bg-stone-950/85 backdrop-blur-md border-b border-stone-800/80 text-stone-100 shadow-lg shadow-black/20">
      <div className="max-w-6xl mx-auto px-5 py-3.5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <Link to="/" className="group flex flex-col">
          <span className="font-serif text-2xl sm:text-[26px] font-bold tracking-tight text-stone-50 group-hover:text-amber-200 transition-colors duration-200 leading-none">
            Roast <span className="text-amber-400 font-normal italic">&</span>{" "}
            Bean
          </span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-stone-400 group-hover:text-amber-300/80 transition-colors">
            Specialty Coffee Store
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-5 sm:gap-7">
          {user ? (
            <>
              {user.role === "admin" && (
                <div className="flex items-center gap-4 px-3 py-1 rounded-full bg-stone-900/90 border border-stone-800">
                  <Link
                    to="/admin"
                    className="text-xs font-semibold uppercase tracking-wider text-amber-300/90 hover:text-amber-200 transition-colors"
                  >
                    Orders
                  </Link>
                  <span className="text-stone-700">•</span>
                  <Link
                    to="/admin/products"
                    className="text-xs font-semibold uppercase tracking-wider text-amber-300/90 hover:text-amber-200 transition-colors"
                  >
                    Products
                  </Link>
                </div>
              )}
              <Link to="/orders" className={navLink}>
                My orders
              </Link>
              <div className="flex items-center gap-3 pl-2 border-l border-stone-800">
                <span className="text-sm font-medium text-amber-200/90">
                  {user.name}
                </span>
                <button
                  onClick={logout}
                  className="text-xs font-medium text-stone-400 hover:text-rose-400 transition-colors cursor-pointer"
                >
                  Sign out
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-5">
              <Link to="/login" className={navLink}>
                Sign in
              </Link>
              <Link
                to="/register"
                className="text-sm font-medium text-amber-200 hover:text-amber-100 px-3.5 py-1.5 rounded-full border border-amber-500/30 hover:border-amber-400/60 bg-amber-500/10 hover:bg-amber-500/20 transition-all duration-200"
              >
                Sign up
              </Link>
            </div>
          )}
          <button
            onClick={toggleCart}
            aria-label={`Open cart, ${totalItems} items`}
            className="group relative inline-flex items-center gap-2.5 bg-linear-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-semibold text-sm px-4 py-2 rounded-full shadow-md shadow-amber-900/30 hover:shadow-amber-500/25 active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            <svg
              className="w-4 h-4 stroke-[2.2]"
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
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="bg-stone-950 text-amber-300 text-xs font-bold min-w-5 h-5 px-1.5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};
