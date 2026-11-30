import { useMemo, useState } from "react";
import { useProducts } from "../../../hooks/useProducts";
import { ProductCard, ProductCardSkeleton } from "../../CardComp/ProductCard";
import type { Product } from "../../../types/types";

type RoastFilter = "all" | "light" | "medium" | "dark";
type CategoryFilter = "all" | Product["category"];
type SortOption = "default" | "price-asc" | "price-desc";

const categoryOptions: { label: string; value: CategoryFilter }[] = [
  { label: "All", value: "all" },
  { label: "Coffee beans", value: "coffee_beans" },
  { label: "Accessories", value: "accessories" },
  { label: "Equipment", value: "equipment" },
];

const roastOptions: { label: string; value: RoastFilter }[] = [
  { label: "All roasts", value: "all" },
  { label: "Light", value: "light" },
  { label: "Medium", value: "medium" },
  { label: "Dark", value: "dark" },
];

const Chip = ({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    onClick={onClick}
    aria-pressed={active}
    className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
      active
        ? "bg-stone-900 text-amber-300 shadow-sm shadow-stone-900/20 border border-stone-900"
        : "bg-white text-stone-600 border border-stone-200/90 hover:border-amber-500/50 hover:text-stone-900 hover:bg-amber-50/40"
    }`}
  >
    {children}
  </button>
);

export const CatalogPage = () => {
  const { data: products = [], isLoading, isError, refetch } = useProducts();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [roastFilter, setRoastFilter] = useState<RoastFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");

  const showRoastFilter =
    categoryFilter === "all" || categoryFilter === "coffee_beans";

  const visibleProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const result = products.filter(
      (p) =>
        p.name.toLowerCase().includes(query) &&
        (categoryFilter === "all" || p.category === categoryFilter) &&
        (roastFilter === "all" || p.roastLevel === roastFilter),
    );
    if (sortBy === "price-asc")
      return [...result].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc")
      return [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, searchQuery, categoryFilter, roastFilter, sortBy]);

  const selectCategory = (value: CategoryFilter) => {
    setCategoryFilter(value);
    if (value !== "all" && value !== "coffee_beans") setRoastFilter("all");
  };

  const resetFilters = () => {
    setSearchQuery("");
    setCategoryFilter("all");
    setRoastFilter("all");
    setSortBy("default");
  };

  return (
    <main className="max-w-6xl mx-auto px-5 py-10 sm:py-12">
      <div className="mb-9">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-700 mb-2">
          Small-Batch Roastery
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-950 mb-2.5">
          Specialty Coffee Catalog
        </h1>
        <p className="text-stone-500 text-sm sm:text-base max-w-2xl leading-relaxed">
          Freshly roasted beans sourced from the world&apos;s finest origins
        </p>
      </div>
      <div className="bg-stone-100/70 backdrop-blur-sm p-5 sm:p-6 rounded-2xl border border-stone-200/80 shadow-xs mb-9 space-y-5">
        <div className="flex flex-col md:flex-row gap-3.5">
          <div className="relative flex-1">
            <svg
              className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 6.05 6.05a7.5 7.5 0 0 0 10.6 10.6Z"
              />
            </svg>
            <input
              type="text"
              aria-label="Search products"
              placeholder="Search by name (e.g., Ethiopia)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-stone-200/90 rounded-xl pl-10 pr-9 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-600 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-xs p-1 transition-colors cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
          <div className="flex items-center gap-2.5">
            <label
              htmlFor="sort-select"
              className="text-[11px] font-semibold text-stone-500 uppercase tracking-[0.18em] whitespace-nowrap"
            >
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-white border border-stone-200/90 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-600 transition-all cursor-pointer"
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-1 border-t border-stone-200/60">
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {categoryOptions.map((o) => (
              <Chip
                key={o.value}
                active={categoryFilter === o.value}
                onClick={() => selectCategory(o.value)}
              >
                {o.label}
              </Chip>
            ))}
          </div>
          {showRoastFilter && (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-[0.18em] mr-1">
                Roast
              </span>
              {roastOptions.map((o) => (
                <Chip
                  key={o.value}
                  active={roastFilter === o.value}
                  onClick={() => setRoastFilter(o.value)}
                >
                  {o.label}
                </Chip>
              ))}
            </div>
          )}
        </div>
      </div>
      {isError && (
        <div className="bg-rose-50/80 border border-rose-200 text-rose-800 p-6 rounded-2xl text-center mb-8">
          <p className="font-medium mb-2">Failed to load product catalog.</p>
          <button
            onClick={() => refetch()}
            className="text-xs font-semibold uppercase tracking-wider text-rose-900 underline underline-offset-4 hover:text-rose-700 cursor-pointer"
          >
            Try again
          </button>
        </div>
      )}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {Array.from({ length: 6 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      )}
      {!isLoading && !isError && visibleProducts.length === 0 && (
        <div className="text-center py-20 bg-stone-50/80 rounded-2xl border border-dashed border-stone-300">
          <p className="font-serif text-xl font-semibold text-stone-800 mb-1.5">
            No products found matching your search
          </p>
          <p className="text-sm text-stone-500 mb-5">
            Try adjusting your search criteria or reset filters
          </p>
          <button
            onClick={resetFilters}
            className="inline-flex items-center px-5 py-2 rounded-full bg-stone-900 text-amber-300 text-xs font-semibold uppercase tracking-wider hover:bg-stone-800 transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
      {!isLoading && !isError && visibleProducts.length > 0 && (
        <>
          <div className="flex items-center justify-between mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
              Showing{" "}
              <span className="text-stone-800">{visibleProducts.length}</span>{" "}
              product{visibleProducts.length === 1 ? "" : "s"}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </>
      )}
    </main>
  );
};
